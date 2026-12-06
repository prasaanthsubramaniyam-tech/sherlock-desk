# Sherlock Desk — Hackathon submission

## 1. Prototype brief

Sherlock Desk, powered by EvidenceIQ AI, is an investigation workspace for corporate investigation, fraud and compliance teams. It addresses the time investigators spend switching between disconnected records and manually coordinating follow-up work.

The working prototype lets reviewers explore a synthetic supplier-payment case, ask questions, open cited evidence, inspect a relationship graph and event timeline, and create a review task after explicit confirmation. The task persists in the backend with its supporting evidence and audit record. Users can also upload supported text records and export an investigation report draft.

Reviewers can try the complete sample workflow without an API key. This sample mode uses keyword retrieval and rule-based summaries and is clearly labeled. A “Connect Gemini” option accepts the reviewer’s own key for Gemini-generated answers and native Gemini Live audio. Keys remain in page memory and are not saved to the database or browser storage. Gemini integration paths are implemented but were not live-tested without a valid key.

The prototype emphasizes source verification and human control. An invoice/payment discrepancy is an observation requiring review, not a conclusion of misconduct.

## 2. Working prototype link

https://sherlock-desk-evidenceiq-demo.nicebow16384.chatgpt.site

Reviewer path: choose **Compare invoice and payment**, open **EVD-002** and **EVD-003**, explore **Relationships** and **Timeline**, then **Create review task**, review the exact payload and confirm. Inspect **Review tasks** and **Audit history**. Reload to verify persistence. No key is required for this path.

## 3. Public GitHub repository

https://github.com/prasaanthsubramaniyam-tech/sherlock-desk

Requires Node.js 22.13 or newer. Clone the repository, run `npm run dev`, and open `http://127.0.0.1:5173`. Run `npm test` for the eight workflow integration checks. No npm dependency installation is needed for sample mode.

## 4. Demo video

https://sherlock-desk-evidenceiq-demo.nicebow16384.chatgpt.site/demo

90-second narrated walkthrough of the actual hosted sample workflow. Native Gemini audio is not represented as live-tested.

## 5. Build journey

We started with a broad voice-first investigation concept covering multiple evidence formats, retrieval, entity correlation and case actions. During implementation, we narrowed the prototype to one complete supplier-payment case so reviewers could follow the full path from evidence to a persisted review task.

We also separated the experience into clearly labeled sample and Gemini modes. This made the prototype usable without a shared API key, while allowing users to connect their own Gemini account. To deliver the working slice, we used a lightweight JavaScript frontend and Worker backend with D1 storage, plus Node.js and SQLite for local development. The earlier PostgreSQL/vector-search architecture remains future work.

Testing revealed that an unrelated expense record matched invoice keywords because it contained a “no reference to” sentence naming the same entities. We changed the ranking to ignore that explicit negative-reference clause without changing the stored source text. This taught us that matching words alone is not enough to establish a relationship.

Eight integration tests now cover the core workflow, including required confirmation, duplicate retries, cancellation, expiry, source-ID validation, session isolation and uploads. Browser checks also verified that the hosted task and its audit record persist. Native Gemini audio and AI language quality still need validation with a real key.

## 6. Prototype deck

Upload **Sherlock_Desk_Final_Prototype.pdf**. The final 12-slide deck preserves the original Gemini banners and describes implemented functionality and remaining work separately.

## Submission notes

- Synthetic evidence only; no real investigation records are included.
- The graph is curated for the bundled case. Uploaded records are searchable but do not automatically expand the graph.
- Supported uploads are TXT, CSV, EML and JSON, under 150 KB each, up to 20 per session.
- Session isolation is a demonstration boundary, not enterprise identity or case RBAC.
- Gemini access, native audio, interruptions and code-switching require testing with a valid key. No measured AI accuracy or latency benchmark is claimed.
