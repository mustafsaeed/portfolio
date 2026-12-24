---
title: "Building Timepaid: an offline time tracking and invoicing app for freelancers"
date: 2026-12-24
summary: Why I built a Windows app that tracks your hours and turns them into invoices for a one-time price, with no account and no cloud, and how it's built with WinUI 3, .NET 10, EF Core, SQLite and QuestPDF.
tags: [timepaid, dotnet, winui, freelancing, windows]
image: /assets/blog/timepaid/og.png
---

I'm a freelance developer, and for years my billing worked like this: track hours in one tool, copy them into a spreadsheet at the end of the month, build an invoice from a template, export a PDF, email it, and then try to remember who had paid. Every tool that promised to fix this wanted three things from me: a monthly fee, an account, and my clients' names, rates and invoices on its servers.

For a solo freelancer, that's a lot to give up for what is, at its core, a timer and a PDF. So I built [Timepaid](/products/timepaid/): a Windows app that tracks your time, turns it into estimates and invoices, and shows you who still owes you money. You pay once. There's no account to create. It works fully offline, and everything stays in a database on your own PC.

This post has two parts. The first is for freelancers: what the app does and what using it looks like, from the timer to a paid invoice. The second is for developers: how it's built, the rules about money and data I set on day one, and what it took to get through the Microsoft Store submission. I end with the lessons I'd want to know if I started again.

## What it does, in 40 seconds

<figure class="post-video">
<video controls muted preload="metadata" width="1920" height="1080" poster="/assets/blog/timepaid/demo-poster.webp">
<source src="/assets/blog/timepaid/demo.mp4" type="video/mp4">
<a href="/assets/blog/timepaid/demo.mp4">Download the demo video (MP4, 2 MB)</a>
</video>
<figcaption>Silent demo, 42 seconds. On the Time page, a timer starts for "Homepage hero" on the Website redesign project, switches to another task with one click and stops. From Home, the Invoice button next to Harbor Coffee Roasters opens the list of unbilled time and expenses; everything is added to a new invoice, which is issued as INV-1046 for $2,366.55. The invoice PDF is shown, a full payment is recorded and the invoice is marked paid. Back on Home, unbilled work drops to $2,902.50 and the client leaves the "Ready to invoice" list.</figcaption>
</figure>

Everything in the video, and in the screenshots below, is made-up demo data.

## Who it's for

Timepaid is for freelancers who work at a desk: developers, designers, writers and consultants. People who bill by the hour or by the project, have a handful of clients at a time, and send a few invoices a month. It's not accounting software and it doesn't do payroll. It covers the stretch from "I'm starting work on this" to "this invoice is paid".

Three choices shape everything else:

- **Pay once.** €24.99, a one-time purchase in the Microsoft Store, with a 30-day free trial. No subscription, no monthly fee.
- **Your data stays on your PC.** No account, no sign-in, no sync server. Timepaid makes no network calls of its own; the only time it goes online is when you buy it, and that happens in the Microsoft Store's own window.
- **No tracking.** No telemetry, no analytics, no ads.

## A walkthrough: from timer to paid invoice

![Home: this week's hours, unbilled work, outstanding and overdue amounts, the clients ready to invoice and the invoices to follow up](/assets/products/timepaid/home.png)

The app opens on **Home**, which answers the questions I used to answer with a spreadsheet: how many hours have I worked this week, how much work haven't I billed yet, how much am I owed, and is anything overdue. Below that are two lists: the clients with the most unbilled work, each with an Invoice button, and the invoices to follow up, overdue ones first.

### 1. Track the time

![Time: the timer card with a task description, the project and a Billable toggle, above the week's entries grouped by day](/assets/products/timepaid/time.png)

The timer sits at the top of the **Time** page. Type what you're working on, pick the project and press Start. You can also start and stop it with Ctrl+T from anywhere in the app, or from the icon in the system tray, and the title bar always shows what's running and for how long.

Switching tasks is one click: every entry in the list has a play button that stops the current timer and starts that task at the same moment, so there are no gaps or overlaps to fix later. If you close the window while a timer runs, Timepaid keeps going in the tray.

The details that matter once you use a timer every day:

- **Idle detection.** If you walk away from the PC, Timepaid notices and asks what to do with that time when you're back. The default answer is "keep", so time is never dropped by accident.
- **Manual entries.** Forgot to start the timer? Add the entry by hand. Durations can be typed as 1:30, 1.5, 90m or 1h 30m, and Timepaid warns you if the entry overlaps another one.
- **Your week at a glance**, with total and billable hours, and filters for project and billing state.

### 2. Turn unbilled time into an invoice

![Add unbilled work: a dialog listing the client's unbilled time entries and expenses, all selected, with options for date range, line grouping and tax](/assets/blog/timepaid/unbilled.webp)

When it's time to bill a client, press Invoice next to their name on Home. Timepaid creates a draft and opens the list of everything you haven't billed them for yet: time entries and billable expenses, such as a font or a stock photo licence you bought for the project. Choose a date range if you only want part of it, and choose whether each project becomes one line or each entry gets its own.

Rates come from the most specific place that has one: the project, then the client, then your business default. Fixed-fee projects are supported too. Each line can have its own tax rate, and you can add plain lines by hand, such as a discount.

![An issued invoice with its time and expense lines, the total and its payments](/assets/products/timepaid/invoice.png)

The draft saves as you type. When it's ready, press **Issue**. That's the moment the invoice gets its number, and from then on its lines can't change. If something is missing, such as the client's address, Issue lists what to fix first.

### 3. Send a clean PDF

![The invoice PDF: business details, bill-to address, lines for two projects and an expense, subtotal, total and balance due](/assets/blog/timepaid/invoice-pdf.webp)

Export PDF saves the invoice with your logo, your details, the client's details, the lines, tax and totals, and opens it in your PDF viewer. **Send** saves the PDF, opens a new email in your own email app with the subject and message filled in, and shows the file in its folder so you can attach it. Nothing goes through a server of mine, because there isn't one.

Each client has a document language. If one client is in Spain and another in the US, the first gets invoices, estimates and emails in Spanish and the second in English, from the same app.

### 4. Record payments and follow up

![Invoices: the list with each invoice's status, due date and amount due](/assets/products/timepaid/invoices.png)

When the money arrives, **Record payment** on the invoice. Part payments are fine; the invoice shows what's paid and the balance due, and it's marked paid once the payments reach the total. Overdue invoices stand out in the list and on Home, so following up doesn't depend on your memory.

Estimates work the same way: send one as a PDF, mark it accepted, and convert it into an invoice in one step. The invoice keeps a reference to the estimate, so your client can match the two.

### 5. Know where you stand

![Reports: hours per client and project for this month, with billable and unbilled columns](/assets/products/timepaid/reports.png)

**Reports** cover hours per client and project, income per month (invoiced and paid), and unpaid invoices grouped by age, for any period. Any report, or all your data, exports to CSV for your accountant or your own spreadsheet.

Each client has a page with its projects, rates and unbilled work, and tabs for its time, invoices and estimates.

![A client page with its projects, rates, hours and unbilled amounts](/assets/products/timepaid/client.png)

### Your data, safe

Because everything lives on your PC, keeping it safe is the app's job too. Timepaid backs up its database automatically to your Documents folder, makes an extra safety copy before an update changes your data, and restores any backup in one click. Your data is never locked away: during the trial, after it, or after you buy, you can export everything.

Timepaid is in English and Spanish, has light and dark themes, works fully from the keyboard (Ctrl+K opens a command palette for places, actions, clients and invoices), and supports screen readers.

One thing it deliberately doesn't do: it makes invoices, but it doesn't file them with any tax authority, and it isn't tax advice. Tax rates are generic, so you set the ones that apply to you.

## How it's built

This part is for developers. Timepaid is a native Windows app, not a web app in a wrapper.

### The stack

- **UI:** WinUI 3 on the Windows App SDK, .NET 10, C# with nullable reference types and warnings as errors.
- **Structure:** MVVM with CommunityToolkit.Mvvm, and dependency injection through Microsoft.Extensions.Hosting.
- **Data:** EF Core with SQLite, one database file per installation.
- **PDF:** QuestPDF, under its Community License.
- **Tests:** xUnit, with plain asserts.

The solution is split into layers with dependencies pointing inward:

```text
Desktop (WinUI 3)  →  Data (EF Core, SQLite)  →  Core (domain, money, rules)
                   →  Pdf (QuestPDF)          →  Core
```

**Core** holds the business rules: money and tax maths, invoice and estimate status rules, numbering, the conversion from estimate to invoice, even the rule for which button on a page is the next step. It doesn't reference EF Core, the UI or the PDF library, and an architecture test fails the build if it ever does. View models only call application services and format results; there's no DbContext in a view model. Keeping Core free of Windows was partly for testing, and partly because a phone app is on the plan for later, and it should reuse the same rules.

### Offline, for real

"Works offline" is easy to say and easy to break later with one innocent analytics package. Timepaid has no telemetry, no crash reporting service and no update check. The app makes no network calls of its own. Purchases go through the Microsoft Store's own window, and the license is read from Windows, which keeps it on the PC, so even the trial check works without a connection.

A consequence is that the app owns all the jobs a server would normally do, starting with backups. They're copies made with SQLite's online backup API while the app is running, written to a temporary file first and renamed when complete, so a crash halfway never leaves a broken backup. Before a start-up applies database migrations to existing data, it saves one more copy that is never rotated away. Restore checks the file before using it: integrity check, the expected tables, not made by a newer version of the app, and no triggers or views, so a crafted file can't run SQL later.

### Money is `decimal`, and always has a currency

The rule is simple: money is `decimal`, never `double`, and an amount always travels with an ISO 4217 currency code. A `Money` value can't be added to a `Money` in another currency, and reports never add different currencies together; if you have clients in dollars and euros, you see two totals.

Rounding follows the currency's minor unit (two decimals for most currencies, zero for yen, three for Kuwaiti dinars) with `MidpointRounding.AwayFromZero`. The order of rounding is fixed:

1. Line net = quantity × unit price, rounded.
2. Line tax = line net × tax rate, rounded, per line.
3. Invoice totals = sums of the rounded lines.

The order matters more than it looks. Take three lines of 12.25 with 10% tax. Per line, 1.225 rounds to 1.23, so the tax total is 3.69. Calculated on the subtotal instead, 3.675 rounds to 3.68. Both are defensible, but only one of them lets the reader add up the lines on the page and get the total printed below. Timepaid rounds per line, every amount on an invoice is the sum of the amounts above it, and every calculation change comes with tests for the rounding edge cases.

SQLite has no decimal type, so decimals are stored as text, which is exact, and sums happen in memory in C#, not in SQL. For a freelancer's data volume that costs nothing.

### Issued invoices don't change

A draft invoice is a working document: lines, dates and notes all change, and it saves as you type. Issuing it is a one-way door. At that moment the invoice takes a snapshot of your business details, the client's details and its totals, and from then on only its status and payments can change. If a client changes address next year, last year's invoice still shows the address it was sent to. An invoice issued by mistake can be voided: it keeps its number, prints VOID and drops out of income, and its time goes back to unbilled so it can be invoiced again.

Time entries follow the same logic. An entry on a draft can't be edited until it's removed from the draft (its line would go stale), and an entry on an issued invoice is locked.

### Numbers are assigned on issue

Drafts have no number. The number comes from a number series at the moment the invoice is issued, and the counter only moves forward. That means deleting a draft never leaves a gap in the sequence, which was the most common way invoice numbers went wrong in my spreadsheet days. A prefix can include the year, like `INV-{YYYY}-`, and the counter then restarts at 1 with the first invoice of a new year. Estimates have their own series and get their number when they're sent.

### A data model ready for sync

The first version is desktop only, but I'd like to add an optional, end-to-end encrypted backup and sync between devices later. Retrofitting sync onto a database that wasn't designed for it usually means migrating everyone's data, so a few rules have held since the first migration:

- **IDs are GUIDs created in code** (`Guid.CreateVersion7()`, which is time-ordered and kind to SQLite's indexes), never auto-increment keys. Two devices can create rows offline without clashing.
- **Nothing is hard-deleted.** Deleting sets `DeletedAt`, and a global query filter hides those rows.
- **Every syncable row has `CreatedAt`, `UpdatedAt`, `DeletedAt`, `DeviceId` and `Version`.** An EF Core interceptor sets them on save, and writes a `ChangeLog` row for each change in the same transaction.
- **Times are UTC**, and time entries also keep the local UTC offset they were recorded in, so "Tuesday 9:00" means the same thing on any device.
- **Per-device settings** (theme, idle detection, backup folder) live in a JSON file next to the database, not in it, so they can never sync by accident.

None of this is visible to users today. It's there so that sync, if it comes, can be added without touching anyone's existing data.

### PDFs in two steps

Invoices and estimates are built in two steps. A `PdfModelBuilder` turns an invoice into display text (formatted dates, amounts, labels in the client's language), and that step is plain C# with unit tests. A separate layout class turns the model into a QuestPDF document. Most bugs live in the first step, so most of the tests do too, and the layout code stays small. PDFs use QuestPDF's bundled Lato font, so they look the same on every PC.

### Design

The visual design is called Quiet Glass internally: native Windows materials used sparingly (Mica behind the window, one layer of glass for the title bar and navigation, opaque surfaces for content), Segoe UI Variable so there's no font to ship or license, and tabular figures wherever numbers line up. The brand teal appears only where it means something: the main action on a page, the selection and a running timer. Each document page has exactly one accent button, and it's always the next step (Issue, then Send, then Record payment); that rule lives in Core with tests. Colours were checked for contrast, statuses never rely on colour alone, and High Contrast mode maps every colour to system colours.

### MSIX and the Microsoft Store

The app is packaged as MSIX straight from the WinUI project, with the Windows App SDK bundled in (self-contained), for x64 and ARM64. It runs on Windows 10 version 2004 or later and on Windows 11. Each architecture gets its own `.msixupload`, built by one script, and both go into the same submission.

A few things I learned on the way to submitting:

- **WACK first.** The Windows App Certification Kit installs your package and runs a set of checks. It needs Developer Mode or a package signed with a certificate the PC trusts. Timepaid passed overall; two optional tests reported findings that need no change, both caused by the Windows App SDK itself and by ordinary full-trust process starts (opening Explorer, the mail app, restarting after a restore).
- **runFullTrust is a restricted capability.** A packaged WinUI 3 desktop app runs as a full-trust process, so its manifest declares the `runFullTrust` restricted capability. Restricted capabilities are reviewed at submission, so the submission has to say why the app needs it.
- **Trial licensing.** The trial (now 30 days) is set in Partner Center, not in code, so changing it needs no new release. The app reads the Store license through `Windows.Services.Store`. During the trial a small banner shows the days left and a Buy button. When it ends, only a "trial ended" page opens, with Buy, Export all data and Open backup folder: nothing is deleted or locked away, and buying opens the app as normal. If the license service fails, the app logs it and treats the copy as bought rather than lock out someone who paid. The rule itself is a small function in Core, with tests.
- **The listing is work too.** Two languages (the package declares English and Spanish, so Partner Center asks for both listings), screenshots in each language, a hosted privacy policy, an age rating questionnaire and a category. Screenshots come from a demo-data tool in the solution, so they can be retaken after every UI change without typing fake data by hand.

## Lessons learned

**1. Decide the data rules before the first migration.** GUID keys, soft deletes, UTC timestamps and a change log are cheap on day one and expensive later. I don't need sync yet, but I'm glad I won't have to migrate anyone's data to get it.

**2. Write down what "offline" means.** "No network calls" turned out to need a footnote: the app makes none itself, but buying it goes through the Store. Writing it down that precisely is what keeps it true, and it's what the privacy policy says.

**3. Where the data lives decides where the backups go.** My first default put backups next to the database, in the app's data folder. Then I remembered that uninstalling a packaged app deletes that folder, and the backups with it. Backups now go to Documents, which also tends to be synced off the PC by the user's own tools.

**4. Some controls work in `double`.** WinUI's NumberBox stores its value as a `double`, which is wrong for money. Money fields are text boxes parsed as `decimal` with the current culture; NumberBox is only used for whole numbers like days.

**5. Keyboard shortcuts don't stop for dialogs.** Page-level accelerators still fire while a modal dialog is open, so Ctrl+T could toggle the timer behind a dialog. The shell now ignores its shortcuts while a dialog is showing.

**6. Measure layouts against the space you actually have.** Responsive table columns first measured the window's width, so an expanded navigation pane squeezed the flexible columns to nothing. They now measure the content area.

**7. Check your transitive native dependencies.** The SQLite native library that EF Core brought in by default had a published security advisory. Referencing a newer bundle directly fixed it, but I only found it because I looked.

**8. The Store submission had more surprises than the code.** Packaging, certification, licensing, two listings and a privacy policy took longer than I planned. Starting the Partner Center work earlier, alongside the last features, would have saved days.

**9. Build the demo data as a tool, not by hand.** A small console app that fills an empty folder with a made-up freelancer's clients, projects, time and invoices paid for itself many times: Store screenshots, the video in this post, and every manual test of an empty or full database.

## Try it

Timepaid is a one-time purchase of €24.99, with a 30-day free trial. It is not available in Spain or Latin America for now. Everything you enter during the trial is kept when you buy, and you can export your data at any time, trial or not.

- **Get it:** [Timepaid on the Microsoft Store](https://apps.microsoft.com/detail/9NSXKK4JMT93)
- **Details, screenshots and the privacy policy:** [the Timepaid page on this site](/products/timepaid/)
- **Questions or ideas:** support@m-saeed.dev

If you're a freelancer who still invoices from a spreadsheet, I'd like to hear what's missing for the way you bill clients. And if you're a developer thinking about shipping a desktop app: it's still possible to build something small, sell it once, and leave your users' data where it belongs.
