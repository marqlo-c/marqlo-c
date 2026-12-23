# Hi, I'm Marq Lott 👋

**Software Engineer** · UC Davis CS '26 · US Navy CTN vet · Former enterprise telecom sales  
Open to **new grad SWE roles** (full-stack & AI systems) — Sacramento / Bay Area / Remote

🌐 **[marqlott.dev](https://marqlott.dev)** · 💼 **[LinkedIn](https://www.linkedin.com/in/marq-lott)** · 📧 **[marq@marqlott.dev](mailto:marq@marqlott.dev)**

---

Sales taught me that users care about clarity and ease of use above bells and whistles. The Navy taught me to debug systems from first principles. My philosophy: *good software should work for every case, not just the happy path.*

Right now I audit frontier LLM code and reasoning as an **AI Evaluator & Trainer** while shipping full-stack products and AI tooling.

---

## 🔨 Selected Projects

| Project | What it does | Stack | Links |
| :--- | :--- | :--- | :--- |
| **Mail Pilot** | Privacy-first AI career platform & Chrome companion (MV3). Triages Gmail job alerts via 3-tier inference (2ms deterministic parsers → local Ollama → 6 BYOK cloud providers), tailors ATS-ready résumés, and encrypts tokens with AES-256-GCM. ~150k LOC · 1,234 tests. | Next.js, React 19, TypeScript, PostgreSQL, Prisma, Ollama, Upstash Redis | [Live](https://mailpilot.marqlott.dev) · [Code](https://github.com/Marqlo-C/mailpilot) |
| **SafeHaven** | Crisis-support PWA disguised inside working Calculator, News, and Weather apps. Features a duress PIN, zero-cache network-only service worker, encrypted GridFS evidence journal, Mapbox shelter search, and a Socket.io crisis gateway. | Next.js, Node.js, Socket.io, MongoDB, Mapbox GL, OpenRouter | [Live](https://safehavenone.onrender.com) · [Code](https://github.com/Marqlo-C/safehaven-crisis-support-app) |
| **Trashform** | Point a camera at trash and it tells you which bin it goes in. MobileNetV2 classifier runs in the browser at ~3 frames/sec, so photos never leave the device; a custom Keras → TensorFlow.js converter cut the model from 12 MB to 3 MB. Says "not sure" instead of guessing. | TensorFlow.js, React, TypeScript, Python, Claude API, Vercel | [Live](https://trashform.marqlott.dev) · [Code](https://github.com/Marqlo-C/trashform-ai) |
| **EcoCAR / MioCar Backend** | EV fleet telematics pipeline for 50+ connected cars (FastAPI + Tampermonkey ingestion), migrated 11 exposed frontend secrets behind JWT-validated services, resolved a 4-month signup outage, and built a LangChain + MongoDB RAG assistant. | FastAPI, Python, Next.js, PostgreSQL, MongoDB, Docker | *(private)* |

<details>
<summary><strong>More builds</strong> — simulations, hackathons, games & AI agents</summary>

- **[Toes Down](https://github.com/Marqlo-C/toes-down-game)** ([Live](https://toesdown.marqlott.dev/)) — UC Davis "Heads Up"–style mobile party game with touch-gesture scoring, shareable custom decks, offline support, and Android TWA packaging. *(Next.js 15, React 19, TypeScript, Tailwind CSS)*
- **[N-Body Lab](https://github.com/Marqlo-C/nbody-lab)** ([Live](https://nbody.marqlott.dev)) — Interactive browser N-body gravity simulation comparing Barnes-Hut vs. exact O(n²) with leapfrog integration.
- **[Evolving Cooperation](https://github.com/Marqlo-C/evolving-cooperation-model)** ([Live](https://cooperation.marqlott.dev)) — 2,000 agents play the prisoner's dilemma with their neighbors, reproduce, and die. Wrote the Tit-for-Tat and Pavlov strategies, then ported the model to the browser. *(Java, MASON, JavaScript)*
- **[Mate Choice Model](https://github.com/Marqlo-C/mate-choice-model)** — Agent-based experiments on why couples match in attractiveness, even when everyone just wants the most attractive partner. *(Java, MASON)*
- **[Embergency](https://github.com/Marqlo-C/embergency-wildfire-response-app)** ([Live](https://embergency.marqlott.dev/)) — Wildfire warnings for any US address, with escape routes that avoid the fire and road closures, push alerts for saved places, and offline support. Started at HackDavis 2025. *(React, TypeScript, Leaflet, Vercel)*
- **[Grocer's Gauntlet](https://github.com/Marqlo-C/grocers-gauntlet-rougelite-game)** ([Play](https://generss.itch.io/grocers-gauntlet)) — Procedural grocery roguelite in Godot 4 with haggling, persistent inventory, and custom shaders. *(GDScript, Godot)*
- **[Connect 4 AI](https://github.com/Marqlo-C/connect-4-player-agent)** ([Live](https://connect4.marqlott.dev)) — Adversarial search engine with minimax, alpha-beta pruning, and 4-thread Monte Carlo rollouts. *(Python)*
- **[Ms. Pac-Man Agent](https://github.com/Marqlo-C/ms-pacman-agent)** — Double DQN that learned Atari Ms. Pac-Man from raw pixels: a 3,800-point game vs 1,320 for plain DQN. *(Python, PyTorch, Gymnasium)*
- **[Secret Message Encoder](https://github.com/Marqlo-C/secret-message-encoder)** — Covert timing-channel encoding with probability analysis and buffer-dynamics visualization. *(Python, Jupyter)*

</details>

---

## 🧭 Background

- **AI Evaluator & Trainer** · *DataAnnotation & Handshake AI Fellowship (2026–present)* — Auditing frontier LLM code and multi-step reasoning in Python and SQL for silent logic bugs, complexity regressions, and missed edge cases.
- **Mobility Team Backend Engineer** · *UC Davis EcoCAR / MioCar (2025–2026)* — Built fleet telematics ingestion, hardened API authentication, and shipped an internal RAG assistant.
- **Enterprise Telecom Sales** · *Spectrum Enterprise & Cogent Communications (2016–2021)* — Delivered 14 enterprise fiber, SD-WAN, and BGP network deployments across 30+ commercial facilities and Tier 1 data centers.
- **Cryptologic Technician (Networking)** · *US Naval Reserve (2013–2017)* — Network defense, vulnerability assessments, and incident response across classified multi-site commands.

---

## 🛠️ Tech Stack

**Languages**
<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" alt="Go" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" alt="Bash" width="36" height="36"/>
</p>

**Frameworks & Infrastructure**
<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" alt="FastAPI" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" alt="Prisma" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" width="36" height="36"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" width="36" height="36"/>
</p>

**Currently Exploring:** CI/CD pipelines · Kubernetes · safe agent interfaces & MCP · local LLM inference

---

## 🎓 Education & Community

- **UC Davis** — B.S. Computer Science *(June 2026 · 3.82 GPA)*
- **San Joaquin Delta College** — A.S. Computer Science *(Summa Cum Laude · 4.0 GPA)*
- **Los Angeles City College** — A.S. Physics *(High Honors)*

**Community:** UC Davis AvenueE Program Advisor (mentored 60 first-gen engineering transfer students) · EcoCAR EV Challenge · CAAA Leadership Scholar & SAA · NSBE · Google Developer Student Club (GDSC)
