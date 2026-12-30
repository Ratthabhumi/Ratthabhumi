<picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, Computer Engineering, KMITL, Bangkok."></picture>

**Backend systems, document processing, and infrastructure.**

I am a final-year Computer Engineering student. In 2026 I worked on PC deployment, server preparation and network setup at Kanematsu Electronics (Thailand). I graduate in March to April 2027 and am looking for an infrastructure and automation role.

**[Portfolio and case studies](https://ratthabhumi.github.io/Portfolio/)**, [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)

## Selected work

In each picture, red marks the point where the work gets checked.

### OCR_Center

Turns Thai and English documents into text you can correct and search, and never changes the original file.

<a href="https://ratthabhumi.github.io/Portfolio/projects/ocr-center/"><picture><source media="(max-width: 1199px)" srcset="assets/ocr-center.webp"><source srcset="assets/ocr-center.webp 2x"><img align="right" vspace="6" src="assets/ocr-center.webp" alt="Part of a scanned Thai and English invoice. Each line OCR_Center read has a box, and the line with the lowest confidence, 93.2, is red."></picture></a>

**My part:** the scope, the architecture and the acceptance tests.

**How it works:** one FastAPI and PostgreSQL pipeline serves a web UI, a REST API and MCP tools. It reads with OpenThai OCR or Tesseract.

**Evidence:** on 30 photographed slides, OpenThai read 4.7% of characters wrong and Tesseract 50.1%. Real invoices are [not measured yet](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md).

[Case study](https://ratthabhumi.github.io/Portfolio/projects/ocr-center/), [code](https://github.com/Ratthabhumi/OCR_Center) or [live demo](https://ocr-center-demo.onrender.com) (slow to start)

<br clear="both">

### DeepTraffic

Forecasts the next hour of highway traffic, and says how wrong the forecast might be.

<a href="https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/"><picture><source media="(max-width: 1199px)" srcset="assets/deeptraffic.webp"><source srcset="assets/deeptraffic.webp 2x"><img align="right" vspace="6" src="assets/deeptraffic.webp" alt="One week of hourly traffic drawn over its forecast range. 138 of 167 hours are inside the range and the 29 misses are red."></picture></a>

**My part:** the data audit, the time split and a test year that is scored only once.

**How it works:** I compared a PyTorch network with XGBoost and two simple baselines. XGBoost won by a little.

**Evidence:** the 90% range held 90.3% of the time over the [test year](https://github.com/Ratthabhumi/DeepTraffic#forecast-results). The week shown did worse, at 83%.

[Case study](https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/), [code](https://github.com/Ratthabhumi/DeepTraffic) or [live app](https://deeptraffic.vercel.app)

<br clear="both">

### EIMS

Collects Windows event logs from a PC with no network, and links every finding to its event.

<a href="https://ratthabhumi.github.io/Portfolio/projects/eims/"><picture><source media="(max-width: 1199px)" srcset="assets/eims.webp"><source srcset="assets/eims.webp 2x"><img align="right" vspace="6" src="assets/eims.webp" alt="The same report of 18 Windows events imported twice. The first import stores 18 new events and the second stores 0."></picture></a>

**My part:** the whole prototype, as my cooperative education project.

**How it works:** a USB auditor gathers the logs offline. A FastAPI, PostgreSQL and Redis platform imports, deduplicates and explains them.

**Evidence:** 37 import tests pass, with a mocked database and analyzer. It is a finished academic prototype and never ran in production.

[Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) or [code](https://github.com/Ratthabhumi/EIMS)

<br clear="both">

### Chat_HAND

Lets ChatGPT start jobs on my PC, but only inside a sandbox and only with my approval.

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><picture><source media="(max-width: 1199px)" srcset="assets/chat-hand.webp"><source srcset="assets/chat-hand.webp 2x"><img align="right" vspace="6" src="assets/chat-hand.webp" alt="ChatGPT asks for one job, I approve it on the PC, and only then it runs in a sandbox that can write to one folder."></picture></a>

**My part:** the security rules, the approval model and each milestone.

**How it works:** a Node.js control plane ties each job to one project, waits for approval, then runs it in a Windows sandbox.

**Evidence:** the security test suites pass, but one check in the full suite still fails. It is a private prototype for one PC, so the code is closed.

[Case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)

<br clear="both">

## More work

**[-SEED](https://github.com/Ratthabhumi/-SEED)** is a browser survival game in TypeScript. The simulation runs without the renderer, so tests can replay a seed and compare results. It is still in development.

**[Bitlocker_Check](https://github.com/Ratthabhumi/Bitlocker_Check)** is a PowerShell tool on a USB stick that encrypts drive C: with BitLocker, checks the result and saves the evidence.

## Tools I have used in this work

**Backend and data:** Python, FastAPI, PostgreSQL, Redis<br>
**Machine learning:** PyTorch, XGBoost, scikit-learn, Tesseract<br>
**Infrastructure:** Docker Compose, Windows Server, PowerShell, Cisco Catalyst
