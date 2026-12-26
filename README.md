# Rishab Mishra — Personal Portfolio

A clean, minimal, responsive portfolio built with **React**, **Vite**, and **Tailwind CSS**, ready for deployment on **Vercel**.

## Updating Content

All portfolio content—links, resume URL, summary, education, skills, projects, experience, and achievements—lives in a single file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js)

Any project `githubUrl` or `liveUrl` left as an empty string (`""`) automatically hides its corresponding button.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
