# Per-Job Summaries - Naukri & LinkedIn

Built strictly from the resume. No claims added.

**Two rules before you paste:**
1. Use **7+ years** everywhere. Your old Naukri summary said 6+; that contradicts your resume.
2. Do not use the phrase **"vibe coding"** on a professional profile. Say **"AI-assisted development"** or **"AI-augmented development workflows"** - same fact, and it won't read as unserious to an enterprise hiring manager.

---

# 1. YouGov - Finance Transformation Analyst
**May 2025 – Present | Mumbai, India**

## Naukri version
*(dense, keyword-led - Naukri search matches literally)*

```
Finance Transformation Analyst delivering enterprise automation across finance
operations, spanning RPA, ERP and API integration.

Key Projects & Responsibilities:

• P2P Supplier Invoice Automation - Architected an end-to-end Procure-to-Pay
  automation processing 316 invoices per month and saving 31.5 hours monthly
  (0.16 FTE), applying 9 validation checks to every invoice before posting to
  the ERP.

• Integration Architecture Decision - Evaluated RPA against API integration and
  deliberately selected a custom OAuth 2.0 API connector over UI automation,
  trading browser fragility for a stable, versioned integration after DOM-selector
  failures had destabilized an earlier bot.

• NetSuite Custom Connector - Engineered the connector from scratch: enabled
  SuiteCloud REST Web Services, configured an OAuth 2.0 Code Grant integration,
  provisioned a least-privilege service role instead of an employee login, and
  defined 8 API operations.

• AI Document Processing - Integrated Microsoft AI Builder with a custom-trained
  model across 16 approved vendors to extract PO number, invoice data, currency
  and bank details from PDFs, with a Microsoft Forms correction loop that
  auto-resumes processing on PO correction.

• GL Matching Automation (RPA) - Replaced manual subsidiary-by-subsidiary General
  Ledger reconciliation in NetSuite, clearing a backlog that was a hard
  prerequisite for the company's SAP ERP migration. Delivered as a self-service
  attended-to-unattended workflow: finance users email their file, the bot
  validates it, runs the match in NetSuite and emails back the output.

• RPA + Excel Automation - Combined Excel VBA automation with Power Automate
  Desktop UI automation to drive NetSuite end to end, handling partial matches,
  reversal journals, intercompany eliminations and currency revaluations.

• Resilient Error Handling - Engineered exception handling so a UI failure skips
  the affected record and recovers it on the next run instead of aborting the
  batch, keeping unattended runs stable against UI drift. Standardized the input
  format with a macro-driven validation layer confirming each set nets to zero
  pre-run.

• MuleSoft / Workday Integration - Implemented X.509 certificate authentication
  for the Workday Connector in Anypoint Studio, replacing basic auth with a
  PKCS12 keystore and credentials secured via Secure Properties. Delivered tested
  cost centre inactivate/reactivate against the Workday SOAP API, mapping a
  66-node hierarchy with a Python layer converting SOAP/XML to JSON. Supported a
  Salesforce–NetSuite POC.

• Documentation - Authored governing SOPs, end-user training material, an X.509
  setup guide and API behaviour notes.

Tech: Power Automate, Power Automate Desktop, AI Builder, OAuth 2.0, NetSuite API,
SuiteCloud REST, MuleSoft, Anypoint Studio, Workday SOAP API, Salesforce, X.509,
PKCS12, Python, Excel VBA, Microsoft Forms, SharePoint, Teams
```

## LinkedIn version
*(shorter - LinkedIn truncates after ~2 lines, so the first line must carry weight)*

```
Automating finance operations end to end - solution design through build,
deployment and support.

• Architected a Procure-to-Pay invoice automation now processing 316 invoices/month
  and saving 31.5 hours monthly, with 9 validation checks on every invoice before
  anything posts to the ERP.

• Chose a custom OAuth 2.0 NetSuite API connector over UI-based RPA after
  DOM-selector failures kept breaking an earlier bot - trading browser fragility
  for a stable, versioned integration. Built it from scratch: SuiteCloud REST,
  OAuth 2.0 Code Grant, a least-privilege service role, 8 API operations.

• Integrated AI Builder across 16 approved vendors to extract PO and invoice data
  from PDFs, with a Microsoft Forms loop that auto-resumes processing once a
  corrected PO is supplied.

• Automated General Ledger matching in NetSuite with Power Automate Desktop and
  Excel VBA, clearing a backlog that was a prerequisite for the company's SAP ERP
  migration. Built it as self-service: users email a file, the bot validates,
  matches and emails back the result. A UI failure skips that record and recovers
  it next run rather than killing the batch.

• Implemented X.509 certificate authentication for the MuleSoft Workday Connector,
  and delivered tested cost centre inactivate/reactivate against the Workday SOAP
  API across a 66-node hierarchy.
```

---

# 2. CLA Global Indus Value Consulting - Associate Consultant
**(formerly Mazars India LLP) | June 2022 – May 2025 | Mumbai, India**

## Naukri version

```
Associate Consultant delivering enterprise chatbot and SAP integration solutions
for large clients.

• Vendor Grievance Bot, Hindustan Zinc (Vedanta Group) - Built a bot integrated
  with SAP MM for live purchase order, invoice and payment status, routing vendor
  queries to the responsible process owner and tracking escalations against
  defined service metrics.

• SAP-to-Teams Solution - Proposed Microsoft Teams as an alternative to the custom
  mobile app the same client had requested, since users already worked in Teams
  daily. Prototyped the SAP-to-Teams bot, then built and deployed the approved
  solution.

• Delivered a companion Android application and multiple chatbot web interfaces
  connected to SAP, totalling 5+ chatbot interfaces across enterprise clients.

• Enterprise Chatbot Programme, ICICI Prudential - Joined an in-flight IBM Watson
  and Python build mid-delivery, running it alongside concurrent client
  engagements.

• Developed SAP API connectivity proof of concepts to validate technical
  feasibility ahead of rollout, and handled deployment for each chatbot delivered.

Tech: SAP, SAP MM, SAP APIs, Microsoft Teams, IBM Watson, Python, JSON, Android,
chatbot development, API integration
```

## LinkedIn version

```
Built enterprise chatbot and SAP integration solutions for large clients.

• Built a vendor grievance bot for Hindustan Zinc (Vedanta Group) on SAP MM,
  serving live PO, invoice and payment status, routing queries to the right process
  owner and tracking escalations against service metrics.

• The client wanted a custom vendor-facing mobile app. I proposed Microsoft Teams
  instead - their vendors and process owners were already in Teams all day, so this
  was an integration problem, not an app build. Prototyped it, and once approved,
  built and deployed the full solution.

• Delivered a companion Android app and multiple SAP-connected chatbot web
  interfaces - 5+ chatbot interfaces across enterprise clients.

• Joined an in-flight IBM Watson and Python chatbot programme for ICICI Prudential
  mid-delivery, running it alongside other client work.
```

---

# 3. Freelance Software Engineer
**Independent | September 2021 – May 2022 | Remote**

## Naukri version

```
Independent engineer delivering chatbot and automation solutions for multiple
clients.

• Multi-Vendor Sales Chatbots - Extended a multi-platform chatbot framework into
  live deployments for multiple vendors across WhatsApp, Facebook Messenger and
  Telegram, adding the WATI API for WhatsApp Business messaging over Google
  Dialogflow intent detection, with PyTorch and NLTK handling the custom NLP layer
  on a Node.js server.

• LinkedIn Outreach Automation - Automated top-of-funnel business development for
  a digital marketing agency with a Power Automate Desktop bot sending personalized
  LinkedIn connection requests to CTO and CFO prospects.

Tech: Node.js, Google Dialogflow, WATI API, WhatsApp Business API, Telegram Bot
API, Facebook Messenger API, PyTorch, NLTK, Power Automate Desktop
```

## LinkedIn version

```
Delivered chatbot and automation projects for multiple clients.

• Extended a multi-platform chatbot framework into live vendor deployments across
  WhatsApp, Messenger and Telegram - WATI API for WhatsApp Business over Google
  Dialogflow intent detection, with PyTorch and NLTK on the NLP layer.

• Built a Power Automate Desktop bot for a digital marketing agency that automated
  their top-of-funnel outreach, sending personalized LinkedIn connection requests
  to CTO and CFO prospects.
```

---

# 4. ChimpzLab - Full Stack Engineer
**July 2019 – August 2021 | Mumbai, India**

## Naukri version

```
Full Stack Engineer building web applications, APIs and conversational systems.

• Designed a reusable multi-platform chatbot framework in Node.js serving WhatsApp,
  Facebook Messenger and Telegram from a single codebase, using Google Dialogflow
  for intent detection, with real-time lead capture that emailed the sales team
  when a user shared contact details.

• Shipped a live Twitter Wall monitoring application for NASSCOM using Node.js and
  the Twitter API.

• Built and shipped a public COVID-19 tracking API serving real-time regional case
  data.

Tech: Node.js, Python, Google Dialogflow, Twitter API, WhatsApp API, Telegram API,
Facebook Messenger API, REST APIs
```

## LinkedIn version

```
Built web applications, APIs and conversational systems.

• Designed a reusable Node.js chatbot framework serving WhatsApp, Messenger and
  Telegram from one codebase, with Google Dialogflow intent detection and real-time
  lead capture straight to sales.

• Shipped a live Twitter Wall monitoring app for NASSCOM (Node.js, Twitter API) and
  a public COVID-19 tracking API serving real-time regional case data.
```

---

# 5. ChimpzLab & Index Solutions - Internships
**Backend Developer (Intern) / Chatbot Developer (Intern) | November 2017 – June 2019 | Mumbai, India**

## Naukri version

```
Started career building conversational and automation systems.

• Developed Python and PHP Facebook Messenger chatbots using Wit.ai for natural
  language processing.

• Built MySQL-backed email automation systems, before moving into a full-time
  engineering role.

Tech: Python, PHP, Wit.ai, MySQL, Facebook Messenger API
```

## LinkedIn version

```
Built Python and PHP Facebook Messenger chatbots using Wit.ai for NLP, plus
MySQL-backed email automation systems - before converting to a full-time
engineering role.
```

---

# Notes on your existing Naukri text

Things worth changing from the version you had live:

| Issue | Fix |
|---|---|
| "6+ years" | **7+ years** - matches your resume and dates |
| "vibe coding" | **"AI-assisted development"** - same fact, professional register |
| "Proven track record" | Cut - empty filler |
| "Hyper-adaptable engineer" | Cut - self-praise, unverifiable |
| "in record time" | Cut - unmeasurable |
| "Versatile Process Automation Specialist" | Use your actual title: **Finance Transformation Analyst**, positioned as AI Solutions Architect |

Everything factual in your old version - NetSuite connectors, JSON payloads, token auth, PAD bots, n8n, Python/Node.js, error handling, SIT/UAT, gateways - is genuinely yours and worth keeping. Only the packaging needed fixing.
