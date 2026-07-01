# Alinma AI Financial Coach

A premium, production-ready static banking demo inspired by modern Islamic banking design language. It includes an Arabic RTL dashboard, financial analytics, mock Saudi banking data, a local Developer Settings page, and an OpenAI-powered AI financial coach.

## Features

- Dark and light modes
- Arabic RTL banking dashboard
- Current balance, savings, income, spending, subscriptions, and predictions
- Recent Saudi merchant transactions
- Smart alerts, budget planning, subscription detection, and savings goals
- Chart.js analytics for monthly spending, income vs expenses, categories, and AI score
- Financial Health Score calculation
- AI chat section titled `المستشار المالي الذكي`
- OpenAI Chat Completions API integration
- LocalStorage API key storage for demo purposes
- PDF report export
- Fully responsive mobile banking layout

## OpenAI setup

Open `Developer Settings` in the app and paste an OpenAI API key. The key is stored in browser local storage for demo purposes only.

The default code intentionally leaves:

```js
const OPENAI_API_KEY = "";
```

The AI endpoint used by the app is:

```txt
https://api.openai.com/v1/chat/completions
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.

```powershell
python -m http.server 5173
```

Then open:

```txt
http://localhost:5173
```

## Security note

This is a frontend-only hackathon demo. In production, OpenAI API requests should be proxied through a backend service so keys are never exposed to browsers.
