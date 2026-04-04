<div align="center">
<div style="padding: 1.5rem; background-color: https://www.google.com/search?q=%230f172a; border-radius: 1rem; display: inline-block; margin-bottom: 1rem;">
<svg xmlns="https://www.google.com/search?q=http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="https://www.google.com/search?q=%23f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-3 5.99-5.11a2 2 0 0 1 2.72-.28c.8.64 1.53 1.25 2.29 1.89V13z"/><path d="M20 13c0-5 3.5-7.5 7.66-8.95a1 1 0 0 0 .67.01C31.5 5.5 35 8 35 13v7a1 1 0 0 0-1 1c-2 1-4 3-5.99 5.11a2 2 0 0 0-2.72.28c-.8-.64-1.53-1.25-2.29-1.89V13z" display="none"/></svg>
</div>

<h1>Omit 🛡️</h1>
<p><strong>A 100% Client-Side, Privacy-First PII Scrubber for AI Interactions</strong></p>

</div>

<br />

📖 What is Omit?

Omit is a secure, high-performance data sanitization tool designed to protect your Personally Identifiable Information (PII) before you send text to AI platforms like ChatGPT, Claude, or Gemini.

It acts as a secure middleman: you paste your raw text, and Omit instantly replaces sensitive data with safe placeholders (e.g., [EMAIL_1]). Once the AI gives you a response, Omit seamlessly restores the original data back into the text using fuzzy matching.

The Superpower: Omit has absolutely no backend server. All scrubbing, matching, and storing happens inside your local browser's memory using a background Web Worker. Your data never leaves your device.

✨ Key Features

🔒 Zero-Data-Retention (100% Local): No APIs, no databases, no telemetry, no tracking. Everything runs client-side.

⚡ Zero-Blocking Performance: Uses a dedicated background Web Worker thread to process massive walls of text without freezing the user interface.

🧠 Smart Detection Engine: Uses Regular Expressions combined with algorithmic validation (such as the Luhn Algorithm for credit cards) to prevent false positives and over-scrubbing.

🔄 Two-Way Workflow: Easily mask outbound prompts (Raw Text -> AI) and unmask inbound responses (AI Reply -> Original Data).

🎛️ Granular Controls: Toggle specific detection rules on or off depending on your needs.

📊 Real-time Analytics: A dynamic stats panel shows exactly what was protected during each session.

🎨 Premium UI: Built with Tailwind CSS v4 and shadcn/ui for a highly polished, accessible, and responsive user experience.

🎯 Supported PII Types

Data Type

Validation Method

Example Output

Email Addresses

Regex Standard

[EMAIL_1]

Credit Cards

Regex + Luhn Algorithm Check

[CC_1]

US Phone Numbers

Regex Standard

[PHONE_1]

Intl Phone Numbers

Regex Standard

[PHONE_2]

SSNs & IDs

Regex Standard

[ID_1]

Passports / Drivers Licenses

Regex Standard

[ID_2]

🛠️ How It Works (The Architecture)

Input & Trigger: You paste text containing sensitive information into the React UI and click "Mask PII".

Web Worker Offload: The React component hands the text string off to a background Web Worker. This prevents the browser from freezing on large documents.

Scrubbing Engine: Inside the worker, the engine scans for PII. When it finds a potential Credit Card, it mathematically verifies it using the Luhn Algorithm.

Tokenization & Vault: The worker generates a secure [TOKEN] and sends the map back to the main thread, which saves the original values securely in a local Zustand memory vault.

AI Interaction: You safely use the tokenized text with your AI of choice.

Unmasking: You paste the AI's response back into Omit. Omit uses fuzzy regex matching (to handle formatting changes like **[EMAIL_1]** or ([EMAIL_1])) to perfectly swap the tokens back to your original data.

💻 Technology Stack

Framework: Next.js (App Router)

Styling: Tailwind CSS v4 & Lucide Icons

UI Components: shadcn/ui (Radix UI primitives)

State Management: Zustand (in-memory secret vault)

Concurrency: Native HTML5 Web Workers

Language: TypeScript

🚀 Getting Started

To run this project locally on your machine:

1. Clone the repository

git clone [https://github.com/yourusername/omit.git](https://github.com/yourusername/omit.git)
cd omit


2. Install dependencies

npm install
# or yarn install / pnpm install


3. Start the development server

npm run dev


4. Open the App

Navigate to http://localhost:3000 in your browser to see the application running locally.

📂 Project Structure Overview

src/
├── app/
│   ├── layout.tsx         # Root layout and metadata
│   ├── page.tsx           # Main Omit dashboard UI
│   └── globals.css        # Tailwind v4 configuration
├── components/ui/         # Reusable shadcn components (Card, Button, Textarea, Badge)
├── hooks/
│   └── useOmitEngine.ts   # React hook bridging the UI to the Web Worker
├── lib/
│   ├── index.ts           # Core Regex patterns and PII metadata definitions
│   └── scrubber.ts        # The brain: Luhn algorithm, token generation, fuzzy restore
├── store/
│   └── useSecretStore.ts  # Zustand store acting as the secure, temporary memory vault
└── workers/
    └── scrubber.worker.ts # Background thread to keep the UI buttery smooth


🛡️ Security & Privacy Promise

This application is strictly built with a "Trust No One" philosophy.

No Network Calls: There are absolutely no fetch(), axios, or XHR calls to external servers for processing.

Volatile Memory: The useSecretStore persists only in RAM. If you refresh the page, close the tab, or click the "Clear" button, your sensitive data is completely and irretrievably wiped.

No Telemetry: The repository does not include any analytics trackers (like Google Analytics, Mixpanel, etc.).

🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check out the issues page if you want to contribute to the engine's regex patterns or propose new features.

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License

This project is open-source and available under the MIT License.
