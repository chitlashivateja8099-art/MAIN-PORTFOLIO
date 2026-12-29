# Chitla Shivateja Reddy — Personal Portfolio

A modern, futuristic, responsive personal portfolio built with **React**, **Vite**, and custom CSS featuring a sleek dark theme (with light mode toggle), electric cyan & violet neon gradients, glassmorphism cards, interactive particle background, cursor glow, live GitHub repository syncing, and smooth scroll-reveal animations.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Customize Your Content

All portfolio content lives in one single config file:

- [`src/config/portfolio.js`](src/config/portfolio.js)
  - Name, initials, hero greeting, rotating roles, and tagline
  - About bio paragraphs, highlights, quick facts, and optional `avatarUrl`
  - Skills list, descriptions, categories, and proficiency meters
  - Featured projects (including placeholder `liveUrl` and `githubUrl` links)
  - GitHub API endpoint & username
  - Contact phone, email, LinkedIn, and GitHub URLs
  - Navbar links and copyright year

## Features

- Dark (default) / Light theme toggle persisted in `localStorage`
- Animated gradient hero headline & typing-effect role subtitle
- Floating particle network canvas background & desktop cursor glow
- Glowing **Featured** badges + special animated gradient border on **FarmHappy** (`Major Milestone`)
- Live public GitHub repositories fetched from the GitHub REST API (forks excluded, dynamic language filter bar, loading skeletons, friendly error state, 3D tilt hover cards)
- Glassmorphism contact form with toast feedback & one-click copy buttons for phone/email
- Smooth scroll animations honoring `prefers-reduced-motion`
