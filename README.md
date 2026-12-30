<picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, Computer Engineering, KMITL, Bangkok."></picture>

**Backend systems, document processing, and infrastructure.**

I'm a final-year Computer Engineering student. In 2026 I worked on PC deployment, server prep and network setup at Kanematsu Electronics (Thailand).

**Looking for:** an infrastructure and automation role. I graduate in March or April 2027.

**[Portfolio and case studies](https://ratthabhumi.github.io/Portfolio/)**, [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)

## Selected work

### OCR_Center

<a href="https://ratthabhumi.github.io/Portfolio/projects/ocr-center/"><picture><source media="(max-width: 1199px)" srcset="assets/ocr-center.webp"><source srcset="assets/ocr-center.webp 2x"><img align="right" src="assets/ocr-center.webp" alt="Part of a scanned Thai and English invoice. Each line OCR_Center read has a box, and the line with the lowest confidence, 93.2, is red."></picture></a>

I wanted text I could search and fix from Thai and English documents, without ever losing the original.

**How it works**

1. Upload a document.
2. OCR reads each line and scores how sure it is.
3. I fix mistakes next to the original. The first reading is kept.

Character error rate (CER), lower is better: on 30 slide photos, OpenThai had 4.7% and Tesseract 50.1%. On 30 screenshots it was closer, 9.4% and 13.7%. I only skimmed the reference text, and real invoices aren't measured yet ([benchmark](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md)).

Python, FastAPI, PostgreSQL

[Case study](https://ratthabhumi.github.io/Portfolio/projects/ocr-center/), [code](https://github.com/Ratthabhumi/OCR_Center) or [live demo](https://ocr-center-demo.onrender.com) (slow to start)

<br clear="both">

### EIMS

My cooperative education project. When a Windows PC has no network, its event logs are stuck on it. EIMS gets them out and shows what went wrong.

<a href="https://ratthabhumi.github.io/Portfolio/projects/eims/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/eims-dark.webp"><img src="assets/eims-light.webp" width="100%" alt="The EIMS Log Analyzer page: 117 logs analysed, 61 critical errors, a daily trend and a chart of event types."></picture></a>

**How it works**

1. A tool on a USB stick reads the PC's event logs. Nothing is installed.
2. I plug the stick into another PC and import the report. Events already saved are skipped.
3. EIMS explains the most severe events first. Each finding links back to its event.

It's a finished prototype and never ran in production. The dashboard shows development data.

FastAPI, PostgreSQL, Redis, Next.js

[Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) or [code](https://github.com/Ratthabhumi/EIMS)

### DeepTraffic

<a href="https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/"><picture><source media="(max-width: 1199px)" srcset="assets/deeptraffic.webp"><source srcset="assets/deeptraffic.webp 2x"><img align="right" src="assets/deeptraffic.webp" alt="One week of hourly traffic drawn over its forecast range. 138 of 167 hours are inside the range and the 29 misses are red."></picture></a>

Predicts the next hour of highway traffic and gives a range, not just one number. I compared a neural network with XGBoost, and XGBoost won by a little.

**How it works**

1. Learn from past hourly counts on one US highway.
2. Use a later year to set how wide the range should be.
3. Test once on a year the models never saw.

The network's 90% range held the real count in 90.3% of 8,665 [test hours](https://github.com/Ratthabhumi/DeepTraffic#forecast-results), from October 2017 to September 2018. The week in the picture was a bad one, at 83%.

PyTorch, XGBoost, scikit-learn

[Case study](https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/), [code](https://github.com/Ratthabhumi/DeepTraffic) or [live app](https://deeptraffic.vercel.app)

<br clear="both">

### Chat_HAND

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><picture><source media="(max-width: 1199px)" srcset="assets/chat-hand.webp"><source srcset="assets/chat-hand.webp 2x"><img align="right" src="assets/chat-hand.webp" alt="ChatGPT asks for one job, I approve it on the PC, and only then it runs in a sandbox that can write to one folder."></picture></a>

Lets ChatGPT start jobs on my PC, but only the ones I allow.

**How it works**

1. ChatGPT asks to run a job on one project.
2. I approve it on the PC, or a limited approval I gave earlier covers it.
3. The job runs in a sandbox that reaches only that project.
4. The result goes back to the chat, and a log keeps the record.

A private prototype that I use on one PC. One check in the full test suite still fails. The code stays private, but the case study is public.

Node.js, MCP, Windows AppContainer

[Public case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)

<br clear="both">

## More work

[-SEED](https://github.com/Ratthabhumi/-SEED), a browser survival game that goes from stone tools to space. Still in development.<br>
[Bitlocker_Check](https://github.com/Ratthabhumi/Bitlocker_Check), a USB tool that encrypts drive C: and saves proof that it worked.

## Tools

**Backend:** Python, FastAPI, PostgreSQL<br>
**Machine learning:** PyTorch, XGBoost<br>
**Infrastructure:** Windows Server, PowerShell, Docker Compose, Cisco Catalyst

## Contact

Hiring for infrastructure or automation? Message me on [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/). For freelance work, use [Fastwork](https://fastwork.com/user/hiamew).
