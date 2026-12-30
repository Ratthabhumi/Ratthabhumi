<a href="https://ratthabhumi.github.io/Portfolio/"><picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, final-year Computer Engineering student at KMITL, Bangkok."></picture></a>

I build backend systems, document AI and infrastructure tools, mostly in Python. In 2026 I worked on PC deployment, server preparation and network setup at Kanematsu Electronics (Thailand). I graduate in March to April 2027 and am looking for an infrastructure and automation role.

**[See the full case studies on my portfolio](https://ratthabhumi.github.io/Portfolio/)**

<picture><source media="(max-width: 600px)" srcset="assets/how-i-work-small.webp"><img src="assets/how-i-work.webp" width="100%" alt="How I work. The original stays: the source file, the raw event and the first result stay unchanged, so a mistake can be traced. Weak spots get reported: each project says what is built, what is tested and what is not checked yet. A person decides: I set the requirements and the architecture, and I accept the work only when the evidence holds."></picture>

I use AI coding tools for implementation. What gets built, how it is tested and whether it is accepted are my decisions.

## Selected work

<a href="https://github.com/Ratthabhumi/OCR_Center"><picture><source media="(max-width: 600px)" srcset="assets/ocr-center-small.webp"><img src="assets/ocr-center.webp" width="100%" alt="OCR_Center: a slide on the left, and the text and formulas read from it on the right, waiting for a person to check them"></picture></a>

**[OCR_Center](https://github.com/Ratthabhumi/OCR_Center)** reads Thai and English documents and keeps the original beside the result. One pipeline serves a web UI, a REST API and MCP tools.<br>
On 30 photographed slides its OpenThai engine misread 4.7% of characters, against 50.1% for Tesseract. Invoices and paper scans are not measured. [Benchmark](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md) or [live demo](https://ocr-center-demo.onrender.com) (slow to start)

<a href="https://github.com/Ratthabhumi/DeepTraffic"><picture><source media="(max-width: 600px)" srcset="assets/deeptraffic-small.webp"><img src="assets/deeptraffic.webp" width="100%" alt="DeepTraffic: one week of hourly traffic against its forecast range. 138 of 167 hours landed inside the range and the 29 misses are marked in red."></picture></a>

**[DeepTraffic](https://github.com/Ratthabhumi/DeepTraffic)** forecasts the next hour of highway traffic and says how wrong it might be. I compared a neural network with XGBoost on a test year scored once, and XGBoost won by a little.<br>
Its 90% range held 90.3% of the time over that year. The week above did worse, at 83%. [Results](https://github.com/Ratthabhumi/DeepTraffic#forecast-results) or [live app](https://deeptraffic.vercel.app)

<a href="https://github.com/Ratthabhumi/-SEED"><img src="assets/seed.jpg" width="100%" alt="-SEED: Stone Age combat, with the mission panel, health bar and minimap"></a>

**[-SEED](https://github.com/Ratthabhumi/-SEED)** is a browser survival game that takes a civilization from stone tools to space. The simulation runs without the renderer, so tests can replay the same seed and inputs and compare the results.<br>
It is in development, with no public release. [Architecture](https://github.com/Ratthabhumi/-SEED/blob/main/docs/ARCHITECTURE.md) or [tests](https://github.com/Ratthabhumi/-SEED/tree/main/tests)

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><picture><source media="(max-width: 600px)" srcset="assets/chat-hand-small.webp"><img src="assets/chat-hand.webp" width="100%" alt="Chat_HAND: ChatGPT can ask, I approve on the PC, and only then a coding agent runs in a Windows sandbox that writes to one project folder"></picture></a>

**[Chat_HAND](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)** lets ChatGPT start coding agents on my PC, but only inside a sandbox and only with my approval.<br>
It is a private prototype for one PC, so the source is closed. [Public case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)

**Also:** [EIMS](https://github.com/Ratthabhumi/EIMS), my cooperative education project, collects Windows event logs from a PC with no network and links each finding to its event. It is a finished academic prototype. [Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/)

## Tools I have used in this work

**Backend and data:** Python, FastAPI, PostgreSQL, Redis<br>
**Machine learning:** PyTorch, XGBoost, scikit-learn, Tesseract<br>
**Infrastructure:** Docker Compose, Windows Server, PowerShell, Cisco Catalyst

## Contact

[LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)
