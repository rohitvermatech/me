# Rohit Verma

**AI Integration & Automation Engineer | Connecting ERPs, CRMs & Internal Systems to LLMs**

rohitverma.tech@gmail.com | +91 79773 40412 | Thane, Maharashtra, India  
linkedin.com/in/rohitvermatech | github.com/rohitvermatech

---

> **Note:** Generated from `resume-ats.html`. Edit that file, then regenerate.
> For job portals use `resume-ats.html` (print to PDF) or `resume.txt`; Markdown asterisks confuse ATS parsers.


## Professional Summary

AI integration and automation engineer with **6+ years** of full-time experience across enterprise automation, system integrations and full-stack development, comfortable owning a system from the first requirement to production support. Recently architected a **NetSuite** P2P invoice automation processing **316 invoices per month** and saving **about 31 hours monthly**, selecting a custom **OAuth 2.0 API integration** over UI-based RPA as a deliberate architectural decision. Combines enterprise systems integration (**NetSuite, SAP, Workday, MuleSoft, Salesforce**) with hands-on **AI and LLM integration** and **full stack engineering**, having independently built and shipped production **AI-powered SaaS platforms**.


## Technical Skills

- **AI & Agentic Automation:** n8n, Agentic AI Workflows, LLM Integration, Anthropic Claude API, OpenAI API, Google Gemini, Retrieval Augmented Generation (RAG), Prompt Engineering, Structured Outputs, Validation & Fallbacks, LangChain, AI Chatbot Development, NLP, IBM Watson, Google Dialogflow, Wit.ai, PyTorch, NLTK, WhatsApp Business API, WATI, Telegram Bot API, Messenger API
- **RPA & Enterprise Integration:** Power Automate, Power Automate Desktop, Power Platform, AI Builder, Custom Connector Development, OAuth 2.0, NetSuite API, SuiteCloud REST, SAP MM, SAP Integration, MuleSoft, Anypoint Studio, Workday SOAP API, Salesforce, SharePoint, Microsoft Forms, REST APIs, Webhooks, Excel VBA and Macros
- **Solution Design & Architecture:** Solution Design, Technical Architecture, Requirement and Process Analysis, Integration Architecture, API Design, Proof of Concept Development, Exception Handling Design, X.509 Certificate Auth, PKCS12 Keystores, WS-Security, Least-Privilege Access Design, SOP and Technical Documentation, Test Case Design
- **Full Stack Engineering:** Python, TypeScript, JavaScript, Node.js, PHP, FastAPI, React, Next.js, SQLAlchemy, PostgreSQL, MySQL, SQLite, Supabase, REST API Development, Tailwind CSS, Vite, Chart.js, JWT, ReportLab, openpyxl
- **DevOps & Platforms:** AWS EC2, Docker, CI/CD, GitHub Actions, Vercel, Git, Linux, Ubuntu, Nginx, PM2, systemd, Hostinger KVM VPS, Google Cloud Console, Claude Code, Microsoft Teams, Microsoft 365, Google Ads API, Meta Marketing API

## Professional Experience


### Finance Transformation Analyst
*YouGov | May 2025 to Present | India (Hybrid)*

- **P2P Supplier Invoice Automation.** Architected an end-to-end Procure-to-Pay automation processing **316 invoices/month** and saving **about 31 hours monthly**, applying 9 validation checks per invoice pre-posting, including a bank-detail check that blocks mismatches.
- Evaluated RPA against API integration and deliberately chose a **custom OAuth 2.0 API connector** over UI automation, trading browser fragility for a stable, versioned integration after DOM-selector failures had destabilized an earlier bot.
- Engineered the **NetSuite** connector from scratch: enabled **SuiteCloud REST**, configured an **OAuth 2.0** Code Grant integration, provisioned a **least-privilege service role** instead of an employee login, and defined 8 API operations.
- Integrated **AI Builder** with a custom-trained model across **16 vendors** to extract PO, invoice, currency and bank data from PDFs, with a **Microsoft Forms** loop auto-resuming on PO correction.
- **GL Matching Automation (RPA).** Replaced manual subsidiary-by-subsidiary General Ledger reconciliation in **NetSuite**, clearing a backlog that was a hard prerequisite for the company's **SAP ERP migration**.
- Delivered it as a self-service **attended-to-unattended** workflow: finance users email their file, the bot validates it, runs the match in NetSuite and emails back the output, with no manual bot operation.
- Combined **Excel VBA** automation with **Power Automate Desktop** UI automation to drive NetSuite end to end, handling partial matches, reversal journals, intercompany eliminations and currency revaluations.
- Engineered resilient error handling so a UI failure skips the affected record and recovers it on the next run instead of aborting the batch, keeping unattended runs stable against UI drift.
- Standardized the input format with a macro-driven validation layer confirming each set nets to zero pre-run, and authored the governing **SOP** and end-user training material.
- **MuleSoft / Workday Integration.** Implemented **X.509 certificate authentication** for the Workday Connector in **Anypoint Studio**, replacing basic auth with a **PKCS12** keystore and credentials secured via Secure Properties rather than plaintext config.
- Delivered tested cost center inactivate/reactivate against the **Workday SOAP API**, mapping a **66-node** hierarchy with a **Python** layer converting SOAP/XML to JSON; supported a **Salesforce**-NetSuite POC.
- Authored the governing SOPs, end-user training material, an X.509 setup guide and API behavior notes, so it is documented for whoever picks it up next.

### Associate Consultant
*CLA Global Indus Value Consulting (formerly Mazars India LLP) | June 2022 to May 2025 | Mumbai, India*

- **Vendor Grievance Bot, Hindustan Zinc (Vedanta Group).** Built a bot on **SAP MM** for live PO, invoice and payment status, routing vendor queries to process owners and tracking escalations against service metrics.
- **Proposed** a **SAP-to-Teams** bot as an alternative to the custom mobile app the same client had requested, since users already worked in **Microsoft Teams** daily. Prototyped it, then built and deployed the approved solution.
- Shipped a companion **Android** application and multiple chatbot web interfaces connected to **SAP**, delivering **5+ chatbot interfaces** across enterprise clients over the engagement.
- **Enterprise Chatbot Programme, ICICI Prudential.** Joined an in-flight **IBM Watson** and **Python** build mid-delivery, running it alongside concurrent client engagements.
- Developed **SAP API** connectivity proof of concepts to validate feasibility ahead of rollout, and handled deployment for each chatbot delivered.

### Freelance Developer
*ChimpzLab | September 2021 to May 2022 | Remote*

- Continued with ChimpzLab on a freelance basis after my full-time role ended there, building client projects the company sourced.
- **Multi-Vendor Sales Chatbots.** Extended the ChimpzLab framework into vendor deployments across **WhatsApp**, **Messenger** and **Telegram**, adding the **WATI API** over **Google Dialogflow**, with **PyTorch** and **NLTK**.
- **LinkedIn Outreach Automation.** Automated top-of-funnel business development for a digital marketing agency with a **Power Automate Desktop** bot sending personalized **LinkedIn** requests to CTO and CFO prospects.

### Full Stack Engineer
*ChimpzLab | July 2019 to August 2021 | Mumbai, India*

- Shipped a live Twitter Wall monitoring app for **NASSCOM** (**Node.js**, **Twitter API**) and a public **COVID-19 tracking API** serving real-time regional case data.
- **Designed** a reusable **Node.js** chatbot framework serving **WhatsApp**, **Messenger** and **Telegram** from one codebase, with **Google Dialogflow** intent detection and real-time lead capture to sales.

### Backend Developer (Intern), ChimpzLab and Chatbot Developer (Intern), Index Solutions
*November 2017 to June 2019 | Mumbai, India*

- Developed **Python** and **PHP** Facebook Messenger chatbots using **Wit.ai** for NLP, plus **MySQL**-backed email automation, before moving into a full-time engineering role.

## Key Projects

Recent freelance work, each taken solo from solution design through build, testing, and deployment, using **Claude Code** for AI-assisted development and self-hosted on a **Hostinger KVM VPS**.


### Ads Intelligence Platform | Freelance
- Daily pipeline merging three-level campaign hierarchies (campaign/ad set/ad) from the **Google Ads** and **Meta Marketing APIs** into Supabase, with **Claude** grading every campaign, ad set and ad via structured JSON: health scores, tagged issues, pacing notes and AI-rewritten copy for weak ads. **Next.js**, **TypeScript**, **Node.js**, **Supabase**, **PM2**.

### Real Estate CRM | Freelance
- Property and client register on **Supabase** with database-level **Row Level Security**: agents see all properties but only their own clients, with PII masked unless owned or admin. Live dashboards, browser-side PDF/WhatsApp sharing, and admin team management via **Vercel** serverless functions. **React**, **Vite**, **PostgreSQL**.

### SEO Report Portal | Freelance
- Built an SEO reporting platform parsing SE Ranking exports into dashboards and branded PDF reports, with a **Claude** assistant carrying full report context. **FastAPI**, **React**, **BeautifulSoup**, **pandas**, **ReportLab**.

### Social Media Report Portal | Freelance
- Architected a multi-tenant **SaaS** normalizing raw social media exports into a unified schema, with role-based dashboards and an AI assistant supporting **Claude**, **OpenAI** and **Gemini**. **FastAPI**, **React**, **SQLAlchemy**, **CI/CD**.

### n8n Content Automation | Freelance
- Automated content production with an agentic **n8n** workflow: document in, AI-drafted blog content delivered by email.

## Education

- **Master of Computer Applications (MCA)** | Tilak Maharashtra Vidyapeeth | 2020 | CGPA 8.11, Grade O
- **Bachelor of Computer Applications (BCA)** | Tilak Maharashtra Vidyapeeth | 2018 | CGPA 6.45, Grade A
