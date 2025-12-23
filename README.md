# Real-Time Audit System

A modern **Real-Time Audit System** built with **Next.js (App Router)** and **Supabase**, designed to support role-based access, real-time data updates, and secure audit workflows. This project is suitable for academic projects, capstones, and enterprise-style audit management use cases.

---

## 🚀 Tech Stack

* **Frontend**: Next.js 14 (App Router)
* **Backend / Auth / DB**: Supabase
* **Styling**: Tailwind CSS + shadcn/ui
* **Language**: TypeScript
* **Package Manager**: npm

---

## 📂 Project Structure

```
real-time-audit-system/
│
├── app/                # Next.js app router pages
├── components/         # Reusable UI components
├── hooks/              # Custom React hooks
├── lib/                # Supabase client & helpers
├── public/             # Static assets
├── styles/             # Global & Tailwind styles
├── proxy.ts            # API / proxy logic
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

* **Node.js ≥ 18**
* **npm ≥ 9**

Check versions:

```bash
node -v
npm -v
```

---

## 🔐 Environment Variables

Create a file named **`.env.local`** in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
```

### Where to get these values

1. Go to **Supabase Dashboard**
2. Select your project
3. Navigate to **Settings → API**
4. Copy:

   * Project URL
   * anon public key

---

## 📦 Installation (Using npm)

Install dependencies:

```bash
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` is recommended to avoid peer dependency conflicts.

---

## ▶️ Running the Project (Development)

```bash
npm run dev
```

Open your browser at:

```
http://localhost:3000
```

---

## 🏗️ Production Build

```bash
npm run build
npm run start
```

---

## 👥 User Roles (Expected)

The system is designed to work with role-based access such as:

* **User** – submits data
* **Auditor** – reviews records
* **Manager** – oversees audits
* **Admin** – full access

> These roles are typically managed using Supabase Auth + database tables with Row Level Security (RLS).

---

## 🛠️ Common Issues & Fixes

### Dependency errors

```bash
npm install --legacy-peer-deps
```

### App not reflecting env changes

Restart the dev server after editing `.env.local`.

### Supabase auth issues

* Ensure anon public key is used
* Confirm auth providers are enabled in Supabase

---

## 📌 Notes

* `npm fund` messages are informational and can be ignored
* This project is suitable for:

  * Academic submissions
  * Hackathons
  * Capstone projects
  * Audit & compliance demos

---

## 📄 License

This project is intended for **educational and academic use**. You may adapt it as needed.

---

## 🙌 Acknowledgements

* Next.js
* Supabase
* Tailwind CSS
* shadcn/ui

---

**Author(s):** Project Contributors
