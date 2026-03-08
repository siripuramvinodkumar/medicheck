# MediCheck — Drug Interaction Intelligence

AI-powered medicine interaction checker with regional support, pill photo identification, and elderly medication dashboard.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Then open `.env` and replace `your_api_key_here` with your actual key from https://console.anthropic.com

### 3. Run the app
```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Features

- 🔍 **Interaction Checker** — Add medications, select region (US/EU/India/Australia), get color-coded interaction alerts
- 📸 **Pill Identifier** — Upload a photo of a pill; AI identifies it and adds it to the checker
- 👴 **Elderly Dashboard** — Manage a full medication schedule with timeline view, auto-detects dangerous combos, AI caregiver tips
