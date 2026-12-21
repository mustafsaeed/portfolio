---
title: Hello, world
date: 2026-12-18
summary: Why I built this site, and how it is hosted for $0.
tags: [meta, angular]
draft: true
---

This site is built with **Angular**, prerendered to static HTML at build time and hosted for free on **GitHub Pages**.

## How posts work

Each post is a Markdown file in `content/blog/`. A small Node script turns them into HTML during the build, with syntax highlighting:

```csharp
app.MapGet("/hello", () => Results.Ok(new { message = "Hello from .NET" }));
```

```typescript
readonly posts = signal(POSTS);
```

To write a new post, add a file, push, and GitHub Actions redeploys the site.
