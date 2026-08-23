# Interview Prep — AI Solutions Architect / Intelligent Automation (₹25–30 LPA)

Built around your actual resume. Every question here is one you can be asked *because
of something you wrote*. Prepare these and you are prepared.

**How to use this:** work through Part 1 first. Those eleven questions come directly
from claims on your resume, and at least four of them will be asked. Everything after
that is breadth.

---

# PART 1 — Questions Straight From Your Resume

These are non-negotiable. If you fumble these, the rest doesn't matter.

## Q1. "Walk me through the RPA vs API decision on P2P."
**This is your headline story. Expect it in every interview.**

Structure your answer:
- **Context** — P2P invoices needed to reach NetSuite. Two viable patterns: UI automation (RPA) or API integration.
- **Evidence** — An earlier bot drove the NetSuite UI. DOM selectors changed, it broke repeatedly. Real failure, e.g. `Element with selector div[Id='nl20'] not found`.
- **Decision** — Built a custom OAuth 2.0 connector against the NetSuite API instead.
- **Trade-off (say this explicitly)** — Slower to build, needs SuiteCloud enablement and OAuth setup. In exchange: versioned, stable, no browser dependency.
- **Result** — 316 invoices/month, 31.5 hours saved, running unattended.

**Follow-ups you must handle:**
- *"When would you still pick RPA?"* → When there's no API, when the vendor won't grant integration access, for a short-lived process, or when time-to-value beats durability. RPA is not inferior — it's a different tool.
- *"What if the API had rate limits?"* → Batch, backoff, queue. Ask about limits during design, not after.
- *"How long did the API route take vs the RPA estimate?"* → Have an honest answer ready.

## Q2. "Explain the OAuth 2.0 flow you configured."
You claimed **OAuth 2.0 Code Grant** on NetSuite. Know it cold:

- **Authorization Code Grant** — client redirects user to auth server → user consents → auth server returns a *code* → client exchanges code + client secret for an *access token* (short-lived) and *refresh token* (long-lived).
- **Why Code Grant and not Client Credentials?** Code Grant involves a user consent step; Client Credentials is pure machine-to-machine. NetSuite's integration record supports both — be ready to say which and why.
- **The redirect URI handshake** — Power Automate only generates its redirect URL *after* OAuth 2.0 is selected as the security type, and NetSuite must have that exact URL registered before issuing Client ID/Secret. Two-way dependency. You solved this.
- **Token refresh** — what happens when the access token expires mid-run? How is the refresh token stored?

**Likely follow-up:** *"Where are the client secret and refresh token stored?"* Have a real answer. If it's a Power Platform connection object, say so.

## Q3. "Why a least-privilege service role instead of an employee login?"
- Employee logins carry that person's full permissions, break when they leave, and make audit trails meaningless (every action looks like *them*).
- Your service role: **view-only** on POs and vendors, **create-only** on vendor bills and files. Nothing more.
- **Principle of least privilege** — if the integration is compromised, blast radius is bounded.
- Also: separation of duties, and a clean audit trail showing *the integration* did it.

## Q4. "Explain the skip-and-recover error handling."
**This is your best pure-engineering answer. Rehearse it.**

- A naive UI bot aborts the whole batch when one record fails. One bad row = zero work done.
- Yours catches the failure at the record level, logs it, **skips**, and continues. The skipped record is picked up on the next run.
- **Why it matters:** unattended runs stay stable against UI drift. Partial progress beats total failure.

**Follow-ups:**
- *"What if the same record fails forever?"* → Retry counter, then dead-letter/exception queue for human review. (Say this even if you did it simply — it's the right answer and shows you know the pattern.)
- *"How do you know it failed?"* → Validation file + consolidated output + pass/fail summary emailed each run.
- *"Idempotency?"* → If a record is reprocessed, does it double-post? Critical for finance. Know your answer.

## Q5. "How does the AI Builder document extraction work?"
- **Custom-trained document processing model** across 16 approved vendors.
- Trained per-vendor because invoice *layouts* differ — field positions, table structures.
- Extracts PO number, invoice number, date, vendor, currency, amount, bank details.
- **Confidence scores** — what happens on low confidence? (Ideally: route to human review rather than post bad data.)
- **9 validation checks run after extraction, before anything posts.**

**Follow-up:** *"What if a new vendor appears?"* → Model retraining, or fallback to manual until trained. Be honest about the limit.

## Q6. "Walk me through the Microsoft Forms PO correction loop."
- Invoice arrives with missing/wrong PO → fails validation.
- Parked in an "Awaiting PO" folder/tracker rather than rejected outright.
- AP notified with a Forms link.
- On submission, a **resume flow reuses the main flow's lookups** and reprocesses.
- **The design point:** the exception path is self-service. No IT ticket. That's what makes it production-grade rather than a demo.

## Q7. "Explain X.509 certificate authentication for the Workday connector."
- Replaced basic auth (username/password) with **certificate-based** auth.
- Generated a **PKCS12 keystore** (private key + certificate) via Java `keytool`.
- Registered the exported **public certificate** against a Workday **Integration System User (ISU)**.
- Configured `Workday_Config` in Anypoint Studio: host, tenant, keystore path/type/alias, signature/digest/canonicalization.
- **Secured the keystore password via MuleSoft Secure Properties**, not plaintext XML.

**Know these failure modes** (you documented them):
- Timestamp/timezone mismatch → WS-Security rejects
- PKIX / certificate trust errors
- Keystore path issues

**Follow-up:** *"Why is X.509 better than basic auth?"* → No shared secret transmitted, cryptographically verifiable, revocable per-integration, meets enterprise security standards.

## Q8. "Tell me about the Teams-instead-of-mobile-app decision."
**Your second-best story. Shows you push back on requirements.**

- Client asked for a custom vendor-facing mobile app.
- You reframed: this is a **lookup-and-routing workflow**, not an app. Users already lived in Teams all day.
- Prototyped a SAP-to-Teams bot to prove it → approved → built and deployed.
- **Value:** no separate app to build, distribute, maintain, or get installed on vendor phones.

**Be precise about your role** (this matters — don't overclaim): you proposed it technically and built the prototype; the BA carried the client conversation. Saying that plainly makes you *more* credible.

## Q9. "How does your multi-tenant SaaS isolate tenant data?"
- Row-level scoping — every query filtered by `client_id`; a client can only see their own reports.
- JWT auth carrying role + client identity.
- **Know the alternatives and why you chose yours:** separate DB per tenant (strongest isolation, expensive), separate schema, or shared schema with row-level scoping (cheapest, needs discipline).
- **Follow-up:** *"What stops a bug leaking cross-tenant data?"* → Enforce scoping at the data-access layer, not in each endpoint. Honest answer if it's per-endpoint.

## Q10. "Explain your Ads Analytics pipeline architecture."
- **Daily snapshot pattern** — fetch exactly one day (yesterday), one row per entity per day.
- **Idempotent** — `UPSERT ON CONFLICT (date, entity_id)`. Re-running the same day updates, never duplicates. *Say the word "idempotent."*
- 3-level hierarchy (Campaign → Ad Set → Ad) merged from Google + Meta into one platform-agnostic model.
- **Two-phase write:** save raw metrics first, then write AI feedback back via UPDATE. If Claude fails, metrics still persist.
- Multi-day views assembled by querying date ranges.

**That two-phase design is a strong answer** — it shows you thought about partial failure.

## Q11. "You say you use Claude Code. How do you make sure the code is correct?"
**Prepare for this. It's increasingly common and it's a trap if you're glib.**

- Frame AI as a tool you direct, not a replacement for judgment.
- You review every change; the architecture, security model and error handling are yours.
- Evidence: least-privilege roles, X.509 auth, skip-and-recover — none of that comes from a prompt.
- **Never say "vibe coding."** It means shipping code you haven't reviewed. It will end the conversation badly at this level.

---

# PART 2 — AI Integration Topics (deep prep)

Your resume claims agentic AI, RAG, LLM integration. Expect real questions.

## 2.1 LLM Fundamentals You Must Know
| Concept | What to be able to explain |
|---|---|
| **Tokens** | Text → tokens; pricing and context limits are per-token; ~4 chars ≈ 1 token in English |
| **Context window** | Max tokens in + out per request. What happens when you exceed it |
| **Temperature** | 0 = deterministic, higher = more varied. Use low for extraction/classification |
| **System vs user prompt** | System sets role/rules; user carries the task |
| **Structured output** | Forcing valid JSON — schema, tool-use, or JSON mode. **You do this in Ads Analytics** |
| **Streaming** | Token-by-token response for UX |
| **Hallucination** | Model asserting false things confidently. Mitigation: grounding, RAG, citations, validation |
| **Prompt caching** | Reusing a cached prefix to cut cost/latency on repeated large contexts |

## 2.2 RAG — Retrieval Augmented Generation
You claim RAG. Know the full pipeline:

1. **Ingest** → documents chunked (size + overlap trade-off)
2. **Embed** → chunks → vectors via an embedding model
3. **Store** → vector DB (pgvector, Pinecone, Chroma, Weaviate, Qdrant)
4. **Retrieve** → embed the query, similarity search (cosine), top-K chunks
5. **Augment** → inject retrieved chunks into the prompt
6. **Generate** → LLM answers grounded in those chunks

**Questions you'll get:**
- *"Why RAG instead of fine-tuning?"* → RAG for changing/factual knowledge, cheap to update, citable. Fine-tuning for behaviour/format/tone, not for facts.
- *"Chunk size trade-off?"* → Too small loses context; too large dilutes relevance and wastes tokens. Overlap preserves meaning across boundaries.
- *"How do you evaluate retrieval quality?"* → Precision/recall on a labelled set, or human review. Know that "it looked fine" is not an answer.
- *"What if retrieval returns nothing relevant?"* → Threshold on similarity score, fall back to "I don't know" rather than let the model invent.

⚠️ **Gap to close:** your resume claims RAG but names **no vector database**. Add whichever you actually used (pgvector/Supabase vectors, Pinecone, Chroma). If you haven't used one, don't claim RAG — say "LLM integration with document context."

## 2.3 Agentic AI
You claim agentic workflows (n8n).

- **Agent = LLM + tools + a loop.** Model decides which tool to call, sees the result, decides again, until done.
- **Tool/function calling** — you describe tools in a schema; the model returns a structured call; your code executes it and returns the result.
- **ReAct pattern** — Reason → Act → Observe → repeat.
- **Multi-agent** — specialised agents (planner, researcher, writer) coordinating.
- **Guardrails** — max iterations, cost ceilings, human-in-the-loop for destructive actions.

**Questions:**
- *"How do you stop an agent looping forever?"* → Hard iteration cap, cost budget, timeout.
- *"How do you handle a tool call that fails?"* → Return the error to the model so it can retry differently, or fail out after N attempts.
- *"When is an agent the wrong choice?"* → **Important.** When the workflow is deterministic. A fixed pipeline is cheaper, faster and more reliable than an agent deciding each step. Your n8n blog workflow is mostly deterministic — say so honestly.

## 2.4 Model Selection & Cost
- Bigger model ≠ always right. Match model to task: cheap/fast for classification and extraction, frontier for reasoning.
- **Cost levers:** prompt caching, shorter system prompts, smaller models for simple steps, batching.
- You track token usage and USD cost in Ads Analytics — mention it.

## 2.5 Production Concerns (senior-level differentiator)
- **Latency** — LLM calls are slow. Async, queue, stream.
- **Rate limits & retries** — exponential backoff.
- **Failure isolation** — your two-phase write in Ads Analytics is exactly this. Lead with it.
- **Evaluation** — how do you know a prompt change didn't make things worse? Golden test set.
- **PII / data governance** — what data goes to a third-party LLM? Big deal in finance. Have a view.
- **Versioning** — prompts are code. They belong in git.

---

# PART 3 — RPA & Automation Depth

## 3.1 Power Platform
- **Cloud flows vs Desktop flows** — cloud = connectors/API/event-driven; desktop = UI automation on a machine
- **Attended vs unattended** — attended needs a user session; unattended runs on its own. Yours is attended-to-unattended (email-triggered)
- **Custom connectors** — OpenAPI definition, auth config, actions/operations
- **Gateways** — on-prem data gateway bridges cloud flows to local resources
- **Error handling** — scopes, run-after conditions, try/catch equivalents
- **Environments** — dev/test/prod, solutions, ALM

## 3.2 RPA Design Principles
- **Selector fragility** — why UI automation breaks (your P2P story)
- **Idempotency** — safe to re-run
- **Exception types** — business exceptions (bad data, expected) vs system exceptions (app crash, unexpected). Handle differently
- **Queue-based architecture** — work items in a queue, retries, dead-letter
- **Reconciliation** — how do you prove the bot did the right thing?

## 3.3 Process Assessment
Expect: *"How do you decide if a process should be automated?"*
- Volume × frequency × time per instance = potential saving
- Rule-based and stable? Or judgement-heavy and changing?
- Structured input, or messy?
- **Fix the process before automating it.** Automating a bad process just makes it fail faster. Say this.
- Build vs buy vs API vs RPA

---

# PART 4 — Architecture & System Design

## 4.1 Integration Patterns
| Pattern | Use when |
|---|---|
| **API/REST** | Real-time, system exposes an API. Your NetSuite choice |
| **Webhooks** | Event-driven, push not poll |
| **File/batch (SFTP)** | Bulk, legacy, scheduled |
| **Message queue** | Decoupling, buffering, retry |
| **iPaaS/middleware** (MuleSoft) | Many-to-many, governance, reuse |
| **RPA** | No API available |
| **Database direct** | Last resort; brittle, bypasses business logic |

## 4.2 Likely Design Exercises
Practice these out loud:
1. **"Design an invoice processing system for 10,000 invoices/month."** — Yours is 316. Scale it: queues, parallel workers, DB instead of Excel, monitoring, SLA.
2. **"Integrate a new ERP with 3 downstream systems."** — Point-to-point vs hub-and-spoke; canonical data model; MuleSoft's fit.
3. **"Build a document-understanding pipeline."** — Ingest → OCR/extract → validate → route exceptions → post → audit.
4. **"Add an AI assistant over company data."** — RAG, access control per user, hallucination guards, evaluation.

## 4.3 Non-Functional Requirements
Interviewers check whether you think past the happy path:
- Availability / SLA · Scalability · Security (authn, authz, secrets, encryption) · Auditability · Observability · Cost · Maintainability · Disaster recovery

**Auditability and security are your strengths** — least-privilege, X.509, audit trail. Bring them up unprompted.

---

# PART 5 — Behavioural (STAR)

Prepare these. Use **Situation → Task → Action → Result**, 90 seconds each.

| Question | Your story |
|---|---|
| Biggest technical achievement | P2P automation — full arc, with numbers |
| A hard technical decision | RPA vs API (Q1) |
| Disagreed with a stakeholder | Teams instead of mobile app (Q8) |
| Something that failed | The UI bot breaking on DOM changes — **and what you learned** |
| Learned something fast | X.509/PKCS12/WS-Security from scratch |
| Handled a production issue | GL bot UI failure → skip-and-recover redesign |
| Worked with non-technical people | Finance users, SOPs, training material |
| Delivered under pressure | GL backlog blocking the SAP migration |

**On failure questions:** never say "I don't really fail" or pick a fake weakness. The UI bot breaking is a genuine, safe answer — you diagnosed it, changed pattern, and the new one is stable.

---

# PART 6 — Your Weak Spots (be honest, prepare answers)

Gaps I can see in your profile. Interviewers will find them too.

| Gap | Honest framing |
|---|---|
| **Cloud depth** | You have EC2 + Ubuntu. If asked about Azure/AWS architecture: *"I've deployed and managed EC2 instances and self-hosted VPS infrastructure. I haven't designed a large cloud-native architecture — that's the area I'd most want to grow into."* Do not bluff. |
| **Team leadership** | No formal reports. *"I haven't line-managed, but I've owned delivery end to end, authored the SOPs and training material so others could run and extend my work, and supported the MuleSoft team on their workstream."* |
| **UiPath / Automation Anywhere** | You're Power Platform. *"I've worked in Power Automate. The RPA concepts transfer — selectors, queues, exception handling, attended vs unattended — I'd need ramp-up on the specific tooling."* |
| **Scale** | 316 invoices/month is modest. If challenged: *"That's the volume of this process. The architecture — API-based, idempotent, queue-friendly — is what scales, and I'd change X and Y to handle 10x."* Have X and Y ready. |
| **No formal architecture cert** | TOGAF etc. Not fatal; your delivery record matters more. |

**The meta-rule: never bluff.** At ₹25–30L the interviewer is likely more experienced than you in *something*. "I haven't done that, here's the closest thing I have, and here's how I'd approach it" is a strong answer. A confident wrong answer ends the process.

---

# PART 7 — Questions To Ask Them

Asking nothing signals no interest. Have 4–5 ready.

**Technical**
- What does the automation landscape look like today — Power Platform, UiPath, custom?
- How mature is the CoE? Is there governance around citizen development?
- Where does AI sit on the roadmap versus traditional automation?
- How are automation opportunities identified — process mining, or business requests?

**Role**
- Is this hands-on build, or design-and-delegate?
- Who would I work with — a delivery team, or solo?
- What does success look like at 6 months?

**Honest signal**
- What's the biggest technical problem the team is stuck on right now?
- Why is this role open?

---

# PART 8 — Salary Negotiation (₹25–30L)

- **Never state a number first.** *"I'd like to understand the role better — what range is budgeted for this position?"*
- If pushed: give a **range starting at your target**, e.g. ₹28–32L, so the midpoint lands where you want.
- **Total comp, not base** — base + variable + ESOP + benefits. A ₹24L base with 20% variable beats ₹26L flat.
- **Your leverage:** measurable delivery (316/31.5 hours), a rare combination (RPA + AI + full-stack + ERP), and independent shipping ability.
- **Do not disclose current CTC** if you can avoid it — it anchors you down. In India you'll often be asked; deflecting to "my expectation is X, based on the market for this skill set" is acceptable.
- **Get competing offers.** Single-offer negotiation is weak negotiation.
- **Get it in writing** before resigning.

---

# PART 9 — Two-Week Prep Plan

**Week 1 — depth on your own work**
- Day 1–2: Rehearse Q1–Q11 out loud. Record yourself. They must be fluent, not memorised.
- Day 3: **Draw the P2P architecture diagram from memory.** SharePoint → AI Builder (16 vendors) → 9 checks → OAuth connector → NetSuite, with the Forms loop branching off. You can do this on paper. It is the single highest-value prep item and you've been putting it off.
- Day 4: OAuth 2.0 flows + X.509/PKCS12. Be able to draw the token exchange.
- Day 5: RAG pipeline end to end. Close the vector-DB gap.
- Day 6–7: STAR stories written out, 90 seconds each.

**Week 2 — breadth and practice**
- Day 8: Integration patterns + when each applies
- Day 9: Practice the 4 design exercises out loud, on a whiteboard
- Day 10: Power Platform depth (environments, ALM, gateways)
- Day 11: Agentic AI + production LLM concerns
- Day 12: Prepare your questions for them; research each company
- Day 13: Mock interview — a friend, or record and self-review
- Day 14: Rest. Re-read your own resume so nothing on it surprises you.

---

# PART 10 — Interview-Day Checklist

- [ ] Re-read your resume — **you will be asked about anything on it**
- [ ] `Rohit_Verma_Resume.pdf` ready to send
- [ ] Portfolio open: `rohitvermatech.github.io/me/`
- [ ] P2P diagram ready to screen-share or draw
- [ ] 4–5 questions for them
- [ ] Salary range decided in advance — do not improvise it
- [ ] Quiet room, good light, camera at eye level, test audio
- [ ] Water. Notepad. Resume printed.

---

## The one thing that matters most

Your two decision stories — **RPA vs API** and **Teams vs mobile app** — are what separate you from candidates with similar tool lists. Most people describe *what they built*. You can explain *why you chose it and what you traded away*.

Lead with those. They are the reason you get ₹25–30L instead of ₹18L.
