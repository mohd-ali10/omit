# Omit: Privacy-First PII Scrubber for AI Interactions

**Project Overview:**
You are to build "Omit", a privacy-first PII (Personally Identifiable Information) scrubber application. Originally a Next.js web application, this version will be built natively in Flutter (Dart) as a cross-platform application (iOS, Android, Web, and Desktop).

**Core Mission:**
Provide a 100% client-side, zero-trust data sanitization engine that protects sensitive data before sending text to AI platforms (like ChatGPT or Claude).

**The Workflow:**
1. **Input:** The user pastes raw text containing sensitive data into a secure text area.
2. **Mask (Scrub):** The user triggers the scrubbing process. PII is detected and replaced with tokens (e.g., `jane@example.com` -> `[EMAIL_1]`). The original mapping is stored *securely in memory*.
3. **Send:** The user copies the sanitized text and pastes it into an external AI platform.
4. **Receive:** The user gets a response from the AI platform (which will include the tokens, e.g., "I have emailed [EMAIL_1]") and pastes it back into Omit.
5. **Restore (Unmask):** The user triggers the restoration process. Omit finds the tokens in the AI's response and replaces them with the original data from its memory vault.

**Key Requirements & Constraints:**

*   **Zero Data Retention:** There is absolutely no backend, no cloud synchronization, and no external APIs used for processing. No telemetry or tracking.
*   **Volatile Memory Vault:** The mapping between tokens and original text must be stored entirely in volatile memory (RAM). When the app is closed, cleared, or refreshed, the vault must be completely wiped. Do NOT persist this mapping using `shared_preferences`, SQLite, or any local storage.
*   **Zero-Blocking Performance:** Processing potentially large blocks of text with heavy Regular Expressions can block the main UI thread, causing jank. You **MUST** use Dart `Isolate`s (e.g., using `compute` or `Isolate.run`) to offload the PII detection, masking, and unmasking processes.
*   **Intelligent Detection:**
    *   Implement robust RegEx for standard PII types:
        *   Emails (RFC 5322 standard)
        *   Credit Cards (Pattern + Luhn Algorithm validation)
        *   Phone Numbers (US/NANP and E.164 formats)
        *   SSN (Standard pattern, excluding invalid ranges)
        *   IP Addresses (IPv4 and IPv6)
    *   Tokens should look like `[TYPE_ID]` (e.g., `[EMAIL_1]`, `[CC_2]`).
*   **Fuzzy Matching Restoration:** The AI might format the returned tokens slightly differently (e.g., `**[EMAIL_1]**` or `([EMAIL_1])`). The unmasking process must be resilient enough to find the token despite surrounding markdown or punctuation.
*   **State Management:** Use a robust state management solution (like Riverpod or Bloc/Cubit) to manage the UI state (input text, output text, active PII rules) and the in-memory Vault.
*   **UI/UX:**
    *   Clean, premium, modern design (think Tailwind/shadcn ui but in Flutter).
    *   Dark and Light mode support based on system preferences.
    *   Clear visual indication of what PII types were detected (e.g., a summary chip showing "2 Emails, 1 Phone Number hidden").
    *   Granular settings to toggle which PII types to detect.

**Technical Stack (Flutter):**
*   **Language:** Dart
*   **Framework:** Flutter (latest stable)
*   **State Management:** Riverpod (recommended for clean separation of the volatile vault)
*   **Concurrency:** Dart Isolates (`dart:isolate` / `compute`)

**Step-by-Step Implementation Guide:**

1.  **Project Setup & Theming:** Initialize the Flutter project. Setup your chosen state management and configure a clean light/dark theme.
2.  **The Vault (State):** Create the in-memory store. It needs methods to:
    *   Add a mapping (Token -> Original Value).
    *   Retrieve an original value by Token.
    *   Clear the entire vault.
3.  **Detectors & RegEx:** Create a library of PII detectors. Each detector needs a robust RegEx and an optional validation function (like Luhn for Credit Cards).
4.  **The Engine (Isolates):** Write the core processing functions that will run in Isolates.
    *   `maskText(String input, List<Detector> activeRules)`: Finds PII, generates tokens, returns the masked text and the required new vault entries.
    *   `unmaskText(String aiResponse, Map<String, String> vault)`: Uses regex to find tokens in the AI response and replaces them using the vault mapping.
5.  **UI Construction:**
    *   Main split view: Raw Input on one side/top, Output on the other side/bottom.
    *   Action buttons: "Scrub/Mask" and "Restore/Unmask".
    *   Settings Panel: Toggles for turning specific PII detectors on/off.
6.  **Integration & Testing:** Connect the UI to the State Management and the Isolate Engine. Ensure the UI remains perfectly smooth while processing a large text block (e.g., "Lorem Ipsum" with 50 emails mixed in).

**Deliverables:**
Please provide the complete, functional Dart code for this application. Organize the code logically (e.g., `models/`, `engine/`, `state/`, `ui/`). Ensure the RegEx patterns are solid and the `compute` isolate logic is correctly implemented to prevent UI freezing.