# CardioAI

## Internship Mini Project

CardioAI is a frontend-focused internship mini project for heart disease risk awareness. It presents a clean healthcare dashboard where users can log in, enter clinical values, view a heart-risk prediction result, explore model analytics, generate a simple report, and chat with a friendly medical assistant.

This version is intentionally frontend-only. The prediction, report, login, and chatbot flows use local demo data so the project can be reviewed and deployed easily. A real backend, database, Gemini integration, and production machine-learning API can be added in future improvements.

## Features

- Responsive landing page and dashboard
- Simple local login/logout flow
- Heart disease risk prediction form
- Results page with risk level, probability, and confidence score
- Friendly professional chatbot with different responses by question type
- Analytics page with model metrics and charts
- Reports page with local demo report generation
- Settings page with dark mode support

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Current Scope

This release focuses on the frontend experience only. Backend services are planned for future updates.

## Run Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

## Deployment

The project includes a GitHub Pages workflow in `.github/workflows/deploy.yml`. After pushing to the `main` branch, GitHub can build and publish the static site automatically.
