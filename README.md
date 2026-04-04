# 🛡️ Omit — Privacy-First PII Scrubber for AI Interactions

> **A 100% client-side, zero-trust data sanitization engine that protects your Personally Identifiable Information (PII) before sending text to AI platforms.**

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38b2ac?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Web Workers](https://img.shields.io/badge/Performance-Web%20Workers-brightgreen)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)

✨ **Zero Data Retention** • ⚡ **Zero-Blocking Performance** • 🔐 **Local-First Architecture**

</div>

---

## 📑 Table of Contents

<details open>
<summary><strong>Click to expand sections</strong></summary>

1. [📖 Overview](#-overview)
2. [✨ Key Features](#-key-features)
3. [🔐 Supported PII Types](#-supported-pii-types)
4. [🏗️ Architecture](#️-architecture)
5. [💻 Tech Stack](#-tech-stack)
6. [🚀 Getting Started](#-getting-started)
7. [📂 Project Structure](#-project-structure)
8. [🛡️ Security Promise](#️-security-promise)
9. [🤝 Contributing](#-contributing)
10. [📝 License](#-license)

</details>

---

## 📖 Overview

### What is Omit?

**Omit** is a high-performance, privacy-first data sanitization toolkit designed to protect sensitive Personally Identifiable Information (PII) during interactions with AI platforms like ChatGPT, Claude, or Gemini.

```
Your Raw Text → Omit (Client-Side) → Tokenized Safe Text → AI Platform
                                                    ↓
Your Final Output ← Omit Restores ← AI Response ← You Copy/Paste
```

### The Core Workflow

| Step | Action | Result |
|------|--------|--------|
| **1️⃣ Input** | Paste text with sensitive data | Raw content in secure textarea |
| **2️⃣ Mask** | Click "Mask PII" | PII replaced with `[TOKEN_X]` placeholders |
| **3️⃣ Send** | Copy sanitized text to AI | Zero identifiable data leaves your device |
| **4️⃣ Receive** | Paste AI response back | Omit recognizes tokens in any format |
| **5️⃣ Restore** | Click "Unmask" | Original data seamlessly restored locally |

### Why Omit?

> 🚨 **The Problem**: Pasting sensitive information into AI chat interfaces may expose data to logging, training, or third-party storage.

> ✅ **The Solution**: Omit ensures sensitive data *never leaves your device in identifiable form* — while preserving context for meaningful AI interactions.

---

## ✨ Key Features

### 🔒 Zero-Data-Retention Architecture
- **No Backend**: Pure static hosting — no servers, no databases
- **No External APIs**: All processing via browser-native APIs only
- **No Telemetry**: Zero analytics, tracking, or crash reporters
- **Volatile Memory**: Token vault wiped on refresh/close/clear

### ⚡ Zero-Blocking Performance
- Heavy regex operations run in isolated **Web Workers**
- Large documents processed in chunks to prevent UI freeze
- Real-time progress feedback for user confidence
- Cancellation support for interrupting long operations

### 🧠 Intelligent Detection Engine

```
Raw Input → Regex Scan → Algorithmic Validation → Context Filtering → Tokenize
```

| PII Type | Primary Check | Secondary Validation |
|----------|--------------|---------------------|
| Credit Cards | Pattern regex | ✅ Luhn Algorithm |
| Email | RFC 5322 regex | Syntax + domain hint* |
| US Phone | NANP format regex | Area code validation |
| SSN | `XXX-XX-XXXX` pattern | Invalid range filtering |

> *Domain hints are optional, client-side only, and never transmitted.

### 🔄 Seamless Two-Way Workflow

**Masking Example:**
```
Input:  "Contact jane@example.com or call (555) 123-4567"
Output: "Contact [EMAIL_1] or call [PHONE_1]"
```

**Unmasking with Fuzzy Matching:**
```
AI Response: "Email **\[EMAIL_1\]** or dial ([PHONE_1])"
Restored:    "Email **jane@example.com** or dial ((555) 123-4567)"
```

- Handles token wrapping: `[TOKEN]`, `**[TOKEN]**`, `([TOKEN])`
- Tolerates whitespace and punctuation variations
- Case-insensitive recognition with collision-resistant tokens

### 🎛️ Granular Controls
- Toggle individual PII categories on/off
- Adjust strictness levels per detector type
- Add custom regex patterns for organization-specific identifiers
- Save/load rule presets locally (optional, encrypted)

### 📊 Real-Time Analytics
- Live counter of detected PII types
- Performance metrics (processing time, worker latency)
- Visual breakdown via interactive charts
- Export session summary as JSON for audit trails

### 🎨 Premium, Accessible UI
- **Design**: Tailwind CSS v4 with CSS variables for theming
- **Components**: shadcn/ui built on Radix UI primitives (fully accessible)
- **Themes**: Dark/Light mode with system-preference detection
- **Accessibility**: WCAG 2.1 AA compliant, keyboard navigation ready
- **Responsive**: Mobile-first design optimized for all screen sizes

---

## 🔐 Supported PII Types

| Data Type | Detection Method | Validation | Example Output |
|-----------|-----------------|------------|----------------|
| 📧 Email Addresses | RFC 5322 regex | Syntax check | `[EMAIL_1]` |
| 💳 Credit/Debit Cards | BIN-range + length | ✅ Luhn Algorithm | `[CC_1]` |
| 📞 US Phone Numbers | NANP format regex | Area code validation | `[PHONE_1]` |
| 🌍 International Phones | E.164 pattern regex | Country code check | `[PHONE_2]` |
| 🔢 US Social Security | `XXX-XX-XXXX` pattern | Invalid range filter | `[SSN_1]` |
| 🪪 Passport Numbers | Country-specific patterns | Format validation | `[PASSPORT_1]` |
| 🚗 Driver's License | State-specific regex | Length + charset check | `[DL_1]` |
| 🌐 IP Addresses | IPv4/IPv6 regex | Range validation | `[IP_1]` |
| ⚙️ Custom Patterns | User-defined regex | Optional callback | `[CUSTOM_1]` |

---

## 🏗️ Architecture

### System Components

```mermaid
graph TB
    subgraph Browser["🌐 User's Browser"]
        UI[React UI Layer]
        Hook[useOmitEngine Hook]
        Store[Zustand Vault]
        Worker[Web Worker]
        
        UI --> Hook --> Store
        Hook <--> Worker
    end
    
    subgraph WorkerThread["⚙️ Background Thread"]
        Parser[Text Parser]
        Detectors[PII Detectors]
        Validator[Algorithmic Validators]
        Mapper[Token-Vault Mapper]
        
        Parser --> Detectors --> Validator --> Mapper
    end
```

### Data Flow Summary

1. **User initiates masking** → React hook receives text + active rules
2. **Web Worker processes** → Parallel detector execution with validation
3. **Token generation** → Secure tokens created, raw values stored in volatile memory
4. **Result returned** → Sanitized text + metadata sent back to main thread
5. **Unmasking** → Fuzzy regex matching restores originals from in-memory vault

### Memory Security Model

- Token vault persists **only in RAM** — never serialized or persisted
- Optional lightweight obfuscation for defense-in-depth
- Secure wipe pattern: overwrite memory before deletion
- Zero network calls for processing — complete isolation

---

## 💻 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 14 (App Router) | Routing, optimization, static export |
| **Language** | TypeScript 5.3+ | Type safety, developer experience |
| **Styling** | Tailwind CSS v4 + shadcn/ui | Responsive, accessible UI components |
| **State** | Zustand | In-memory token vault, UI state |
| **Concurrency** | Native Web Workers | Background PII processing |
| **Icons** | Lucide React | Consistent, lightweight iconography |
| **Testing** | Vitest + Playwright | Unit and end-to-end test coverage |

---

## 🚀 Getting Started

### Prerequisites
```bash
Node.js >= 18.17.0
npm >= 9.x  (or pnpm/yarn)
Git >= 2.40.0
```

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/omit.git
cd omit

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Environment Setup (Optional)
```bash
# Copy example config
cp .env.example .env.local

# Review optional settings (all defaults work for local dev)
# - NEXT_PUBLIC_APP_NAME: Custom app title
# - NEXT_PUBLIC_MAX_TEXT_LENGTH: Input size limit
# No API keys required — 100% client-side!
```

### Deployment Options

| Platform | Command | Notes |
|----------|---------|-------|
| **Vercel** | `vercel --prod` | Zero-config, recommended |
| **Netlify** | Connect via Git | Add `@netlify/plugin-nextjs` |
| **Static Export** | `npm run build` | Deploy `/out` to any static host |
| **Docker** | `docker build -t omit .` | Multi-stage production image |

---

## 📂 Project Structure

```
omit/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   ├── hooks/               # React hooks (UI ↔ Worker bridge)
│   ├── lib/                 # Core logic: patterns, validators, tokenizer
│   ├── store/               # Zustand vault (volatile memory)
│   └── workers/             # Background processing thread
├── tests/                   # Unit + E2E test suites
├── public/                  # Static assets
├── package.json             # Scripts & dependencies
├── next.config.js           # CSP headers, build config
└── README.md                # This file
```

### Key Files

| File | Responsibility |
|------|---------------|
| `scrubber.worker.ts` | Background PII detection & tokenization |
| `useSecretStore.ts` | In-memory token ↔ original mapping (volatile) |
| `patterns.ts` | Centralized, audited regex library |
| `fuzzyMatcher.ts` | Token restoration with formatting tolerance |
| `layout.tsx` | Root layout with security headers (CSP) |

---

## 🛡️ Security Promise

### "Trust No One" Principles

```
Your Device → Omit (Client) → Tokenized Text → AI Platform
     ↑                                    ↓
     └────── Restored Output ←───────────┘
     
✅ No external network calls for processing
✅ No data persistence beyond session
✅ No telemetry, analytics, or tracking
```

### Technical Safeguards

| Threat | Mitigation |
|--------|-----------|
| **Data Exfiltration** | Zero external API calls; CSP headers block unauthorized requests |
| **Memory Scraping** | Volatile storage; secure wipe on clear/close |
| **Supply Chain Risk** | Minimal dependencies; pinned versions; CI audit checks |
| **XSS/Injection** | All input treated as data; React auto-escaping; strict CSP |

### Privacy by Design
- ✅ **Data Minimization**: Only process explicitly submitted text
- ✅ **Purpose Limitation**: Tokens used solely for round-trip restoration
- ✅ **Storage Limitation**: Zero persistence; volatile memory only
- ✅ **Transparency**: Open-source code; no hidden functionality
- ✅ **User Control**: One-click clear; granular toggles; export/delete options

---

## 🤝 Contributing

We welcome contributions that enhance privacy, performance, or usability!

### Quick Start Guide

```bash
# 1. Fork & clone
gh repo fork yourusername/omit --clone
cd omit
git checkout -b feature/your-idea

# 2. Develop with standards
npm install your-dep --save-exact
# Write tests → Run type check → Lint → Test

# 3. Validate before PR
npm run validate  # Runs: lint + typecheck + test + build

# 4. Submit PR
# - Descriptive title: feat: add IBAN detector
# - Link issue: Closes #123
# - Include test coverage
```

### Good First Issues
Look for these labels in [Issues](https://github.com/yourusername/omit/issues):
- 🟢 `good first issue` — Beginner-friendly tasks
- 🔍 `help wanted` — Areas needing community input
- ♿ `accessibility` — Enhance WCAG compliance
- 🌍 `i18n` — Add language/locale support

---

## ❓ FAQ

<details>
<summary><strong>❓ Does Omit work offline?</strong></summary>

✅ **Yes!** Once loaded, Omit requires no network connection. All processing occurs locally using cached assets.

</details>

<details>
<summary><strong>❓ What happens if I close the tab?</strong></summary>

🔒 **All sensitive data is immediately wiped**. The in-memory vault is volatile — closing the tab irreversibly deletes token mappings.

</details>

<details>
<summary><strong>❓ Can Omit detect PII in images or PDFs?</strong></summary>

🖼️ **Not currently**. Omit processes plain text only. For documents: extract text client-side first, then paste into Omit.

</details>

<details>
<summary><strong>❓ How accurate is fuzzy restore?</strong></summary>

🎯 **Near-perfect in practice**. Tokens include checksums to prevent collisions. Ambiguous cases are highlighted for manual review.

</details>

---

## 📝 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for full terms.

```text
MIT License — Copyright (c) 2024 Omit Contributors
Free to use, modify, and distribute. No warranty provided.
```

---

<div align="center">
  <sub>🛡️ Built with privacy, performance, and developer experience in mind</sub>
  <br />
  <sub>Questions? Open an issue or start a discussion on GitHub</sub>
</div>
