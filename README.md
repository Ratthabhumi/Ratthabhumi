<picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, Computer Engineering, KMITL, Bangkok."></picture>

**Backend systems, document processing, and infrastructure.**

I'm a final-year Computer Engineering student. In 2026 I worked on PC deployment, server prep and network setup at Kanematsu Electronics (Thailand). I graduate in March or April 2027 and I'm looking for an infrastructure and automation role.

**[Portfolio and case studies](https://ratthabhumi.github.io/Portfolio/)**, [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)

## Selected work

### OCR_Center

<a href="https://ratthabhumi.github.io/Portfolio/projects/ocr-center/"><picture><source media="(max-width: 1199px)" srcset="assets/ocr-center.webp"><source srcset="assets/ocr-center.webp 2x"><img align="right" src="assets/ocr-center.webp" alt="Part of a scanned Thai and English invoice. Each line OCR_Center read has a box, and the line with the lowest confidence, 93.2, is red."></picture></a>

I wanted text I could search and fix from Thai and English documents, without ever losing the original. So the source file always stays next to the result.

On 30 photos of slides, OpenThai got 4.7% of the characters wrong. Tesseract got 50.1%. I haven't [measured real invoices](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md) yet.

Python, FastAPI, PostgreSQL

[Case study](https://ratthabhumi.github.io/Portfolio/projects/ocr-center/), [code](https://github.com/Ratthabhumi/OCR_Center) or [live demo](https://ocr-center-demo.onrender.com) (slow to start)

<br clear="both">

### EIMS

<a href="https://ratthabhumi.github.io/Portfolio/projects/eims/"><picture><source media="(max-width: 1199px)" srcset="assets/eims.webp"><source srcset="assets/eims.webp 2x"><img align="right" src="assets/eims.webp" alt="The EIMS dashboard: 84 logs analysed, 73 critical errors, a daily trend and a chart of event types."></picture></a>

My cooperative education project. When a Windows PC has no network, its event logs are stuck on it. EIMS collects them with a USB stick and shows what went wrong, with a link back to each event.

It's a finished prototype and never ran in production. The dashboard here shows development data.

FastAPI, PostgreSQL, Redis, Next.js

[Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) or [code](https://github.com/Ratthabhumi/EIMS)

<br clear="both">

### DeepTraffic

<a href="https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/"><picture><source media="(max-width: 1199px)" srcset="assets/deeptraffic.webp"><source srcset="assets/deeptraffic.webp 2x"><img align="right" src="assets/deeptraffic.webp" alt="One week of hourly traffic drawn over its forecast range. 138 of 167 hours are inside the range and the 29 misses are red."></picture></a>

Predicts the next hour of highway traffic and gives a range, not just one number. I compared a neural network with XGBoost, and XGBoost won by a little.

The 90% range held 90.3% of the time over [a full test year](https://github.com/Ratthabhumi/DeepTraffic#forecast-results). The week in the picture was a bad one, at 83%.

PyTorch, XGBoost, scikit-learn

[Case study](https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/), [code](https://github.com/Ratthabhumi/DeepTraffic) or [live app](https://deeptraffic.vercel.app)

<br clear="both">

### Chat_HAND

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><picture><source media="(max-width: 1199px)" srcset="assets/chat-hand.webp"><source srcset="assets/chat-hand.webp 2x"><img align="right" src="assets/chat-hand.webp" alt="ChatGPT asks for one job, I approve it on the PC, and only then it runs in a sandbox that can write to one folder."></picture></a>

Lets ChatGPT start jobs on my PC, but nothing runs until I approve it. Each job stays in a sandbox and can only write to one folder.

I use it myself, on one PC. The code is private, and one check in the full test suite still fails.

Node.js, MCP, Windows AppContainer

[Case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)

<br clear="both">

## More work

[-SEED](https://github.com/Ratthabhumi/-SEED), a browser survival game that goes from stone tools to space. Still in development.<br>
[Bitlocker_Check](https://github.com/Ratthabhumi/Bitlocker_Check), a USB tool that encrypts drive C: and saves proof that it worked.

## Tools

**Backend and data:** Python, FastAPI, PostgreSQL, Redis<br>
**Machine learning:** PyTorch, XGBoost, scikit-learn, Tesseract<br>
**Infrastructure:** Docker Compose, Windows Server, PowerShell, Cisco Catalyst
