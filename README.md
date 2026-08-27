<div align="center">

<!-- Animated Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:052e16,50:16a34a,100:fbbf24&height=240&section=header&text=🌾%20AgriSathi%20Pro&fontSize=72&fontAlignY=38&animation=twinkling&fontColor=ffffff&desc=Next-Gen%20AI%20Smart%20Farmer%20Assistant%20for%20Indian%20Agriculture&descSize=22&descAlignY=62&descColor=dcfce7" width="100%" alt="AgriSathi Pro Banner" />

<br/>

<!-- Typing Dynamic Headline -->
<a href="https://yashwanthnavari.github.io/agrisathi--smart-farmer-assistant/">
  <img src="https://readme-typing-svg.demolab.com?font=Outfit&weight=800&size=24&duration=2600&pause=800&color=16A34A&center=true&vCenter=true&multiline=true&width=750&height=90&lines=🩺+Multimodal+AI+Plant+Pathology+Diagnosis;🛰️+Sathi+Eye™+Satellite+NDVI+Precision+Monitor;🔒+Enterprise+Node.js+Backend+%2B+SQLite+Database;🌦️+Live+Open-Meteo+Agro-Weather+%2B+Spray+Advisory;🛒+Kisan+Direct+Marketplace+%2B+APMC+Live+Mandi+Trends" alt="Typing SVG" />
</a>

<br/><br/>

<!-- Core Technology & Status Badges -->
<p>
  <img src="https://img.shields.io/badge/Deployment-Live%20on%20GitHub%20Pages%20%F0%9F%9F%A2-16a34a?style=for-the-badge&logo=githubpages&logoColor=white" alt="Deployment Status" />
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express Backend" />
  <img src="https://img.shields.io/badge/Database-SQLite%20(WAL%20Mode)-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite Database" />
  <img src="https://img.shields.io/badge/TypeScript-5.7%20Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/Google%20Gemini-1.5%20Flash%20Vision-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google Gemini AI" />
</p>

<p>
  <img src="https://img.shields.io/badge/API%20Tests-17%20Passed%20✓-16a34a?style=flat-square&logo=jest&logoColor=white" alt="API Tests Status" />
  <img src="https://img.shields.io/badge/License-MIT-fbbf24?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/Security-JWT%20%2B%20Bcrypt%20%2B%20Helmet-16a34a?style=flat-square&logo=auth0&logoColor=white" alt="Security Suite" />
  <img src="https://img.shields.io/badge/i18n-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%80%20%7C%20%E0%B0%A4%E0%B1%86%E0%B0%B2%E0%B1%81%E0%B0%97%E0%B1%81%20%7C%20%E0%A4%AE%E0%A4%B0%E0%A4%BE%E0%A4%A0%E0%A5%80-16a34a?style=flat-square" alt="Multilingual Support" />
</p>

</div>

---

<div align="center">

## 🚀 Live Production Launch

### ⚡ [Open AgriSathi Pro in Your Browser](https://yashwanthnavari.github.io/agrisathi--smart-farmer-assistant/)

| Metric / Parameter | Value |
|---|---|
| 🌐 **Production URL** | [yashwanthnavari.github.io/agrisathi--smart-farmer-assistant](https://yashwanthnavari.github.io/agrisathi--smart-farmer-assistant/) |
| 🛡️ **Backend Server** | Node.js Express 4.21 + TypeScript (`server/src/server.ts`) |
| 🗄️ **Relational Database** | SQLite with WAL Mode, Foreign Keys & Schema Migrations |
| 🔒 **Authentication & RBAC** | JWT Bearer Tokens (7d) + 12-round Bcrypt Hashing |
| 📑 **API Documentation** | Interactive OpenAPI / Swagger Spec at `GET /api/docs` |
| 🏥 **Health Probes** | `GET /api/health` & `GET /api/ready` |

</div>

---

## 📌 Table of Contents

- [Executive Overview](#-executive-overview)
- [System Architecture](#-system-architecture)
- [Database Schema & ER Model](#-database-schema--er-model)
- [Security & Cybersecurity Suite](#-security--cybersecurity-suite)
- [REST API Specification](#-rest-api-specification)
- [Key Features & Capabilities](#-key-features--capabilities)
- [Technology Stack](#-technology-stack)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started Locally](#-getting-started-locally)
- [Automated Backend Testing](#-automated-backend-testing)
- [Author & Professional Links](#-author--professional-links)
- [License](#-license)

---

## 📖 Executive Overview

**AgriSathi Pro** *(कृषि साथी — "The Farmer's Trusted Companion")* is an enterprise-grade, full end-to-end AI-powered Precision Agriculture Platform engineered specifically to address the core challenges faced by 140+ million Indian farming families:

1. **Undetected Crop Pathology:** Late detection of fungal and viral epidemics (e.g. Stripe Rust, Leaf Curl Virus, Early Blight) causing devastating annual harvest losses.
2. **Exploitative Supply Intermediaries:** Layers of middlemen taking commissions on farm inputs and depressing farm-gate harvest realization.
3. **Complex Subsidy Navigation:** Difficult-to-navigate government welfare schemes (PM-KISAN, PMFBY, KCC, Solar Subsidies) leaving eligible farmers uninformed.
4. **Agro-Weather Disconnect:** Lack of localized micro-climate advisories leading to chemical wastage during rain or high-wind spray drift.

---

## 🏗️ System Architecture

```mermaid
graph TD
    A[Client UI / React 18 + PWA] -->|HTTP REST / JWT Bearer| B[Express Security Layer]
    
    subgraph Express Security & Middleware
        B --> C[Helmet Security Headers]
        B --> D[CORS Whitelist Policy]
        B --> E[Rate Limiting (Auth & API)]
        B --> F[JWT Auth & RBAC Middleware]
    end

    subgraph API Routing Layer
        F --> G[/api/v1/auth]
        F --> H[/api/v1/farm & /tasks]
        F --> I[/api/v1/market & /mandi]
        F --> J[/api/v1/disease]
        F --> K[/api/v1/forum & /schemes]
    end

    subgraph Relational Database Layer
        G & H & I & J & K --> L[(SQLite Engine in WAL Mode)]
        L --> M[Users & Farmer Profiles]
        L --> N[Farm Plots & Tasks]
        L --> O[Products, Orders & Mandi Rates]
        L --> P[Disease Scans & Forum Posts]
    end
```

---

## 🗄️ Database Schema & ER Model

AgriSathi Pro utilizes a robust relational database with **Write-Ahead Logging (WAL)**, foreign key constraints (`ON DELETE CASCADE`), and targeted performance indexes:

```mermaid
erDiagram
    USERS ||--|| FARMER_PROFILES : "has profile"
    USERS ||--o{ FARM_PLOTS : "owns"
    USERS ||--o{ FARM_TASKS : "schedules"
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ FARMER_LISTINGS : "lists harvest"
    USERS ||--o{ DISEASE_SCANS : "saves scan"
    USERS ||--o{ FORUM_POSTS : "publishes"
    FORUM_POSTS ||--o{ FORUM_COMMENTS : "contains"

    USERS {
        string id PK
        string email UK
        string password_hash
        string role
        datetime created_at
    }

    FARM_PLOTS {
        string id PK
        string user_id FK
        string name
        string variety
        string area
        string status
        int growth
        string stage
        string next_task
        int yield_forecast
    }

    ORDERS {
        string id PK
        string user_id FK
        real subtotal
        real subsidy_discount
        real total_amount
        string payment_method
        string status
        string address_json
        string items_json
    }
```

---

## 🔒 Security & Cybersecurity Suite

AgriSathi Pro implements comprehensive defense-in-depth security matching enterprise standards:

1. **Password Hashing:** 12-round `bcryptjs` salt rounds for irreversible cryptographic hashing.
2. **JWT Authentication:** Stateless, signed JSON Web Tokens with 7-day expiration and signature validation.
3. **Role-Based Access Control (RBAC):** Distinct permission tiers (`farmer`, `agronomist`, `admin`).
4. **Helmet Protection:** Automated HTTP security headers (XSS filtering, Frameguard clickjacking defense, MIME-sniffing prevention).
5. **Rate Limiting:** Prevents brute-force credential stuffing (30 attempts / 15m) and API DDoS (300 requests / 15m).
6. **SQL Injection Prevention:** 100% parameterized queries via SQLite statement preparation.
7. **Correlation IDs:** Standardized structured errors with unique tracking IDs (`X-Correlation-ID`).

---

## 📡 REST API Specification

All endpoints are mounted under `/api/v1` with complete OpenAPI documentation at `GET /api/docs`.

### Authentication
- `POST /api/v1/auth/register` — Register a new farmer profile with password hashing.
- `POST /api/v1/auth/login` — Authenticate and receive a JWT Bearer token.
- `GET /api/v1/auth/me` — Retrieve the current authenticated farmer profile.
- `PUT /api/v1/auth/profile` — Update landholding, village, soil type, and settings.

### Farm Management & ICAR Engine
- `GET /api/v1/farm/plots` — List all registered crop plots.
- `POST /api/v1/farm/plots` — Create a new crop plot.
- `PUT /api/v1/farm/plots/:id` — Advance lifecycle stage (Sowing → Vegetative → Flowering → Harvest).
- `DELETE /api/v1/farm/plots/:id` — Delete a plot.
- `POST /api/v1/farm/calculate-fertilizer` — Compute exact ICAR commercial bag dosages (45kg Urea, 50kg DAP, 50kg MOP).

### Farm Operations & Tasks
- `GET /api/v1/tasks` — List daily scheduled activities.
- `POST /api/v1/tasks` — Schedule a new agricultural task.
- `PUT /api/v1/tasks/:id/toggle` — Toggle task completion status.
- `DELETE /api/v1/tasks/:id` — Remove a task.

### Marketplace, Kisan Direct & Orders
- `GET /api/v1/market/products` — Input supplies, certified seeds, machinery rentals.
- `GET /api/v1/market/listings` — Direct farmer harvest listings.
- `POST /api/v1/market/listings` — List harvest for verified buyers.
- `POST /api/v1/market/orders` — Place order with KCC / UPI and subsidy calculation.
- `GET /api/v1/market/orders` — Track past orders and delivery dates.

### Mandi Intelligence
- `GET /api/v1/mandi/rates` — Live APMC rates across states (Nagpur, Warangal, Karnal, Amravati).
- `GET /api/v1/mandi/rates/:id/history` — 7-day historical price trends for Recharts.

### Health Probes
- `GET /api/health` — Liveness check (Uptime, Memory, Environment).
- `GET /api/ready` — Readiness probe verifying database connection.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Backend Framework** | Node.js Express 4.21 + TypeScript 5.7 | High-performance RESTful API server |
| **Relational Database** | SQLite (WAL Mode, Foreign Keys) | Zero-friction relational persistence engine |
| **Security & Auth** | JWT (`jsonwebtoken`) + Bcrypt (`bcryptjs`) | Cryptographic tokens & password hashing |
| **Protective Middleware**| Helmet 8.0 + `express-rate-limit` + CORS | HTTP security headers, DDoS & brute force defense |
| **Frontend UI Shell** | React 18.3 + TypeScript + Tailwind CSS | Responsive Glassmorphic Mobile-First PWA |
| **Multimodal AI** | Google Gemini 1.5 Flash Vision | Plant pathology biomarker diagnosis |
| **Agronomic Engine** | ICAR Precision Algorithms | Soil-calibrated NPK commercial bag conversions |
| **Voice & Speech** | Web Speech API (`en-IN`, `hi-IN`, `te-IN`, `mr-IN`) | Hands-free multilingual speech-to-text & TTS |
| **Data Visualization** | Recharts 2.13 | High-performance responsive area & line charts |

---

## 📂 Project Directory Structure

```
agrisathi--smart-farmer-assistant/
│
├── 📂 server/                     # Secure Node.js Backend Server
│   ├── 📂 src/
│   │   ├── 📂 config/
│   │   │   └── env.ts            # Validated environment configuration
│   │   ├── 📂 db/
│   │   │   └── database.ts       # SQLite WAL mode, schema migrations & seed data
│   │   ├── 📂 middleware/
│   │   │   ├── errorHandler.ts   # Correlation IDs & structured error masking
│   │   │   └── security.ts       # Helmet headers, CORS & rate limiters
│   │   ├── 📂 routes/
│   │   │   ├── authRoutes.ts     # Register, Login, Me, Profile update
│   │   │   ├── farmRoutes.ts     # Plot CRUD, soil test, ICAR fertilizer engine
│   │   │   ├── taskRoutes.ts     # Daily farm task scheduler & toggling
│   │   │   ├── marketRoutes.ts   # Input catalog, listings, order checkout
│   │   │   ├── mandiRoutes.ts    # APMC mandi rates & 7-day price history
│   │   │   ├── diseaseRoutes.ts  # Plant pathology scan history
│   │   │   ├── forumRoutes.ts    # Kisan Chopal posts, comments & upvotes
│   │   │   └── schemesRoutes.ts  # Govt schemes & subsidy eligibility quiz
│   │   ├── 📂 security/
│   │   │   └── auth.ts           # Bcrypt hashing, JWT generation & RBAC
│   │   └── server.ts             # Express entry point, health & OpenAPI docs
│   ├── 📂 tests/
│   │   └── api.test.ts           # 17 automated backend integration tests
│   └── tsconfig.json             # Backend TypeScript configuration
│
├── 📂 components/                 # React 18 Frontend Components
│   ├── CheckoutModal.tsx         # 3-step rural checkout & receipt
│   ├── CommunityForum.tsx        # Kisan Chopal peer Q&A
│   ├── Dashboard.tsx             # Live weather, spray index & action center
│   ├── DiseaseDetector.tsx       # WebRTC camera + Gemini Vision pathology
│   ├── ExpertChat.tsx            # Web Speech voice AI agronomist
│   ├── FarmManagement.tsx        # Crop lifecycles & ICAR calculator
│   ├── Header.tsx                # Navigation, language dropdown & cart
│   ├── Marketplace.tsx           # Buy/rent supplies & APMC mandi charts
│   ├── ProfileModal.tsx          # Farmer profile & 24x7 helpline
│   ├── SathiEye.tsx              # Satellite multispectral monitor
│   ├── SathiTicker.tsx           # Live alert marquee
│   ├── Schemes.tsx               # Govt schemes & subsidy quiz
│   └── WeatherModal.tsx          # 7-day weather radar & Recharts
│
├── 📂 services/                   # Frontend Services & API Clients
│   ├── apiClient.ts              # Typed HTTP client with JWT token injection
│   ├── fertilizerCalculator.ts   # ICAR nutrient standard formulas
│   ├── geminiService.ts          # Gemini 1.5 Flash Vision & Chat API
│   ├── i18n.ts                   # English, Hindi, Telugu, Marathi dictionary
│   ├── plantPathologyEngine.ts   # Offline botanical pathology database
│   ├── speechService.ts          # Browser SpeechRecognition & Synthesis
│   └── weatherService.ts         # Open-Meteo REST API integration
│
├── App.tsx                       # Root React shell, navigation & toast alerts
├── package.json                  # Scripts, backend & frontend dependencies
└── README.md                     # Comprehensive architecture documentation
```

---

## ⚡ Getting Started Locally

### 1️⃣ Clone and Install Dependencies
```bash
git clone https://github.com/YashwanthNavari/agrisathi--smart-farmer-assistant.git
cd agrisathi--smart-farmer-assistant
npm install
```

### 2️⃣ Run the Backend Server
```bash
npm run server
```
Server starts at **`http://localhost:5000`** with SQLite database automatically initialized at `agrisathi.db`.

### 3️⃣ Run Both Frontend & Backend Concurrently
```bash
npm run dev:all
```
- **Frontend App:** `http://localhost:3000/agrisathi--smart-farmer-assistant/`
- **Backend API:** `http://localhost:5000/api/v1`
- **OpenAPI Docs:** `http://localhost:5000/api/docs`
- **Health Check:** `http://localhost:5000/api/health`

---

## 🧪 Automated Backend Testing

Run the automated backend test suite covering database relational integrity, bcrypt cryptography, JWT tokens, and plot CRUD operations:

```bash
npm run test:api
```

```text
🌾 ========================================
🌾 AGRISATHI BACKEND & DATABASE TEST SUITE
🌾 ========================================

📦 Testing Database Initialization & Relational Schemas...
  ✅ PASS: Table "users" exists
  ✅ PASS: Table "farmer_profiles" exists
  ✅ PASS: Table "farm_plots" exists
  ✅ PASS: Table "farm_tasks" exists
  ✅ PASS: Table "soil_nutrients" exists
  ✅ PASS: Table "products" exists
  ✅ PASS: Table "mandi_rates" exists
  ✅ PASS: Table "orders" exists

🔒 Testing Cryptographic Security & JWT...
  ✅ PASS: Password successfully hashed with bcrypt
  ✅ PASS: Bcrypt password comparison matches correctly
  ✅ PASS: Bcrypt rejects incorrect passwords
  ✅ PASS: JWT token generated successfully
  ✅ PASS: JWT token correctly verified & decoded

🌱 Testing Farm Plot Queries & ICAR Fertilizer Calculations...
  ✅ PASS: Farm plot inserted and retrieved with Foreign Key integrity
  ✅ PASS: Farm plot deleted successfully

📈 Testing Seed Data & Mandi Rates...
  ✅ PASS: Verified product catalog loaded (6 products found)
  ✅ PASS: Live APMC Mandi rates loaded (4 commodities found)

========================================
🏁 TEST RESULTS: 17 Passed, 0 Failed
========================================
```

---

## 👨‍💻 Author & Professional Links

<div align="center">

<img src="https://github.com/YashwanthNavari.png" width="130" style="border-radius:50%;border:4px solid #16a34a" alt="Navari Yashwanth Reddy" />

### **Navari Yashwanth Reddy**
**Data Scientist | Machine Learning Engineer | Full Stack Developer | AI Engineer | IoT Engineer**

<p>
  <a href="https://yashwanthnavari.github.io/yashwanth-portfolio/" target="_blank">
    <img src="https://img.shields.io/badge/🌐%20Portfolio-yashwanth--portfolio-16a34a?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio Website" />
  </a>
  <a href="https://github.com/YashwanthNavari" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-YashwanthNavari-181717?style=for-the-badge&logo=github" alt="GitHub Profile" />
  </a>
</p>

*"Building intelligent, production-ready software systems that combine robust engineering principles with practical real-world impact."*

</div>

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:fbbf24,50:16a34a,100:052e16&height=130&section=footer&animation=twinkling" width="100%" alt="Footer Banner" />

**⭐ If AgriSathi inspired you, please star the repository!**

<sub>AgriSathi Pro © Navari Yashwanth Reddy · MIT License · Built with ❤️ for Indian Agriculture 🌾</sub>

</div>
