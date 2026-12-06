# Sherlock Desk — EvidenceIQ AI

A working, source-grounded investigation prototype for the Build with Google Gemini hackathon.

## Run locally

Requires Node.js 22.13 or newer. No npm dependencies, API key or installation step is needed for sample mode.

```sh
npm run dev
```

Open `http://127.0.0.1:5173`. Records persist in the ignored `.local/sherlock.sqlite` database.

```sh
npm test
```

## Reviewer workflow

1. Ask **Compare the invoice amount with the payment**.
2. Open EVD-002 (invoice ₹125,000) and EVD-003 (ledger ₹152,000). The ₹27,000 difference requires review, not an allegation.
3. Explore Relationships and Timeline.
4. Select **Create review task**, inspect the exact action and confirm.
5. Inspect Review tasks and Audit history; reload to verify persistence.
6. Optionally connect a Gemini key, select model IDs available to your account and verify the connection. Use **Live** for native audio. Browser **Mic** speech recognition is distinct from Gemini Live.

## Sample mode and Gemini mode

Sample mode uses keyword retrieval and rule-based summaries over synthetic evidence. It is labeled throughout the UI and does not claim to call an AI model.

Gemini mode calls the Gemini API through the backend using a visitor-provided key. The answer is schema-checked and citation IDs must belong to the retrieved records. This validation does not prove semantic accuracy; the investigator must review sources.

Native Live audio uses a short-lived, one-use Gemini token minted by the backend, then a browser WebSocket. Audio is mono PCM, 16 kHz input and 24 kHz output. Live tools can retrieve records or propose an action; only explicit on-screen confirmation commits a task. Interruption events stop queued playback. Actual account access, audio, language and code-switching behavior must be verified with a valid key.

The key is held only in page memory and forwarded in request headers to the app backend for Google calls. It is not stored in cookies, local storage, database records or source. Reload or disconnect clears it. Users are responsible for their Google usage charges.

## Implemented scope

- Six curated synthetic evidence records with stable IDs, locators and content hashes.
- Case keyword retrieval, cited comparison, source viewer and source text download.
- Source-linked curated relationship graph and chronological record view.
- TXT, CSV, EML and JSON uploads under 150 KB, max 20 per session.
- Pending action, exact payload review, cancellation, expiry, idempotent confirmation, persisted task and audit record.
- Session isolation using an opaque HttpOnly SameSite cookie.
- Text report draft export.
- Optional Gemini answer integration and native Live audio client. These paths are implemented but not live-tested without a valid key.

## Architecture actually deployed

Vanilla HTML/CSS/JavaScript frontend → Cloudflare Worker → D1 relational database. The local server uses Node.js and SQLite with the same request handler. Gemini REST and native Live APIs are optional direct Google integrations. The original proposal's FastAPI, PostgreSQL, pgvector and broad multimodal ingestion are future architecture, not implemented features.

Repository files: `app.mjs` contains the complete readable application (synthetic records, retrieval, frontend and API). `server.mjs` adapts it to Node/SQLite. `workflow.test.mjs` contains integration tests. `schema.sql` contains the hosted schema. The full structured development source is available in `Sherlock_Desk_Source.zip`.

## Data and security boundaries

This is a public hackathon demo for synthetic data. An opaque browser session isolates uploads, tasks and audit history; it is not enterprise user authentication or case RBAC. No forensic acquisition, chain-of-custody guarantee or compliance certification is claimed. Hashes cover displayed UTF-8 content, not acquired devices or original binary files. Upload dates are ingestion times. The graph describes only the bundled sample case, not arbitrary uploaded entities. No vector database, automatic identity resolution, PDF extraction or forensic parser is included.

Confirmation is bound to a backend-owned pending action with a five-minute expiry. Tasks and audit events commit in one database batch; duplicate confirmations return the existing task. The model cannot delete evidence or execute arbitrary tools.

## Hosted prototype

https://sherlock-desk-evidenceiq-demo.nicebow16384.chatgpt.site

Gemini key connection is optional. Sample mode does not use AI.

The development version supports Cloudflare Worker + D1 hosting. The repository root runs the identical request handler locally with Node + SQLite.

## Submission deliverables

- [90-second narrated demo](https://sherlock-desk-evidenceiq-demo.nicebow16384.chatgpt.site/demo)
- [Final prototype PDF](Sherlock_Desk_Final_Prototype.pdf)
- [Prototype brief and build journey](Sherlock_Desk_Submission.md)
- [Structured development source](Sherlock_Desk_Source.zip)

The video uses actual hosted prototype captures and English narration. It demonstrates sample mode and does not represent Gemini native audio as live-tested.
