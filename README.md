<div align="center">
<div style="padding: 1.5rem; background-color: https://www.google.com/search?q=%230f172a; border-radius: 1rem; display: inline-block; margin-bottom: 1rem;">
<svg xmlns="https://www.google.com/search?q=http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="https://www.google.com/search?q=%23f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-3 5.99-5.11a2 2 0 0 1 2.72-.28c.8.64 1.53 1.25 2.29 1.89V13z"/><path d="M20 13c0-5 3.5-7.5 7.66-8.95a1 1 0 0 0 .67.01C31.5 5.5 35 8 35 13v7a1 1 0 0 0-1 1c-2 1-4 3-5.99 5.11a2 2 0 0 0-2.72.28c-.8-.64-1.53-1.25-2.29-1.89V13z" display="none"/></svg>
</div>

<h1>Omit 🛡️</h1>
<p><strong>A 100% Client-Side, Privacy-First PII Scrubber for AI Interactions</strong></p>

</div>

<br />

📖 What is Omit?

Omit is a secure data sanitization tool designed to protect your Personally Identifiable Information (PII) before you send text to AI platforms like ChatGPT, Claude, or Gemini.

It acts as a secure middleman: you paste your raw text, Omit instantly replaces sensitive data (like emails, credit cards, and phone numbers) with safe tokens (e.g., [EMAIL_1]). Once the AI gives you a response, Omit seamlessly restores the original data back into the text.

The Superpower: Omit has absolutely no backend server. All scrubbing, matching, and storing happens inside your local browser's memory using a background Web Worker. Your data never leaves your device.

✨ Key Features

🔒 Zero-Data-Retention (100% Local): No APIs, no databases, no tracking. Everything runs client-side.

⚡ Zero-Blocking Performance: Uses a dedicated background Web Worker thread to process massive walls of text without freezing the UI.

🧠 Smart Detection Engine: Uses Regular Expressions combined with algorithmic validation (like the Luhn Algorithm for credit cards) to prevent false positives.

🔄 Two-Way Workflow: Easily mask outbound prompts and unmask inbound AI responses.

🎛️ Granular Controls: Toggle specific detection rules on or off (Emails, Cards, Phones, IDs).

📊 Real-time Analytics: See exactly what was protected with the dynamic stats panel.

🎨 Beautiful UI: Built with Tailwind CSS v4 and shadcn/ui for a premium, accessible user experience.

🛠️ How It Works

Paste Raw Text: Enter text containing sensitive information into the Input Area.

Mask PII: Omit's Web Worker scans the text, generates a secure [TOKEN], and saves the original value securely in a local Zustand memory vault.

Send to AI: Copy the safe, tokenized output and paste it into your favorite AI chatbot.

Unmask AI Reply: Paste the AI's response (containing the tokens) back into Omit and click "Unmask AI Reply". Omit uses fuzzy matching to swap the tokens back to your original data.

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

Navigate to http://localhost:3000 in your browser.

📂 Project Structure Overview

src/
├── app/
│   ├── layout.tsx         # Root layout and metadata
│   ├── page.tsx           # Main Omit dashboard UI
│   └── globals.css        # Tailwind v4 configuration
├── components/ui/         # Reusable shadcn components (Card, Button, etc.)
├── hooks/
│   └── useOmitEngine.ts   # React hook bridging the UI to the Web Worker
├── lib/
│   ├── index.ts           # Core Regex patterns and PII metadata
│   └── scrubber.ts        # The brain: Luhn algorithm, token generation, fuzzy restore
├── store/
│   └── useSecretStore.ts  # Zustand store acting as the secure, temporary memory vault
└── workers/
    └── scrubber.worker.ts # Background thread to keep the UI buttery smooth


🛡️ Security & Privacy Promise

This application is built with a "Trust No One" philosophy.

There are no fetch() or axios calls to external servers.

The useSecretStore persists only in RAM. If you refresh the page or click "Clear", the vault is completely wiped.

The repository does not include any analytics trackers (like Google Analytics).

🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check out the issues page if you want to contribute.

📝 License

This project is open-source and available under the MIT License.
