Created & Developed by [Mubashir Ali](#developer-creator) (Full-Stack Healthcare Technology Engineer | AI Healthcare Solutions Builder)

# 🏥 Schedura AI — Healthcare Operations Intelligence Platform

> **The AI platform that predicts, optimizes, and automates the entire patient scheduling journey.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![HIPAA Compliant](https://img.shields.io/badge/HIPAA-Compliant-green)](https://www.hhs.gov/hipaa)
[![Healthcare System](https://img.shields.io/badge/Healthcare%20System-Med%20Clinic%20X-indigo)](https://www.medclinicx.com/)

---

## 📋 Overview

**Schedura AI** is not just an appointment scheduler — it is a full **Healthcare Operations Intelligence Platform**. While traditional scheduling platforms focus on booking, Schedura AI operates at a fundamentally higher level, turning raw scheduling data into real-time operational intelligence.

> *"One Platform. Every Appointment. Every Resource. Every Decision."*

Missed appointments cost clinics and hospitals **millions of dollars every year**. Schedura AI addresses this at the root by:
- **Predicting** patient no-shows before they happen using AI risk profiling
- **Optimizing** doctor calendars, room allocations, and staff workloads in real time
- **Automating** waitlist filling, reminder campaigns, and self-healing schedule recovery
- **Orchestrating** the entire patient journey from booking to follow-up recall

---

## ✨ Key Features

### 🤖 AI Command Center (NASA-Style Control Room)
The flagship homepage after login — a real-time operational dashboard showing:
- **Digital Twin Metrics**: Live doctor utilization, wait times, no-show risk scores, and expected overtime
- **Scheduling Health Diagnostics**: AI anomaly detection with one-click self-healing recovery actions
- **Multi-AI Agent Monitor**: 8 specialized agents (Scheduling, Reception, Patient, Billing, Analytics, Operations, Compliance, Executive) with live log streams
- **AI Executive Copilot**: A natural language sidebar — ask questions like *"Why was yesterday slow?"* and get detailed breakdowns

### 📅 Smart Calendar Intelligence
- AI-scored appointment risk profiles with no-show probability per patient
- Doctor utilization forecasting and match scores
- Automated waitlist auto-slot assignment for cancelled appointments
- Hourly slot visualization with travel cluster optimization indicators

### 🧠 No-Show Prediction Engine
- Machine-learning-style patient attendance risk rankings
- Multi-factor risk analysis (weather, distance, history, time of day, traffic)
- Real-time doctor burnout and energy score monitoring
- Intervention recommendation system with suggested outreach steps

### 🏗️ Operations Center
- AI Priority-Based Queue Management (weighted by medical urgency and delay trends)
- Staffing projection vs. scheduled roster comparison
- Equipment status tracking and maintenance routing
- Actionable AI recommendations with projected financial impact

### 📊 Analytics Platform
- No-show rate optimization trend charts (baseline vs. Schedura AI active)
- Revenue lost vs. recovered visualization (monthly bar charts)
- Practitioner performance metrics with star ratings
- Multi-clinic capacity utilization comparisons (Downtown, Westside, Eastside, Northside)

### 🏥 Patient Portal
- Personalized appointment booking with AI-informed time slot suggestions
- Patient visit journey stepper: Booked → Confirmed → Checked In → Treatment → Payment → Recall
- Family group booking management
- Smart reminder preferences and digital check-in

### 🏢 Reception Dashboard
- Live arrival queue management
- One-click check-in confirmation and status updates
- Revenue recovery tracker for no-show slots
- Late patient notifications and automated rescheduling prompts

### 👨‍⚕️ Doctor Dashboard
- Personal schedule view with AI preparation notes per patient
- Burnout score monitoring and workload balancing alerts
- Patient history quick-access panels

### ⚙️ Automation Engine
- No-show intervention workflows (SMS, email, phone call sequences)
- Waitlist auto-fill triggers on cancellation events
- AI-powered schedule self-healing for disruptions
- Recurring appointment management and recall campaigns

---

## 🏗️ Project Architecture

```
Schedura AI
├── Public Marketing Site
│   ├── Landing Page (/)
│   ├── Features (/features)
│   ├── Pricing (/pricing)
│   ├── Security & Compliance (/security)
│   ├── Contact (/contact)
│   ├── Book Demo (/book-demo)
│   └── Solutions
│       ├── General Healthcare (/solutions/healthcare)
│       ├── Dental Practices (/solutions/dental)
│       └── Hospitals & Groups (/solutions/hospitals)
│
├── Patient Portal (/portal)
│
└── Dashboard (/dashboard)
    ├── AI Command Center (/dashboard)
    ├── Smart Calendar (/dashboard/calendar)
    ├── Prediction Engine (/dashboard/predictions)
    ├── Operations Center (/dashboard/operations)
    ├── Analytics Platform (/dashboard/analytics)
    ├── Automation Engine (/dashboard/automation)
    ├── Reception View (/dashboard/reception)
    └── Doctor View (/dashboard/doctor)
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **State** | React Context API + localStorage persistence |
| **Fonts** | Geist Sans & Geist Mono (Google Fonts) |
| **Rendering** | Static Site Generation (SSG) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/schedura-ai.git
cd schedura-ai

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout with metadata & fonts
│   ├── page.tsx                # Marketing landing page
│   ├── globals.css             # Global styles & Tailwind tokens
│   ├── dashboard/
│   │   ├── layout.tsx          # Dashboard shell (sidebar, Ctrl+K palette)
│   │   ├── page.tsx            # AI Command Center
│   │   ├── calendar/page.tsx   # Smart Calendar
│   │   ├── predictions/page.tsx # No-Show Prediction Engine
│   │   ├── operations/page.tsx # Operations Center
│   │   ├── analytics/page.tsx  # Analytics Platform
│   │   ├── automation/page.tsx # Automation Engine
│   │   ├── reception/page.tsx  # Reception Dashboard
│   │   └── doctor/page.tsx     # Doctor Dashboard
│   ├── portal/page.tsx         # Patient Portal
│   ├── features/page.tsx       # Features marketing page
│   ├── pricing/page.tsx        # Pricing plans page
│   ├── security/page.tsx       # Security & compliance page
│   └── solutions/              # Industry-specific solution pages
│
├── components/
│   └── shared/
│       ├── MarketingNav.tsx    # Public marketing navigation
│       └── MarketingFooter.tsx # Public marketing footer
│
├── context/
│   └── ScheduraContext.tsx     # Global state management & data store
│
└── lib/
    └── mockData.ts             # Mock data, AI agent types, queue logic
```

---

## 🎨 Design System

Schedura AI uses a **Premium SaaS Design Language** inspired by Linear, Stripe, and Vercel:

- **Color Palette**: HSL-based dynamic variables supporting dark/light mode
- **Typography**: Geist Sans with responsive `clamp()` scaling
- **Components**: Glassmorphism cards, gradient glow effects, micro-animations
- **Breakpoints**:
  - Mobile: `< 640px`
  - Tablet: `640px – 1024px`
  - Desktop: `1024px – 1440px`
  - Large: `> 1440px`

---

## 🔐 Security & Compliance

- **HIPAA Compliant** architecture design
- **End-to-end encryption** for all patient data
- **BAA Agreement** support for enterprise clients
- **Role-Based Access Control** (Admin, Doctor, Receptionist, Patient)
- **Audit logging** for all clinical data access events

---

## 🗺️ Roadmap

- [ ] Real EHR/EMR integration (Epic, Cerner, Athena)
- [ ] SMS/WhatsApp reminder delivery pipeline
- [ ] Mobile iOS/Android companion app
- [ ] Multi-language support (Spanish, French, Arabic)
- [ ] Predictive billing & insurance pre-authorization
- [ ] Voice assistant integration (Alexa, Google Assistant)
- [ ] Real-time telemedicine queue management

---

## 🤝 Healthcare Partner

This platform is built for and powered by **[Med Clinic X](https://www.medclinicx.com/)** — a leading healthcare system committed to delivering intelligent, patient-centered care.

---

## 📄 License

This project is proprietary software. All rights reserved © 2025 Schedura AI Inc.

---

*Built with ❤️ for modern healthcare operations.*

---

<a id="developer-creator"></a>
## 👤 Developer & Creator

I am a Full-Stack Healthcare Technology Developer specializing in building modern, scalable, and AI-powered healthcare platforms. I create high-performance digital solutions using React.js, Next.js, TypeScript, and Tailwind CSS to deliver fast, secure, and user-friendly experiences.

My expertise covers complete application development, from frontend architecture and responsive interfaces to backend systems powered by Node.js, REST APIs, GraphQL, PostgreSQL, and Prisma ORM. I build reliable platforms designed for scalability, performance, and long-term growth.

I work with modern cloud infrastructure including AWS, Vercel Edge, Google Cloud, Cloudflare CDN, Docker, and CI/CD pipelines to deploy secure and optimized applications.

With a strong focus on healthcare technology, I develop solutions including patient portals, AI automation systems, EHR integrations, and healthcare applications built around industry standards such as FHIR APIs and HIPAA compliance requirements.

My goal is to combine modern software engineering, cloud technologies, and healthcare innovation to help organizations build smarter digital experiences that improve patient engagement, operational efficiency, and healthcare delivery.

### 📫 Connect with Me

- 💼 **LinkedIn**: <a href="https://linkedin.com/in/mubashirali822" target="_blank" rel="noopener noreferrer">mubashirali822</a>
- 📧 **Email**: <a href="mailto:alimubashir822@gmail.com" target="_blank" rel="noopener noreferrer">alimubashir822@gmail.com</a>
- 🌐 **Website**: <a href="https://www.medclinicx.com/" target="_blank" rel="noopener noreferrer">medclinicx.com</a>
- 🏥 **View More Healthcare Solutions**: <a href="https://www.medclinicx.com/demo" target="_blank" rel="noopener noreferrer">medclinicx.com/demo</a>

⭐ *Building the next generation of digital healthcare technology.*
