<div align="center">

# 🌾 InnoSphere: Digital Kheti Companion

### Enhancing Farmer Productivity Through Innovative Technology Solutions

**An AI-powered, voice-first, multilingual digital agriculture advisory platform for Indian farmers**

[![Live Demo](https://img.shields.io/badge/Live_Demo-digital--krishi--sakhi.netlify.app-16a34a?style=for-the-badge&logo=netlify&logoColor=white)](https://digital-krishi-sakhi.netlify.app/)
[![Smart India Hackathon 2025](https://img.shields.io/badge/Smart_India_Hackathon-2025-F97316?style=for-the-badge)](https://sih.gov.in/)
[![Problem Statement](https://img.shields.io/badge/Problem_Statement-SIH25168-2563EB?style=for-the-badge)](https://sih.gov.in/)

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

<br/>

<img src="docs/screenshots/dashboard.png" alt="InnoSphere farm dashboard" width="90%" />

</div>

---

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Main Motive](#-main-motive)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [How It Works](#%EF%B8%8F-how-it-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation Guide](#-installation-guide)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Security](#%EF%B8%8F-security)
- [Supported Languages](#-supported-languages)
- [Roadmap](#-roadmap)
- [Team](#-team)
- [Contributing](#-contributing)
- [License](#-license)

---

## 📖 About the Project

**Smart India Hackathon 2025 | Team InnoSphere (SIH25168)**

This project is an AI-powered digital agriculture advisory platform designed to help Indian farmers improve productivity, income, and sustainability. By leveraging real-time weather data, soil health information (AgriStack / Soil Health Cards), crop history, and live mandi prices, the platform delivers personalized recommendations for crop selection, irrigation planning, fertilizer usage, pest control, and market decisions.

The system enables farmers to securely register using mobile OTP, create detailed farm profiles, and receive timely advisories through a smart dashboard and a multilingual voice/text chatbot (**Krishi Sakhi**). The platform integrates AI models from Gemini and is deployed on scalable cloud infrastructure.

Developed for Smart India Hackathon 2025, the solution aligns with national digital agriculture initiatives such as **AgriStack** and the **Soil Health Card Scheme**. It is designed to be scalable, inclusive, and future-ready, supporting farmers in transitioning from traditional practices to scientific, data-driven farming across rural India.

---

## 🎯 Main Motive

Most small and marginal farmers in India make critical decisions such as what to sow, when to irrigate, how to treat a pest, and where to sell based on tradition or word of mouth. Expert advice is often far away, written in a language they don't read comfortably, or spread across many government portals.

**InnoSphere's goal is to put a personal agricultural expert in every farmer's pocket:**

| Problem | How InnoSphere addresses it |
| --- | --- |
| 🗣️ Language & literacy barriers | Voice-first interface with speech input and spoken answers in **7 Indian languages** |
| 🐛 Late or wrong pest diagnosis | **Pest Doctor** identifies crop diseases from a single leaf photo and suggests organic and chemical remedies |
| 🌱 Guesswork in crop planning | **Crop Advisor** recommends crops using soil type, irrigation, season and live weather, with a day-by-day schedule |
| 🧪 Soil Health Cards that are hard to read | **Soil Health** reads an uploaded card with AI and explains it in simple terms |
| 💰 Selling below fair price | **Mandi Prices** shows live APMC prices from the Government of India's open data portal |
| ☁️ Unexpected weather losses | Hyper-local 24-hour and 7-day forecasts on the dashboard |

---

## ✨ Key Features

- 🔐 **Mobile OTP Login & Registration**: simple, phone-number-based onboarding (demo OTP flow).
- 🗺️ **Farm Profile Setup**: pin the farm on an interactive map (Leaflet + OpenStreetMap), use GPS auto-detect, and add farm size, soil type, irrigation method and past crop history. Voice-guided setup is available.
- 📊 **Smart Farm Dashboard**: weather, soil-health status, pest-risk indicator, sustainability score, nearby mandi prices and notifications at a glance.
- 🤖 **Krishi Sakhi AI Chatbot**: a floating, always-available assistant that answers farming questions by text or voice in the farmer's language.
- 📸 **Pest Doctor**: upload or capture a leaf photo for AI diagnosis with symptoms, organic control, chemical control and safety advice, read aloud on request. Reports are saved to history, and farmers can **book an appointment** with an agriculture expert.
- 🧪 **Soil Health Card Analysis**: upload a Soil Health Card image or PDF and get an AI-generated, easy-to-understand summary, with a link to find nearby government soil-testing labs.
- 🌱 **AI Crop Advisor**: personalized crop recommendations with suitability scores and a precise, trackable day-by-day cultivation timeline.
- 🛒 **Mandi Connect**: live commodity prices (min / max / modal) from APMC markets via data.gov.in, with state filter, crop search (including voice search) and price-trend charts.
- 🌐 **Multilingual UI**: the entire interface switches between 7 languages instantly.
- 🧭 **Guided Product Tour**: first-time users get an interactive walkthrough of every feature.
- 📱 **Responsive Design**: collapsible sidebar on desktop, bottom navigation on mobile.

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%"><b>Login (Mobile OTP)</b><br/><img src="docs/screenshots/login.png" alt="Login screen" /></td>
    <td align="center" width="50%"><b>Farm Dashboard</b><br/><img src="docs/screenshots/dashboard.png" alt="Farm dashboard" /></td>
  </tr>
  <tr>
    <td align="center"><b>Mandi Prices (live APMC data)</b><br/><img src="docs/screenshots/mandi-connect.png" alt="Mandi prices" /></td>
    <td align="center"><b>Krishi Sakhi AI Assistant</b><br/><img src="docs/screenshots/krishi-sakhi.png" alt="Krishi Sakhi chatbot" /></td>
  </tr>
  <tr>
    <td align="center"><b>Pest Doctor</b><br/><img src="docs/screenshots/pest-doctor.png" alt="Pest Doctor" /></td>
    <td align="center"><b>AI Crop Advisor</b><br/><img src="docs/screenshots/recommendations.png" alt="Crop Advisor" /></td>
  </tr>
  <tr>
    <td align="center"><b>Soil Health Card Analysis</b><br/><img src="docs/screenshots/soil-health.png" alt="Soil Health" /></td>
    <td align="center"><b>Mobile View</b><br/><img src="docs/screenshots/mobile.png" alt="Mobile view" width="45%" /></td>
  </tr>
</table>

---

## ⚙️ How It Works

```mermaid
flowchart LR
    F([👨‍🌾 Farmer]) -->|Mobile OTP| A[Login / Register]
    A --> B[Farm Profile Setup<br/>map · soil · irrigation · crop history]
    B --> D{{Smart Dashboard}}

    D --> W[🌦️ Weather]
    D --> M[🛒 Mandi Prices]
    D --> P[📸 Pest Doctor]
    D --> S[🧪 Soil Health]
    D --> R[🌱 Crop Advisor]
    D --> K[🤖 Krishi Sakhi Chat]

    W <--> OM[(Open-Meteo API)]
    M <--> DG[(data.gov.in<br/>APMC prices)]
    B <--> OSM[(OpenStreetMap<br/>Nominatim)]
    P & S & R & K <--> PX[/🔒 /api/gemini<br/>serverless proxy/]
    PX <--> G[(Google Gemini<br/>2.5 Flash)]
```

1. **Onboarding:** the farmer signs up with a name and mobile number and verifies with an OTP. Their profile is stored locally in the browser (a simulated database in `localStorage` for the prototype).
2. **Farm profiling:** the farmer pins the farm on a map or uses GPS. The address is reverse-geocoded with OpenStreetMap Nominatim, and soil type, irrigation and crop history are recorded. All later advice is based on this profile.
3. **Real-time context:** the dashboard fetches a hyper-local forecast from **Open-Meteo** for the farm's coordinates and live mandi prices from **data.gov.in** for the farm's state.
4. **AI advisory:** each AI feature builds a context-rich, language-specific prompt and sends it to the app's own **`/api/gemini` serverless proxy**, which forwards it to **Google Gemini 2.5 Flash** using a server-side API key (the key never reaches the browser):
   - *Pest Doctor* sends the leaf image along with the crop name and gets a structured diagnosis and remedies back.
   - *Soil Health* sends the Soil Health Card image and gets a simplified, actionable summary back.
   - *Crop Advisor* sends soil, irrigation, farm size, month and live weather, and gets back structured JSON with crop suggestions, suitability scores and a day-wise timeline.
   - *Krishi Sakhi* holds a conversational chat with an agri-expert system prompt in the selected language.
5. **Voice layer:** the browser's **Web Speech API** handles speech-to-text for voice input and text-to-speech for reading answers aloud in the farmer's language.

---

## 🧰 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite 6 |
| **Styling** | Tailwind CSS, Hind font (Devanagari-friendly), Lucide icons |
| **AI / ML** | Google Gemini 2.5 Flash via `@google/genai` (vision + text + structured JSON output) |
| **Maps & Location** | Leaflet, OpenStreetMap, Nominatim geocoding, Browser Geolocation API |
| **Data APIs** | Open-Meteo (weather), data.gov.in AGMARKNET (mandi prices) |
| **Charts** | Recharts |
| **Voice** | Web Speech API (SpeechRecognition + SpeechSynthesis) |
| **Rendering** | React Markdown (AI responses) |
| **Backend** | Netlify Functions (secure Gemini proxy) |
| **Hosting** | Netlify |

---

## 📂 Project Structure

```
InnoSphere_Digital-Krishi/
├── docs/
│   └── screenshots/            # Images used in this README
├── netlify/
│   └── functions/
│       └── gemini.mts          # Serverless endpoint POST /api/gemini (production)
├── server/
│   └── geminiProxy.ts          # Shared, validated Gemini proxy logic (key stays server-side)
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx           # Farm overview: weather, soil, pest risk, mandi, notifications
│   │   ├── FirstTimeOnboarding.tsx # Farm profile wizard (map, GPS, soil, irrigation, crop history, voice guide)
│   │   ├── KrishiSakhi.tsx         # Multilingual AI chatbot with voice input
│   │   ├── MandiConnect.tsx        # Live APMC prices, search, filters and trend charts
│   │   ├── Navigation.tsx          # Sidebar (desktop) and bottom bar (mobile) navigation
│   │   ├── Onboarding.tsx          # Login / registration with mobile OTP
│   │   ├── PestDoctor.tsx          # Leaf-image disease diagnosis, remedies, expert booking
│   │   ├── Recommendations.tsx     # AI Crop Advisor with day-by-day cultivation timeline
│   │   ├── SoilHealth.tsx          # Soil Health Card upload and AI analysis
│   │   └── TourGuide.tsx           # Interactive first-time product tour
│   ├── services/
│   │   ├── authService.ts          # Mock OTP auth and localStorage user store
│   │   ├── geminiService.ts        # Client for /api/gemini (chat, vision, recommendations)
│   │   ├── mandiService.ts         # data.gov.in mandi price API client
│   │   └── weatherService.ts       # Open-Meteo forecast client
│   ├── App.tsx                 # App shell, routing between views, global chat and language menu
│   ├── constants.ts            # UI translations (7 languages), voice prompts, sample data
│   ├── index.tsx               # React entry point
│   ├── types.ts                # Shared TypeScript types
│   └── vite-env.d.ts           # Vite environment typings
├── .env.example                # Template for required environment variables
├── .gitignore
├── index.html                  # HTML entry (Tailwind, fonts, Leaflet)
├── LICENSE                     # MIT License
├── netlify.toml                # Netlify build, functions, security headers, SPA routing
├── package.json
├── tsconfig.json
└── vite.config.ts              # Vite config + local /api/gemini dev proxy
```

---

## 🚀 Installation Guide

### Prerequisites

| Requirement | Version | Check with |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | **18 or newer** (LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| [Git](https://git-scm.com/) | any recent version | `git --version` |
| Google Gemini API key | free tier works | [Get one here](https://aistudio.google.com/app/apikey) |
| Modern browser | Chrome or Edge recommended (best Web Speech API support) | n/a |

### Step 1: Clone the repository

```bash
git clone https://github.com/koushikimmidi/koushikimmidi-InnoSphere_Digital-Krishi.git
cd koushikimmidi-InnoSphere_Digital-Krishi
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Copy the example file and add your keys:

```bash
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Then open `.env` and set your Gemini API key:

```env
API_KEY=your_gemini_api_key_here
VITE_DATA_GOV_API_KEY=            # optional, see below
```

> 💡 **How to get a Gemini API key:** go to [Google AI Studio](https://aistudio.google.com/app/apikey), sign in with a Google account, click **Create API key**, and copy it into `.env`.

### Step 4: Start the development server

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

### Step 5: Log in with the demo account flow

1. Click **Create Account**, enter any name and a 10-digit mobile number, and continue.
2. When asked for the OTP, enter **`1234`** (this is a mock OTP for the prototype).
3. Complete the farm profile: pin your farm on the map (or tap GPS), then choose soil type and irrigation.
4. Follow the guided tour, then explore the dashboard.

> 🎙️ Allow **microphone**, **camera** and **location** permissions when the browser asks, so voice input, leaf-photo capture and GPS farm detection work.

### Step 6: Build for production (optional)

```bash
npm run build      # type-checks and builds into /dist
npm run preview    # serves the production build locally
```

### Troubleshooting

| Issue | Fix |
| --- | --- |
| AI features return an error | Check that `API_KEY` in `.env` is valid, then **restart** `npm run dev` (env vars are read at startup). In production, check the key is set in Netlify and redeploy. |
| Mandi prices are empty | data.gov.in may be slow or rate-limited. Add your own `VITE_DATA_GOV_API_KEY` or retry later. |
| Voice input does nothing | Use Chrome or Edge, allow microphone access, and use `localhost` or HTTPS (required by browsers). |
| Map doesn't load | Check your internet connection; map tiles come from OpenStreetMap. |
| Port 5173 already in use | Run `npm run dev -- --port 3000`. |

---

## 🔑 Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `API_KEY` | ✅ Yes | Google Gemini API key. Used **only on the server** (Vite dev proxy locally, Netlify Function in production). Powers Krishi Sakhi, Pest Doctor, Crop Advisor and Soil Health analysis. |
| `VITE_DATA_GOV_API_KEY` | ❌ Optional | Your own [data.gov.in](https://data.gov.in) API key for mandi prices. If unset, the public sample key is used. |

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check with `tsc` and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run type-check` | Run the TypeScript compiler without emitting files |

---

## 🌍 Deployment

The live app is hosted on **Netlify**: **https://digital-krishi-sakhi.netlify.app/**

To deploy your own copy:

1. Push the repository to your GitHub account.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Build settings are read automatically from `netlify.toml` (build command `npm run build`, publish directory `dist`, functions in `netlify/functions`).
4. Under **Site configuration → Environment variables**, add `API_KEY` (and optionally `VITE_DATA_GOV_API_KEY`). Make sure `API_KEY` is available to **Functions**.
5. Deploy. Netlify builds the site and deploys the `/api/gemini` function alongside it.

> 🔒 **Security:** the Gemini API key lives only in the serverless function's environment. It is never bundled into the frontend JavaScript. The proxy only accepts `POST` requests for the allowed model and limits request size.

---

## 🛡️ Security

- **Gemini API key stays server-side** behind the `/api/gemini` proxy (Netlify Function / Vite dev middleware).
- **Input validation** on the proxy: model allow-list, request size limit, only known generation options forwarded.
- **XSS protection:** user and AI text is HTML-escaped before it goes into generated reports.
- **Security headers** via `netlify.toml`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- **No secrets in the repository:** `.env` is git-ignored; use `.env.example` as a template.
- **Dependencies audited:** `npm audit` reports 0 known vulnerabilities.

Found a security issue? Please open a private report through GitHub's **Security → Report a vulnerability** tab instead of a public issue.

---

## 🗣️ Supported Languages

| English | हिंदी Hindi | मराठी Marathi | తెలుగు Telugu | தமிழ் Tamil | ಕನ್ನಡ Kannada | മലയാളം Malayalam |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## 🛣️ Roadmap

- [ ] Real SMS OTP authentication and a cloud database for farmer profiles
- [ ] Direct AgriStack and Soil Health Card portal integration
- [ ] Offline-first PWA support for low-connectivity villages
- [ ] Push / SMS alerts for weather and pest outbreaks
- [ ] More regional languages (Bengali, Gujarati, Punjabi, Odia)

---

## 👥 Team

<div align="center">

### Team InnoSphere · Amrita Vishwa Vidyapeetham

| Member | Role |
| --- | --- |
| **Koushik Immidi** | Team Lead |
| Allampati Sushanth | Team Member |
| Nidhi Sharma | Team Member |
| Magarla Charishma | Team Member |
| Yechuru Mithun Gupta | Team Member |
| Manukonda Pranav Surya | Team Member |

</div>

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [Smart India Hackathon](https://sih.gov.in/) for the problem statement and platform
- [Google Gemini](https://ai.google.dev/) for multimodal AI
- [Open-Meteo](https://open-meteo.com/) for free weather forecasts
- [Open Government Data Platform India](https://data.gov.in/) for mandi price data
- [OpenStreetMap](https://www.openstreetmap.org/) and [Leaflet](https://leafletjs.com/) for maps
- [Unsplash](https://unsplash.com/) for imagery

<div align="center">

**Made with 💚 for Indian farmers by Team InnoSphere**

⭐ If you find this project useful, please consider giving it a star!

</div>
