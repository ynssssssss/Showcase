# Consultation simulator

A scripted conversation turns a consultation request into a lead record. The transcript, project notes and score update together.

[Open Consultation simulator](https://codify-ai-labs.vercel.app) · React · TypeScript · Vite · Tailwind CSS

## Walkthrough

Start the simulation, select the two suggested replies and enter a fictional name. Reset the session to clear the record. The audio sample plays separately. No microphone, model credentials or CRM connection are required.

## Code guide

[App.tsx](App.tsx) coordinates the transcript and delayed replies. [lead.ts](lead.ts) scores each record using intent, notes and name. [Tests](test/lead.test.mjs) cover all four scores and blank input.

## Local development

Use Node.js 22.18 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm test` for the scoring rules and `npm run build` for a type-checked production build. Use `npm run preview` to inspect the build.
