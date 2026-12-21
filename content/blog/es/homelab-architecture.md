---
title: "Construyendo mi homelab: arquitectura, automatización y lecciones aprendidas"
date: 2026-12-20
summary: Cómo construí un homelab con un firewall dedicado, un host Proxmox, un clúster k3s y un relay VPN en la nube, todo gestionado como código, y qué se rompió por el camino.
tags: [homelab, infraestructura, kubernetes, terraform, redes]
image: /assets/blog/homelab/og-es.png
---

Me gano la vida escribiendo software, pero casi toda la infraestructura que hay debajo de mi código siempre ha sido de otros: un equipo de plataforma, un proveedor cloud, un sistema de CI que alguien montó hace años. Quería entender esas capas construyéndolas yo mismo, rompiéndolas y arreglándolas. Así que monté un homelab.

En este artículo lo cuento todo: el hardware, la red, cómo funciona el acceso remoto sin abrir mi red de casa a internet, cómo se crea desde código cada máquina virtual y cada recurso del clúster, y la larga lista de errores que cometí por el camino. Los errores son probablemente la parte más útil.

Una nota antes de empezar: este artículo omite a propósito direcciones, nombres de host, puertos y cualquier otro detalle concreto de mi red. Los diagramas muestran la forma del sistema, no un mapa de él.

## Objetivos

Empecé con una lista corta de objetivos, y marcaron casi todas las decisiones posteriores:

- **Aprender las herramientas de verdad.** Usar lo que usan los equipos en producción (un firewall de verdad, un hipervisor, Kubernetes, Terraform, Ansible, GitOps, un gestor de secretos), aunque una herramienta más sencilla bastara.
- **Todo como código.** Si el hardware muriera mañana, quiero reconstruirlo desde un repositorio Git, no de memoria ni a partir de capturas de pantalla.
- **Seguro por defecto.** Nada del laboratorio debe ser accesible desde internet salvo que yo lo decida. El acceso remoto no puede depender de abrir puertos en casa.
- **Barato.** Hardware de segunda mano, software de código abierto y una factura cloud de unos pocos euros al mes.

## La visión general

![Visión general de la arquitectura del homelab](/assets/blog/homelab/homelab-architecture-es.svg)

El laboratorio funciona en dos pequeños PC de empresa de segunda mano (HP EliteDesk mini) y un switch gestionable:

- **El mini PC 1 es el firewall.** Ejecuta OPNsense y nada más. Enruta entre la red de casa y el laboratorio, filtra el tráfico, detecta intrusiones y sirve DNS.
- **El mini PC 2 es el hipervisor.** Ejecuta Proxmox VE y aloja todas las máquinas virtuales del laboratorio.
- **El switch gestionable** lleva la red del laboratorio como una VLAN etiquetada, así que el laboratorio está separado del resto de la casa.
- **Una pequeña VM en la nube** hace de relay VPN. Es la única parte del montaje expuesta directamente a internet.

En el host Proxmox, cada VM tiene una sola función:

| VM | Función |
| --- | --- |
| Servidor k3s + dos agentes | Un pequeño clúster de Kubernetes para cargas de trabajo en contenedores |
| Pi-hole | Filtrado DNS para toda la red |
| CA interna | Emite certificados TLS para los servicios internos |
| Proxy inverso | Nginx Proxy Manager, que da a cada servicio una URL HTTPS limpia |
| Vault | Almacén central de secretos para Terraform y Ansible |
| Plex | Servidor multimedia |

Todas las VM se clonan de la misma plantilla basada en la imagen cloud de Debian, reciben su nombre, su red y su clave SSH de cloud-init en el primer arranque, y después Ansible las configura.

## Por qué estas decisiones

Escribí un breve Architecture Decision Record (ADR) para cada decisión importante. Aquí van las más relevantes, en una o dos frases cada una.

**OPNsense en lugar de pfSense.** OPNsense tiene un desarrollo más activo, trae WireGuard integrado, y su interfaz y su ecosistema de plugins encajaban mejor. pfSense tiene una comunidad más grande, pero no la he echado de menos.

**Un firewall dedicado en lugar de uno virtual.** Primero probé a ejecutar el firewall como VM, y salió mal (lo cuento en las lecciones). Un firewall que comparte un bridge de red con el host que protege es frágil. Gastar en un segundo mini PC fue la decisión correcta.

**k3s en lugar de Kubernetes completo.** k3s es una distribución de Kubernetes totalmente certificada que funciona con holgura en nodos de 2 GB de RAM. Los comandos de `kubectl` y los manifiestos son los mismos, así que todo lo que aprendo sirve fuera. Renuncié a algo de personalización que a esta escala no necesito.

**Debian en lugar de Ubuntu para las VM.** El propio Proxmox se basa en Debian, Debian no trae paquetes snap y la imagen cloud es pequeña. Los paquetes son algo más antiguos, cosa que en un laboratorio considero una ventaja.

**Terraform y Ansible en lugar de hacer clic.** Terraform se encarga del ciclo de vida de los recursos (las VM, los registros DNS, la VM en la nube, los complementos del clúster) y Ansible de lo que pasa dentro de ellos. El reparto es fácil de explicar y funciona bien en la práctica.

**Mi propia autoridad de certificación para los servicios internos.** Let's Encrypt necesita validación pública, y mis servicios internos no son públicos a propósito. Con una CA privada instalo un certificado raíz en cada uno de mis dispositivos, y a partir de ahí cada servicio interno tiene un certificado HTTPS de confianza.

## La red

El firewall tiene dos lados. Uno da al router del operador y el otro lleva la VLAN del laboratorio hasta el switch gestionable. Proxmox y mi estación de trabajo están en esa VLAN.

El firewall hace algo más que enrutar:

- **Denegar por defecto.** Nada cruza una interfaz sin una regla explícita. Empecé con una regla amplia para que todo funcionara y después la sustituí por reglas concretas, cuando ya sabía qué tráfico necesitaba cada servicio.
- **El DNS pasa obligatoriamente por el firewall.** Una regla NAT redirige cualquier consulta DNS de la red del laboratorio al resolver del propio firewall, use el servidor que use el dispositivo.
- **Saltarse el DNS está bloqueado.** DNS-over-TLS está bloqueado, y también el tráfico HTTPS hacia los proveedores conocidos de DNS-over-HTTPS. Sin esto, los navegadores modernos se saltan sin avisar el filtrado DNS local.
- **Listas de bloqueo en el resolver.** El resolver aplica listas de bloqueo de la comunidad para dominios de publicidad, rastreo y malware, y Pi-hole añade una segunda capa con sus propias listas y su registro de consultas.
- **Detección y prevención de intrusiones.** Suricata inspecciona el tráfico con un conjunto de reglas abierto de la comunidad.
- **Una superficie de administración cerrada.** La interfaz web y el SSH del firewall solo escuchan en el lado del laboratorio, el SSH solo acepta claves y la interfaz web obliga a usar HTTPS.

## Acceso remoto sin abrir puertos en casa

Quería llegar al laboratorio desde el móvil o el portátil estuviera donde estuviera, pero sin redirigir ningún puerto en la conexión de casa. Lo habitual es poner el servidor VPN en casa, lo que obliga a abrirlo a internet y a depender de una IP doméstica que cambia.

En su lugar, el servidor VPN vive en una pequeña VM en la nube, y el firewall de casa es quien se conecta a él.

![Cómo llega el acceso remoto al laboratorio](/assets/blog/homelab/homelab-remote-access-es.svg)

1. El móvil o el portátil se conecta al relay en la nube con WireGuard.
2. El relay reenvía el tráfico del laboratorio por un túnel WireGuard site-to-site.
3. El firewall de casa es un peer de ese relay y mantiene el túnel activo desde su lado.
4. El firewall aplica sus reglas habituales antes de que nada llegue a un servicio del laboratorio.

Como es el lado de casa el que inicia la conexión, en casa nada escucha conexiones entrantes desde internet. El relay ejecuta wg-easy en Docker, que me da una pequeña interfaz para crear y revocar perfiles de cliente. Cada dispositivo tiene dos perfiles: un split tunnel que solo enruta el tráfico del laboratorio y un túnel completo para cuando estoy en una wifi de la que no me fío.

Terraform crea la VM en la nube, su dirección pública fija, sus reglas de firewall y el registro DNS que apunta a ella, y genera el inventario de Ansible para el paso siguiente. Después Ansible instala Docker y wg-easy. Antes de crear nada configuré además alertas de facturación con umbrales bajos, porque un recurso cloud olvidado es el error más caro en un proyecto personal.

## HTTPS en todas partes, también dentro

Escribir una IP y un puerto y después saltarse un aviso de certificado cansa muy rápido. Por eso cada servicio interno tiene un nombre de verdad y un certificado de confianza.

![Cómo se resuelve y se sirve una petición HTTPS interna](/assets/blog/homelab/homelab-internal-https-es.svg)

1. El navegador pregunta al DNS por algo como `servicio.lab`. El resolver del firewall tiene un override de host que responde con la dirección del proxy inverso.
2. El navegador se conecta al proxy inverso por HTTPS. El certificado del proxy está firmado por mi CA interna, y el certificado raíz de la CA está instalado en cada uno de mis dispositivos, así que no aparece ningún aviso.
3. El proxy reenvía la petición al servicio real.

Añadir un servicio lleva tres pasos: emitir un certificado con la CA, añadir un host en el proxy y añadir un override DNS. Los tres están automatizados con scripts.

## El clúster de Kubernetes y el Lab Dashboard

El clúster k3s tiene un nodo servidor y dos nodos agente. La primera carga de trabajo real que construí para él es un **Lab Dashboard**: un frontend en React + Vite y un backend en Node.js + Express, ambos en TypeScript. Muestra cada servicio del laboratorio con una comprobación de estado en vivo cada 30 segundos.

La lista de servicios está en un ConfigMap de Kubernetes. Terraform genera ese ConfigMap a partir de las mismas definiciones que usa para crear las VM, así que cuando añado una VM su tarjeta aparece en el panel sin que nadie toque el código del panel.

## Infraestructura como código y GitOps

![Pipeline de infraestructura como código y GitOps](/assets/blog/homelab/homelab-iac-gitops-es.svg)

Un único repositorio Git lo contiene todo:

- **Terraform** tiene raíces separadas para Proxmox, el DNS, el relay VPN en la nube y los complementos de k3s. La raíz de Proxmox gestiona incluso la propia plantilla de cloud-init, así que la imagen base se puede reconstruir a partir de una imagen de Debian descargada.
- **Ansible** tiene playbooks para la configuración base común de las VM (usuarios, endurecimiento de SSH, paquetes), para cada servicio, para el relay VPN y para la configuración del propio firewall.
- **GitHub Actions** ejecuta `terraform validate` y `ansible-lint` en cada pull request, y construye y publica las imágenes de contenedor del panel al hacer merge.
- **ArgoCD** se ejecuta dentro del clúster y vigila la rama main. Cuando cambian los manifiestos de Kubernetes, los sincroniza, elimina lo que se ha quitado y revierte cualquier cambio manual hecho en el clúster.
- **Vault** guarda los secretos. Terraform y Ansible los leen en tiempo de ejecución con roles de solo lectura separados, así que no hay credenciales ni en el repositorio ni en archivos de variables locales.

Una fase del proyecto consistió simplemente en convertir en código la configuración hecha a mano. Había configurado a mano el firewall y la plantilla de Proxmox, así que leí el archivo de configuración en vivo del firewall y escribí playbooks para reproducirlo. También importé la plantilla existente al estado de Terraform y concilié cada diferencia antes de aplicar nada. No fue un trabajo emocionante, pero hizo realidad lo de «reconstruir desde Git».

## Lecciones aprendidas

Esta es la parte que me gustaría leer si empezara de nuevo. Cada lección me costó al menos una tarde.

### 1. No virtualices el firewall en la red que protege

Mi primer intento ejecutaba OPNsense como VM en el host Proxmox, en el mismo bridge que la interfaz de gestión del propio host. El lado WAN del firewall nunca obtenía una concesión DHCP, y los ping al router del operador devolvían «host is down». La NIC virtual no estaba pasando bien el tráfico ARP en el bridge compartido.

Se puede hacer funcionar un firewall virtual con passthrough de la NIC o con un diseño cuidadoso de los bridges, pero es frágil. Y si se cae el hipervisor, se cae toda la red. Un dispositivo dedicado salió más barato que las horas que ya había perdido.

### 2. Una VLAN etiquetada necesita una interfaz VLAN en el firewall

El tráfico del laboratorio no fluía cuando asignaba directamente la interfaz LAN física del firewall. El puerto del switch lleva la VLAN del laboratorio *etiquetada*, así que el firewall necesita una interfaz VLAN encima de la física, no la interfaz padre sin etiquetar. Es obvio cuando lo sabes, e invisible hasta entonces.

### 3. Una interfaz nueva del firewall lo bloquea todo

Después de crear la VLAN, nada podía hablar con nada. Por defecto, OPNsense no deja pasar nada por una interfaz nueva hasta que escribes una regla. Es el comportamiento correcto, pero sorprende el primer día. Empieza con una regla que entiendas y después ajústala.

### 4. Los navegadores se saltan tu filtrado DNS

Tras configurar el filtrado DNS, algunos navegadores seguían resolviendo dominios bloqueados. Usaban DNS-over-HTTPS y enviaban las consultas cifradas directamente a resolvers públicos. Puedes desactivarlo navegador a navegador, pero eso no escala ni cubre otros dispositivos. La solución de verdad está en el firewall: redirigir el DNS normal al resolver local, bloquear DNS-over-TLS y bloquear el HTTPS hacia los proveedores DoH conocidos.

### 5. Las VM clonadas conservan la identidad de la plantilla

Mis primeros nodos worker de k3s se clonaron de una plantilla y todos conservaron su nombre de host. El servidor aceptó el primero y rechazó el resto:

```text
Node password rejected, duplicate hostname or contents of
'/etc/rancher/node/password' may not match server node-passwd entry
```

k3s identifica los nodos por su nombre de host. La solución en cada worker fue:

```bash
systemctl stop k3s-agent
rm -f /etc/rancher/node/password
hostnamectl set-hostname k3s-agent-01   # un nombre único por nodo
systemctl start k3s-agent
```

Después, en el servidor, eliminé la entrada obsoleta del nodo con `kubectl delete node <nombre-antiguo>`. La solución definitiva fue pasar a una plantilla con cloud-init, que pone el nombre de host a partir del nombre de la VM en el primer arranque. Desde entonces no he vuelto a tener este problema.

### 6. Lee las notas de versión cuando cambia una versión mayor

Pi-hole v6 sustituyó su antiguo servidor web (lighttpd) por uno integrado en `pihole-FTL`. Todas las guías que encontré para añadir HTTPS configuraban lighttpd, que luego fallaba con `Address already in use` porque FTL ya ocupaba el puerto. La solución fue desactivar lighttpd y darle el certificado directamente a FTL:

```bash
systemctl disable --now lighttpd
cat pihole.crt pihole.key > pihole.pem
pihole-FTL --config webserver.port "80r,443s"
pihole-FTL --config webserver.tls.cert "/etc/pihole/pihole.pem"
systemctl restart pihole-FTL
```

No fue la única vez. La imagen cloud de Debian gestiona la red de forma distinta a las instalaciones netinst que dan por hecho los tutoriales antiguos. Y la documentación de un provider de Proxmox recomendaba una extensión de archivo que mi versión de Proxmox rechazaba sin más. Comprueba tu propia versión, no la del tutorial.

### 7. Los PC de empresa antiguos son quisquillosos con el arranque USB

El mini PC no mostraba mi instalador USB en el menú de arranque. Había tres causas a la vez: Secure Boot estaba activado, el instalador se había grabado en modo ISO en lugar de modo DD, y el pendrive de 128 GB era más grande de lo que le gustaba al firmware antiguo. Un pendrive pequeño grabado en modo DD, con Secure Boot desactivado, funcionó a la primera.

### 8. El símbolo del dólar en Docker Compose

La contraseña de administración del relay VPN se guarda como hash bcrypt, y los hashes bcrypt están llenos de caracteres `$`. Cuando puse el hash en `docker-compose.yml`, Compose interpretó cada `$...` como una variable y lo estropeó sin avisar, así que el inicio de sesión nunca funcionó. Pasar el valor a un `env_file` aparte lo arregló. Lección: cualquier secreto con caracteres especiales va en un archivo env, nunca en línea.

### 9. No cambies el estado a espaldas de una herramienta

Esta es la que más tiempo me costó. Para enrutar el tráfico del laboratorio, los peers WireGuard del relay necesitaban una subred adicional en sus IP permitidas. La añadí con un comando `wg set` directo en un script de arranque, fuera de la configuración del propio wg-easy.

Funcionó durante días, y luego el tráfico del laboratorio se cortó mientras el handshake del túnel seguía perfectamente sano. wg-easy considera su propia base de datos la fuente de verdad y la vuelve a aplicar periódicamente, así que eliminó mi cambio manual sin decir nada. Desde fuera parecía exactamente un túnel caído, pero el handshake decía que todo iba bien.

De ahí salieron dos lecciones:

- **Si una herramienta es dueña de un estado, cámbialo a través de esa herramienta.** Cualquier parche que hagas por debajo acabará sobrescrito.
- **En WireGuard, una subred solo puede pertenecer a un peer.** El rango del laboratorio tiene que estar en el peer del firewall y en ningún otro. El relay lo enruta hacia allí. Los clientes solo dicen «manda el tráfico del laboratorio por el túnel».

### 10. Haz copia de seguridad de la clave de tu autoridad de certificación

Cuando reconstruí la VM de la CA, perdí la CA con ella. Todos los certificados que había emitido dejaron de ser de confianza, y tuve que instalar un nuevo certificado raíz en todos mis dispositivos. Ahora el material de claves de la CA tiene una copia de seguridad separada de la VM, y el plan de «reconstruir desde Git» incluye cómo restaurarlo.

### 11. Las preguntas interactivas cuelgan la automatización para siempre

El script que emite certificados pide la frase de contraseña de la clave de la CA. Ansible lo ejecuta sin terminal, así que con un dominio nuevo el playbook no fallaba: se quedaba colgado esperando una respuesta que nadie podía dar. Tropecé con el mismo error dos veces antes de apuntarlo. Todo lo que pueda pedir algo necesita una vía no interactiva, o hay que hacerlo a mano una vez y que el playbook se lo salte cuando el resultado ya existe.

### 12. Dos herramientas, un recurso: decide quién es dueño de qué

El ConfigMap del panel tenía dos dueños. Terraform escribía sus datos y ArgoCD aplicaba el manifiesto que lo declaraba. Se peleaban: cada cambio de uno aparecía como desviación para el otro. La solución fue repartir la propiedad de forma explícita. ArgoCD ignora las diferencias en los datos del ConfigMap, porque Terraform es dueño del contenido. Terraform ignora los cambios en las anotaciones que ArgoCD usa para su seguimiento. Desde entonces, los dos dicen «sincronizado» a la vez.

La primera sincronización de ArgoCD también sacó a la luz un Namespace declarado en dos archivos de manifiesto distintos, un error que `kubectl apply` a secas había estado aceptando sin avisar.

### 13. Un secreto en el historial de Git es un secreto filtrado

En un momento dado, se subió al repositorio un archivo de inventario generado que contenía una contraseña de administración. Borrar el archivo no basta, porque la contraseña sigue en el historial. Primero roté la contraseña, después reescribí el historial con `git filter-repo` y añadí los archivos generados a `.gitignore`. Ese incidente es la razón de que exista Vault en el laboratorio: cuando los secretos tienen un único sitio, dejan de acabar en archivos sueltos.

Configurar Vault trajo sus propias pequeñas sorpresas, y vale la pena conocer las dos:

- Las versiones recientes de Vault quieren `disable_mlock` definido explícitamente en el archivo de configuración, en lugar de usar un valor por defecto.
- Algunas rutas, como la de los snapshots de Raft, están protegidas como root. Una política de copias de seguridad necesita `sudo` en esa ruta, no solo `read`:

```hcl
path "sys/storage/raft/snapshot" {
  capabilities = ["read", "sudo"]
}
```

### 14. A algunas interfaces de administración no les gusta pasar por un proxy

Poner la interfaz web del firewall detrás del proxy inverso fue inestable al principio, sobre todo por las redirecciones y las cabeceras de seguridad estrictas. Ahora funciona. Hagas lo que hagas, mantén una forma directa de entrar al firewall que no dependa del proxy, del DNS ni de nada más del laboratorio. El firewall es lo que necesitas cuando todo lo demás está roto.

### 15. Ajusta las herramientas al hardware

La instalación por defecto de ArgoCD incluye componentes que no necesitaba, y con ellos los nodos agente se quedaban cortos de memoria. Desactivar esos componentes en los valores de Helm hizo que cupiera con holgura. Los nodos pequeños te obligan a entender qué hace realmente cada componente, y eso resultó ser algo bueno.

## Cuánto cuesta

El hardware lo compré de segunda mano y el software es todo gratuito y de código abierto. Los únicos costes recurrentes son el dominio (unos 10 € al año) y el relay VPN en la nube, que el primer año salió casi gratis con los créditos de la capa gratuita y después cuesta unos pocos euros al mes.

## Lo siguiente

- **Observabilidad:** Prometheus, Grafana y Loki en el clúster, con alertas en el móvil.
- **Copias de seguridad:** Proxmox Backup Server con copias programadas de las VM y una copia fuera de casa.
- **Red de casa:** un punto de acceso en condiciones con redes wifi separadas para los dispositivos de casa y para el laboratorio, y reglas que mantengan las dos separadas.
- **Inicio de sesión único con llaves físicas:** un proveedor de identidad autoalojado delante de las interfaces de administración.
- **Un simulacro de reconstrucción de verdad:** borrar una máquina y reconstruirla desde el repositorio, de principio a fin. El código que nunca se ha ejecutado contra una máquina limpia es una esperanza, no un plan.

## Reflexiones finales

Lo más valioso de este proyecto no fue ninguna herramienta en concreto. Fue aprender a pensar en **quién es dueño de cada parte del estado**, **qué pasa cuando se reconstruye una pieza** y **cómo se ve un fallo desde fuera**. Son las mismas preguntas que me hago en el trabajo, solo que aquí con mis propias manos en cada capa.

Si estás pensando en montar un homelab, empieza más pequeño de lo que crees, apunta cada problema que encuentres y pasa las cosas a código en cuanto funcionen. Tu yo del futuro, reconstruyendo a medianoche, te lo agradecerá.
