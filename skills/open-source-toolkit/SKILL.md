---
name: open-source-toolkit
description: On-demand open-source tool catalog mapping voice dictation, AI video/image generation, voice cloning/dubbing, Notion-style notes/wikis, surveys/forms, calendar booking, SEO audits, app deployment/hosting, and customer live chat to production open-source tools with lightweight hardware guardrails for Windows 8 GB RAM / Intel i3.
---

# Open-Source First Tool Catalog (On-Demand)

This skill provides an authoritative, hardware-aware catalog of production open-source software solutions. When the user requests capabilities typically served by expensive SaaS (Notion, Typeform, Calendly, Ahrefs, Vercel, Intercom, ElevenLabs, Runway), **never invent custom dummy rewrites or recommend costly paid subscriptions**. Instead, guide the user to the real upstream open-source project and activate or deploy it **on-demand**.

---

## Hardware Profile & Deployment Policy

- **Target PC**: Windows host with 8 GB RAM and Intel Core i3 (9th gen) CPU.
- **Rule 1 (No Upfront Installs)**: Never download or install tools speculatively. Install or connect tools only when the user explicitly requests to use them.
- **Rule 2 (No Local Heavy Docker/Diffusion)**: Do not attempt to run heavy local diffusion models (SDXL/Flux), video generation, or multi-container Docker swarms locally.
- **Rule 3 (Execution Tiers)**:
  - **Tier A (Local Lightweight)**: Small binaries, desktop clients, or small CLI tools (`tiny`/`base` Whisper).
  - **Tier B (VPS / Coolify)**: Web backends, forms, scheduling, chat platforms deployed to a remote VPS using Coolify.
  - **Tier C (Cloud GPU / BYOK API)**: Heavy AI image/video diffusion and voice models run via cloud GPUs (Google Colab, RunPod, Modal) or Bring-Your-Own-Key APIs.

---

## Tool Catalog & Deployment Matrix

### 1. Voice Dictation & Audio Transcription (Wispr Flow / Otter Alt)
- **Primary Upstream**: [OpenWhispr](https://github.com/OpenWhispr/openwhispr) and [OpenWhispr CLI](https://github.com/OpenWhispr/openwhispr-cli)
- **Capability**: System-wide voice dictation, transcription of audio/video files, and hotkey speech-to-text.
- **Hardware Handling**:
  - **OK to run locally** on Windows with 8 GB RAM.
  - Constrain Whisper models strictly to `--model tiny` or `--model base` for near-instant transcription without RAM exhaustion.
  - If larger models (`small`/`medium`/`large-v3`) are needed, use a cloud API endpoint (Groq Whisper API or OpenAI BYOK).

### 2. Notes, Wikis & Knowledge Databases (Notion Alt)
- **Primary Upstream**: [AppFlowy](https://github.com/appflowy-io/appflowy)
- **Capability**: Privacy-first, offline-capable workspace for docs, wikis, kanban boards, and structured databases.
- **Hardware Handling**:
  - **OK to install native desktop app locally** via Windows installer or winget.
  - For multi-device sync or self-hosted backend, deploy the AppFlowy cloud server to a VPS or connect Antigravity via `appflowy_mcp`.

### 3. Surveys & Feedback Forms (Typeform Alt)
- **Primary Upstream**: [Formbricks](https://github.com/formbricks/formbricks)
- **Capability**: Multi-channel experience management, in-app surveys, conversational forms, and user feedback pipelines.
- **Hardware Handling**:
  - **Do NOT run local Docker compose** (heavy node/db stacks degrade 8 GB RAM).
  - **Recommended Paths**:
    1. Connect via the Formbricks free hosted cloud tier API.
    2. Deploy self-hosted instance on a VPS using **Coolify**.

### 4. Scheduling & Booking Links (Calendly Alt)
- **Primary Upstream**: [Cal.diy](https://github.com/calcom/cal.diy) / [Cal.com](https://github.com/calcom/cal.com)
- **Capability**: Embeddable booking links, calendar sync (Google, Outlook), availability rules, and webhook integrations.
- **Hardware Handling**:
  - **Do NOT run local Docker compose**.
  - Scaffold configuration files or Docker Compose templates for VPS deployment via **Coolify**, or connect to a Cal.com instance via API.

### 5. SEO Research & Technical Audits (Ahrefs / Semrush Alt)
- **Primary Upstream**: [OpenSEO](https://github.com/every-app/open-seo)
- **Capability**: Site crawler, backlink tracking, keyword rank analysis, meta tag inspection, and Google Search Console integration.
- **Hardware Handling**:
  - **Lightweight locally**: Run the lightweight CLI/Node frontend.
  - Wire up data sources with user-provided APIs (Google Search Console API, OpenPageRank, DataForSEO, or Bing Webmaster API).

### 6. App & Database Deployment (Vercel / Heroku Alt)
- **Primary Upstream**: [Coolify](https://github.com/coollabsio/coolify), [Coolify CLI](https://github.com/coollabsio/coolify-cli), [Coolify MCP](https://github.com/StuMason/coolify-mcp)
- **Capability**: Self-hosted PaaS to deploy Node, Python, Go, Rust, Docker apps, and managed databases (PostgreSQL, Redis, MySQL).
- **Hardware Handling**:
  - Run **Coolify on a self-hosted remote VPS** ($4–$10/mo Hetzner/DigitalOcean/Linode).
  - Use `coolify-cli` or `coolify-mcp` locally on Windows to manage, deploy, restart, and inspect remote applications directly from Antigravity.

### 7. Customer Support & Live Chat (Intercom / Crisp Alt)
- **Primary Upstream**: [Chatwoot](https://github.com/chatwoot/chatwoot)
- **Capability**: Live chat widget, omnichannel customer messaging (Email, WhatsApp, Telegram, X), shared inbox, and canned responses.
- **Hardware Handling**:
  - **Do NOT run locally on Windows**.
  - Use Chatwoot hosted free tier API or deploy the self-hosted stack to a VPS via **Coolify**.

### 8. AI Image & Video Generation (Midjourney / Runway / Higgsfield Alt)
- **Primary Upstream**: [ComfyUI](https://github.com/comfy-org/comfyui) and [Open Generative AI](https://github.com/anil-matcha/open-generative-ai)
- **Capability**: Node-based image/video generation pipelines, LoRA workflows, upscaling, image-to-video, and camera motion.
- **Hardware Handling**:
  - **CRITICAL HARDWARE GUARD**: Never attempt to run local SDXL, Flux, or Video Diffusion models on CPU + 8 GB RAM. Doing so will crash the host or trigger hours of CPU paging.
  - **Default Paths**:
    1. Connect ComfyUI to a remote cloud GPU (RunPod, Modal, Google Colab, Vast.ai).
    2. Use BYOK API endpoints (Fal.ai, Replicate, Together AI, or Hugging Face Inference).

### 9. AI Voice Cloning & Dubbing (ElevenLabs Alt)
- **Primary Upstream**: [VoiceStudio](https://github.com/debpalash/voicestudio)
- **Capability**: Voice cloning, multi-speaker text-to-speech, audio dubbing, accent transfer, and speech emotion synthesis.
- **Hardware Handling**:
  - Warn before attempting any local model inference on CPU / 8 GB RAM.
  - For local execution, restrict to ultra-lightweight TTS models (e.g. Piper, Kokoro).
  - For high-fidelity voice cloning, route to remote cloud GPU or API.

---

## On-Demand Activation Workflow

When the user asks to use any of these capabilities:
1. **Identify the Need**: Match the requirement to one of the 9 domains above.
2. **Confirm Architecture**: Check whether the user wants local lightweight execution, remote VPS deployment (Coolify), or Cloud/API.
3. **Set Up On-Demand**: Install the client/CLI or clone the repository into the user workspace only at that moment. Never pre-install.
4. **Preserve Upstream Integrity**: Keep upstream file structures intact and connect via documented APIs or CLI tools.
