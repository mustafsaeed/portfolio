---
title: "Building my homelab: architecture, automation and lessons learned"
date: 2026-12-20
summary: How I built a homelab with a dedicated firewall, a Proxmox host, a k3s cluster and a cloud VPN relay, all managed as code, and what broke along the way.
tags: [homelab, infrastructure, kubernetes, terraform, networking]
image: /assets/blog/homelab/og.png
---

I write software for a living, but most of the infrastructure under my code has always belonged to someone else: a platform team, a cloud provider, a CI system someone set up years ago. I wanted to understand those layers by building them myself, breaking them and fixing them. So I built a homelab.

This post covers the whole thing: the hardware, the network, how remote access works without opening my home network to the internet, how every VM and cluster resource is created from code, and the long list of mistakes I made on the way. The mistakes are probably the most useful part.

A note before we start: this post deliberately leaves out addresses, hostnames, ports and anything else specific to my network. The diagrams show the shape of the system, not a map of it.

## Goals

I started with a short list of goals, and they shaped almost every decision later:

- **Learn the real tools.** Use what teams use in production (a proper firewall, a hypervisor, Kubernetes, Terraform, Ansible, GitOps, a secrets manager), even when a simpler tool would do.
- **Everything as code.** If the hardware died tomorrow, I want to rebuild from a Git repository, not from memory and screenshots.
- **Secure by default.** Nothing in the lab should be reachable from the internet unless I decide it should be. Remote access must not depend on opening ports at home.
- **Cheap.** Used hardware, open-source software, and a cloud bill measured in a few euros a month.

## The big picture

![Homelab architecture overview](/assets/blog/homelab/homelab-architecture.svg)

The lab runs on two small used business PCs (HP EliteDesk minis) and a managed switch:

- **Mini PC 1 is the firewall.** It runs OPNsense and nothing else. It routes between my home network and the lab, filters traffic, runs intrusion detection and serves DNS.
- **Mini PC 2 is the hypervisor.** It runs Proxmox VE and hosts every VM in the lab.
- **The managed switch** carries the lab network as a tagged VLAN, so the lab is separated from the rest of the house.
- **A small cloud VM** acts as the VPN relay. It's the only part of the setup that faces the internet directly.

On the Proxmox host, each VM has a single job:

| VM | Role |
| --- | --- |
| k3s server + two agents | A small Kubernetes cluster for containerised workloads |
| Pi-hole | Network-wide DNS filtering |
| Internal CA | Issues TLS certificates for internal services |
| Reverse proxy | Nginx Proxy Manager, giving every service a clean HTTPS URL |
| Vault | Central secrets store for Terraform and Ansible |
| Plex | Media server |

Every VM is cloned from the same Debian cloud image template, gets its name, network and SSH key from cloud-init on first boot, and is then configured by Ansible.

## Why these choices

I wrote a short Architecture Decision Record (ADR) for each major decision. Here are the most important ones in a sentence or two each.

**OPNsense over pfSense.** OPNsense is developed more actively, has WireGuard built in, and its UI and plugin ecosystem were a better fit. pfSense has a bigger community, but I didn't miss it.

**A dedicated firewall instead of a virtual one.** I tried running the firewall as a VM first, and it went badly (more on that in the lessons). A firewall that shares a network bridge with the host it protects is fragile. Spending money on a second mini PC was the right call.

**k3s over full Kubernetes.** k3s is a fully certified Kubernetes distribution that runs comfortably on nodes with 2 GB of RAM. The `kubectl` commands and manifests are the same, so everything I learn transfers. I gave up some customisation, which I don't need at this scale.

**Debian over Ubuntu for VMs.** Proxmox itself is Debian-based, Debian has no snap packages, and the cloud image is small. The packages are a bit older, which in a lab I'd describe as a feature.

**Terraform and Ansible over clicking.** Terraform owns the lifecycle of things (VMs, DNS records, the cloud VM, cluster add-ons), and Ansible owns what happens inside them. The split is simple to explain and works well in practice.

**My own certificate authority for internal services.** Let's Encrypt needs public validation, and my internal services are deliberately not public. With a private CA, I install one root certificate on each of my devices, and every internal service after that gets a trusted HTTPS certificate.

## The network

The firewall has two sides. One faces the ISP router, and the other carries the lab VLAN to the managed switch. Proxmox and my workstation sit on that VLAN.

The firewall does more than route:

- **Default deny.** Nothing crosses an interface without an explicit rule. I started with one broad rule to get things working, then replaced it with specific rules once I knew what traffic each service needed.
- **DNS is forced through the firewall.** A NAT rule redirects any DNS query on the lab network to the firewall's own resolver, whatever server a device thinks it's using.
- **DNS bypass is blocked.** DNS-over-TLS is blocked, and so is HTTPS traffic to well-known DNS-over-HTTPS providers. Without this, modern browsers quietly skip local DNS filtering.
- **Blocklists at the resolver.** The resolver applies community blocklists for ads, trackers and malware domains, and Pi-hole adds a second layer with its own lists and query logs.
- **Intrusion detection and prevention.** Suricata inspects traffic with an open community ruleset.
- **A locked-down admin surface.** The firewall's web UI and SSH only listen on the lab side, SSH uses keys only, and the web UI enforces HTTPS.

## Remote access without opening ports at home

I wanted to reach the lab from my phone or laptop anywhere, but I didn't want to forward a port on my home connection. The usual setup puts the VPN server at home, which means opening it to the internet and depending on a home IP address that changes.

Instead, the VPN server lives on a small cloud VM, and the firewall at home connects out to it.

![How remote access reaches the lab](/assets/blog/homelab/homelab-remote-access.svg)

1. My phone or laptop connects to the cloud relay with WireGuard.
2. The relay forwards traffic for the lab over a site-to-site WireGuard tunnel.
3. The firewall at home is a peer on that relay, and it keeps the tunnel up from its side.
4. The firewall applies its normal rules before anything reaches a lab service.

Because the home side starts the connection, nothing at home listens for inbound connections from the internet. The relay runs wg-easy in Docker, which gives me a small UI for creating and revoking client profiles. Each device gets two profiles: a split tunnel that only routes lab traffic, and a full tunnel for when I'm on Wi-Fi I don't trust.

Terraform creates the cloud VM, its static public address, its firewall rules and the DNS record that points at it, and it writes the Ansible inventory for the next step. Ansible then installs Docker and wg-easy. I also set up billing alerts at a few low thresholds before creating anything, because a forgotten cloud resource is the most expensive mistake in a hobby project.

## HTTPS everywhere, even inside

Typing an IP address and a port number, then clicking through a certificate warning, gets old quickly. So every internal service gets a proper name and a trusted certificate.

![How an internal HTTPS request is resolved and served](/assets/blog/homelab/homelab-internal-https.svg)

1. The browser asks DNS for something like `service.lab`. The firewall's resolver has a host override that answers with the reverse proxy's address.
2. The browser connects to the reverse proxy over HTTPS. The proxy's certificate is signed by my internal CA, and the CA's root certificate is installed on each of my devices, so there's no warning.
3. The proxy forwards the request to the actual service.

Adding a service takes three steps: issue a certificate from the CA, add a proxy host, and add a DNS override. All three are scripted.

## The Kubernetes cluster and the Lab Dashboard

The k3s cluster has one server node and two agent nodes. The first real workload I built for it is a **Lab Dashboard**: a React + Vite frontend and a Node.js + Express backend, both in TypeScript. It shows every service in the lab with a live health check every 30 seconds.

The list of services lives in a Kubernetes ConfigMap. Terraform generates that ConfigMap from the same definitions it uses to create the VMs, so when I add a VM, its card shows up on the dashboard without anyone touching the dashboard's code.

## Infrastructure as code and GitOps

![Infrastructure as code and GitOps pipeline](/assets/blog/homelab/homelab-iac-gitops.svg)

One Git repository holds everything:

- **Terraform** has separate roots for Proxmox, DNS, the cloud VPN relay and the k3s add-ons. The Proxmox root even manages the cloud-init template itself, so the base image can be rebuilt from a downloaded Debian image.
- **Ansible** has playbooks for the common VM baseline (users, SSH hardening, packages), for each service, for the VPN relay, and for the firewall's own configuration.
- **GitHub Actions** runs `terraform validate` and `ansible-lint` on every pull request, and builds and pushes the dashboard's container images on merge.
- **ArgoCD** runs inside the cluster and watches the main branch. When the Kubernetes manifests change, it syncs them, prunes what was removed, and reverts any manual changes made in the cluster.
- **Vault** holds the secrets. Terraform and Ansible read from it at run time using separate read-only roles, so no credentials live in the repository or in local variable files.

One phase of the project was simply turning hand-built configuration into code. I had set up the firewall and the Proxmox template by hand, so I read the firewall's live configuration file and wrote playbooks to reproduce it. I also imported the existing template into Terraform state and reconciled every difference before applying anything. It wasn't exciting work, but it made "rebuild from Git" true.

## Lessons learned

This is the part I'd want to read if I were starting again. Each lesson cost me at least an evening.

### 1. Don't virtualise the firewall on the network it protects

My first attempt ran OPNsense as a VM on the Proxmox host, on the same bridge as the host's own management interface. The firewall's WAN side never got a DHCP lease, and pings to the ISP router came back with "host is down". The virtual NIC wasn't passing ARP properly on the shared bridge.

You can make a virtual firewall work with NIC passthrough or careful bridge design, but it's fragile. And if the hypervisor goes down, so does the whole network. A dedicated device was cheaper than the hours I'd already lost.

### 2. A tagged VLAN needs a VLAN interface on the firewall

Lab traffic didn't flow when I assigned the firewall's physical LAN interface directly. The switch port carries the lab VLAN *tagged*, so the firewall needs a VLAN interface on top of the physical one, not the untagged parent. It's obvious once you know, and invisible until then.

### 3. A new firewall interface blocks everything

After creating the VLAN, nothing could talk to anything. OPNsense's default for a new interface is to pass nothing until you write a rule. That's the right default, but it's surprising on day one. Start with a rule you understand, then tighten it.

### 4. Browsers go around your DNS filtering

After setting up DNS filtering, some browsers still resolved blocked domains. They were using DNS-over-HTTPS and sending encrypted queries straight to public resolvers. You can turn it off browser by browser, but that doesn't scale and doesn't cover other devices. The real fix is at the firewall: redirect plain DNS to the local resolver, block DNS-over-TLS, and block HTTPS to known DoH providers.

### 5. Cloned VMs keep the template's identity

My first k3s worker nodes were cloned from a template and all kept its hostname. The server accepted the first one and rejected the rest:

```text
Node password rejected, duplicate hostname or contents of
'/etc/rancher/node/password' may not match server node-passwd entry
```

k3s identifies nodes by hostname. The fix on each worker was:

```bash
systemctl stop k3s-agent
rm -f /etc/rancher/node/password
hostnamectl set-hostname k3s-agent-01   # a unique name per node
systemctl start k3s-agent
```

On the server, I then removed the stale node entry with `kubectl delete node <old-name>`. The lasting fix was moving to a cloud-init template, which sets the hostname from the VM name on first boot. I haven't had this problem since.

### 6. Read the release notes when a major version changes

Pi-hole v6 replaced its old web server (lighttpd) with one built into `pihole-FTL`. Every guide I found for adding HTTPS configured lighttpd, which then failed with `Address already in use` because FTL already held the port. The fix was to disable lighttpd and give FTL the certificate directly:

```bash
systemctl disable --now lighttpd
cat pihole.crt pihole.key > pihole.pem
pihole-FTL --config webserver.port "80r,443s"
pihole-FTL --config webserver.tls.cert "/etc/pihole/pihole.pem"
systemctl restart pihole-FTL
```

That wasn't the only time. Debian's cloud image manages its network differently from the netinst installs that old tutorials assume. And a Proxmox provider's documentation recommended a file extension that my Proxmox version rejected outright. Check your own version, not the tutorial's.

### 7. Old business PCs are picky about USB boot

The mini PC wouldn't show my USB installer in its boot menu. There were three causes at once: Secure Boot was on, the installer was written in ISO mode instead of DD mode, and the 128 GB stick was larger than the old firmware liked. A small stick written in DD mode, with Secure Boot off, worked straight away.

### 8. Dollar signs in Docker Compose

The VPN relay's admin password is stored as a bcrypt hash, and bcrypt hashes are full of `$` characters. When I put the hash in `docker-compose.yml`, Compose treated each `$...` as a variable and silently mangled it, so the login never worked. Moving the value into a separate `env_file` fixed it. Lesson: any secret with special characters goes in an env file, never inline.

### 9. Don't change state behind a tool's back

This one cost me the most time. To route lab traffic, the relay's WireGuard peers needed an extra subnet in their allowed IPs. I added it with a raw `wg set` command in a startup script, outside wg-easy's own configuration.

It worked for days, then lab traffic stopped while the tunnel handshake stayed perfectly healthy. wg-easy considers its own database the source of truth and periodically re-applies it, so it quietly removed my manual change. From the outside it looked exactly like a dead tunnel, but the handshake said everything was fine.

Two lessons came out of that:

- **If a tool owns some state, change it through that tool.** Anything you patch underneath will eventually be overwritten.
- **In WireGuard, a subnet can belong to only one peer.** The lab range has to sit on the firewall's peer and nowhere else. The relay routes it there. Clients only say "send lab traffic into the tunnel".

### 10. Back up your certificate authority's key

When I rebuilt the CA VM, I lost the CA with it. Every certificate it had issued became untrusted, and I had to install a new root certificate on every device I own. Now the CA's key material is backed up separately from the VM, and the "rebuild from Git" story covers how to restore it.

### 11. Interactive prompts hang automation forever

The script that issues certificates asks for the CA key's passphrase. Ansible runs it without a terminal, so for a new domain the playbook didn't fail. It just hung, waiting for an answer nobody could give. I hit the same bug twice before writing it down. Anything that might prompt needs a non-interactive path, or it has to be done by hand once, with the playbook skipping it when the result already exists.

### 12. Two tools, one resource: decide who owns what

The dashboard's ConfigMap had two owners. Terraform wrote its data, and ArgoCD applied the manifest that declared it. They fought: each change by one showed up as drift for the other. The fix was to split ownership explicitly. ArgoCD ignores differences in the ConfigMap's data, because Terraform owns the content. Terraform ignores changes to the annotations ArgoCD uses for tracking. Since then, both report "in sync" at the same time.

ArgoCD's first sync also surfaced a Namespace declared in two different manifest files, a mistake that plain `kubectl apply` had been silently accepting.

### 13. A secret in Git history is a leaked secret

At one point, a generated inventory file containing an admin password was committed to the repository. Deleting the file isn't enough, because the password is still in the history. I rotated the password first, then rewrote the history with `git filter-repo` and added the generated files to `.gitignore`. That incident is the reason Vault exists in the lab: once secrets have one home, they stop ending up in random files.

Setting up Vault had its own small surprises, and both are worth knowing about:

- Recent Vault versions want `disable_mlock` set explicitly in the config file, instead of falling back to a default.
- Some paths, like the one for Raft snapshots, are root-protected. A backup policy needs `sudo` on that path, not just `read`:

```hcl
path "sys/storage/raft/snapshot" {
  capabilities = ["read", "sudo"]
}
```

### 14. Some admin interfaces don't like being proxied

Putting the firewall's web UI behind the reverse proxy was flaky at first, mostly because of redirects and strict security headers. It works now. Whatever you do, keep a direct way into the firewall that doesn't depend on the proxy, DNS or anything else in the lab. The firewall is what you need when everything else is broken.

### 15. Fit the tools to the hardware

ArgoCD's default install includes components I didn't need, and with them the agent nodes ran short of memory. Disabling those components in the Helm values made it fit comfortably. Small nodes force you to understand what each component actually does, which turned out to be a good thing.

## What it costs

The hardware was bought second-hand, and the software is all free and open source. The only recurring costs are the domain (about €10 a year) and the cloud VPN relay, which was nearly free in the first year on free-tier credits and costs a few euros a month after that.

## What's next

- **Observability:** Prometheus, Grafana and Loki on the cluster, with alerts on my phone.
- **Backups:** Proxmox Backup Server with scheduled VM backups and an offsite copy.
- **Home network:** a proper access point with separate Wi-Fi networks for home devices and the lab, plus rules that keep the two apart.
- **Single sign-on with hardware keys:** a self-hosted identity provider in front of the admin interfaces.
- **A real rebuild drill:** wipe a box and rebuild it from the repository, end to end. Code that has never been run against a fresh machine is a hope, not a plan.

## Closing thoughts

The most valuable part of this project wasn't any single tool. It was learning to think in terms of **who owns each piece of state**, **what happens when a piece is rebuilt** and **how a failure looks from the outside**. Those are the same questions I deal with at work, just with my own hands on every layer.

If you're thinking about building a homelab, start smaller than you think, write down every problem you hit, and put things into code as soon as they work. Your future self, rebuilding at midnight, will thank you.
