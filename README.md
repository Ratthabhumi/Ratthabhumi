<p align="center">
  <a href="https://ratthabhumi.github.io/Portfolio/"><img src="assets/header.png" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee." width="100%"></a>
</p>

I'm a final-year Computer Engineering student at KMITL in Bangkok. I build backend systems, document AI and infrastructure tools, mostly in Python. In 2026 I did a cooperative education placement at Kanematsu Electronics (Thailand), where I worked on PC deployment, server preparation and network setup.

I graduate in March to April 2027 and I'm looking for an infrastructure and automation role.

**[Portfolio](https://ratthabhumi.github.io/Portfolio/)** &nbsp;·&nbsp; **[LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/)** &nbsp;·&nbsp; **[Fastwork](https://fastwork.com/user/hiamew)**

## How I work

- **Keep the evidence.** The original file, the raw event and the first result stay unchanged, so a mistake can be traced.
- **Report the weak spots.** Each project lists what is built, what is tested, and what I have not checked yet.
- **Authority stays with a person.** I use AI coding tools, and the commit history shows where. I set the requirements and the architecture, and I decide when the evidence is good enough to accept the work.

## Selected work

<a href="https://github.com/Ratthabhumi/OCR_Center"><img src="assets/ocr-center.png" alt="OCR_Center, showing a slide beside the text and formulas read from it" width="100%"></a>

**[OCR_Center](https://github.com/Ratthabhumi/OCR_Center)** reads images and PDFs through a web UI, a REST API and MCP tools. On 30 of my own photographed slides, the OpenThai engine misread 4.7% of characters and Tesseract misread 50.1%. Invoices and paper scans are not measured yet.<br>
[Benchmark and its limits](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md) · [Verification run](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/VERIFICATION.md) · [Live demo](https://ocr-center-demo.onrender.com) (takes about a minute to start)

<br>

<a href="https://github.com/Ratthabhumi/DeepTraffic"><img src="assets/deeptraffic.png" alt="DeepTraffic, showing an hourly forecast with its 90% range" width="100%"></a>

**[DeepTraffic](https://github.com/Ratthabhumi/DeepTraffic)** forecasts the next hour of traffic on a US highway and gives a range. Over a test year scored once, the range held 90.3% of the time and the average error was about half that of the best simple baseline. XGBoost slightly beat my neural network, and the README says so.<br>
[Test results](https://github.com/Ratthabhumi/DeepTraffic#forecast-results) · [Dataset audit](https://github.com/Ratthabhumi/DeepTraffic/blob/main/reports/dataset_audit.md) · [Live app](https://deeptraffic.vercel.app)

<br>

<a href="https://github.com/Ratthabhumi/-SEED"><img src="assets/seed.jpg" alt="-SEED, showing Stone Age combat with the mission panel and minimap" width="100%"></a>

**[-SEED](https://github.com/Ratthabhumi/-SEED)** is a browser survival game that takes a civilization from stone tools to space. The simulation runs without the renderer, so the same seed and inputs can be replayed and compared in tests. It is in development and has no public release.<br>
[Architecture](https://github.com/Ratthabhumi/-SEED/blob/main/docs/ARCHITECTURE.md) · [World generation](https://github.com/Ratthabhumi/-SEED/blob/main/docs/PROCEDURAL_GENERATION.md) · [Tests](https://github.com/Ratthabhumi/-SEED/tree/main/tests)

<br>

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><img src="assets/chat-hand.png" alt="Chat_HAND: ChatGPT asks, I approve on the PC, and an agent runs in a sandbox" width="100%"></a>

**[Chat_HAND](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)** lets ChatGPT start coding agents on my PC. Each job needs my local approval or a limited grant I made earlier, and runs in a sandbox that reaches one project folder. The source is private, so this links to a public case study.

<br>

<a href="https://github.com/Ratthabhumi/EIMS"><img src="assets/eims.png" alt="EIMS, showing collected Windows events and the finding for each one" width="100%"></a>

**[EIMS](https://github.com/Ratthabhumi/EIMS)** was my cooperative education project. A USB tool collects Windows event logs offline, and a web platform imports them, skips duplicates and links each finding to its event. It is a finished academic prototype and was never a production system.<br>
[Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) · [Search benchmark](https://github.com/Ratthabhumi/EIMS/blob/main/docs/BENCHMARK_RESULTS.md)

## What I work with

| Area | Tools | Where I used them |
| :-- | :-- | :-- |
| Backend and data | Python, FastAPI, PostgreSQL, Redis | OCR_Center, EIMS |
| Machine learning | PyTorch, XGBoost, scikit-learn, Tesseract | DeepTraffic, OCR_Center |
| Agents and integration | MCP, Node.js, REST APIs, Windows sandboxing | Chat_HAND, OCR_Center |
| Frontend and games | TypeScript, Next.js, Phaser | EIMS, -SEED |
| Delivery | Docker Compose, GitHub Actions, pytest, Playwright | OCR_Center, DeepTraffic, -SEED |
| Infrastructure | Windows Server, PowerShell, Cisco Catalyst, FortiGate | Kanematsu placement |

## What I'm interested in

Infrastructure automation, document AI for Thai, safe limits for software agents, and simulations that can be replayed exactly.
