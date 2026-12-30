<picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, Computer Engineering, KMITL, Bangkok."></picture>

**Backend systems, document processing, and infrastructure.**

I'm a final-year Computer Engineering student. In 2026 I worked on PC deployment, server prep and network setup at Kanematsu Electronics (Thailand).

**Looking for:** an infrastructure and automation role. I graduate in March or April 2027.

**[Portfolio and case studies](https://ratthabhumi.github.io/Portfolio/)**, [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)

<picture><source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="assets/animation/terminal-small.webp"><source media="(prefers-reduced-motion: reduce)" srcset="assets/animation/terminal.webp"><source media="(max-width: 600px)" srcset="assets/animation/terminal-small.gif"><img src="assets/animation/terminal.gif" width="100%" alt="A terminal with a portrait drawn in text. About: software, AI systems, infrastructure. Next: OCR_Center accuracy on real invoices, a DeepTraffic user test with 5 to 8 people, encrypted off-site backups for the home server. Proof: 90.3% of 8,665 DeepTraffic test hours fell inside the forecast range."></picture>

## <img src="assets/icons/folder-code.svg" alt="" height="16"> Selected work

### OCR_Center

I wanted text I could search and fix from Thai and English documents, without ever losing the original.

<a href="https://ratthabhumi.github.io/Portfolio/projects/ocr-center/"><img src="assets/ocr-center.webp" width="100%" alt="The OCR_Center review screen. A noisy Thai and English invoice is on the left and the text it read is on the right, with a score for each line and a warning to check two numbers."></a>

The public demo reading a synthetic invoice. OpenThai missed two numbers, so a second engine filled them in and the page asks me to check them.

**How it works**

1. Upload a document.
2. OCR reads each line and scores how sure it is.
3. I fix mistakes next to the original. The first reading is kept.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/ocr-center.webp"><img src="assets/demos/ocr-center.gif" width="100%" alt="A blurry synthetic invoice is uploaded and read. The total line scores 90 but the word Total is misread. It is corrected next to the original and the page is saved as checked."></picture>

This one is a local run with Tesseract and a synthetic invoice. The total line scored 90 and still had a wrong word.

Character error rate (CER), lower is better: on 30 slide photos, OpenThai had 4.7% and Tesseract 50.1%. On 30 screenshots it was closer, 9.4% and 13.7%. I only skimmed the reference text, and real invoices aren't measured yet ([benchmark](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md)).

<img src="assets/badges/python.svg" alt="Python" height="20"> <img src="assets/badges/fastapi.svg" alt="FastAPI" height="20"> <img src="assets/badges/postgresql.svg" alt="PostgreSQL" height="20">

[Case study](https://ratthabhumi.github.io/Portfolio/projects/ocr-center/), [code](https://github.com/Ratthabhumi/OCR_Center) or [live demo](https://ocr-center-demo.onrender.com) (slow to start)

### EIMS

My cooperative education project. When a Windows PC has no network, its event logs are stuck on it. EIMS gets them out and shows what went wrong.

<a href="https://ratthabhumi.github.io/Portfolio/projects/eims/"><img src="assets/eims.webp" width="100%" alt="The EIMS Log Analyzer page: 117 logs analysed, 61 critical errors, a daily trend, a chart of event types and the analysis history."></a>

**How it works**

<picture><source media="(max-width: 700px)" srcset="assets/eims-flow-small.svg"><img src="assets/eims-flow.svg" width="100%" alt="On the offline PC, a USB auditor reads event logs and saves a JSON report on the USB drive. On the EIMS server, the import API finds or adds the asset, a SHA-256 key skips events already saved, and PostgreSQL stores the rest. The analyzer takes at most 10 new events, worst first, and saves findings. The dashboard shows each finding with its event."></picture>

It's a finished prototype and never ran in production. The dashboard shows development data.

<img src="assets/badges/fastapi.svg" alt="FastAPI" height="20"> <img src="assets/badges/postgresql.svg" alt="PostgreSQL" height="20"> <img src="assets/badges/redis.svg" alt="Redis" height="20"> <img src="assets/badges/next-js.svg" alt="Next.js" height="20">

[Case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) or [code](https://github.com/Ratthabhumi/EIMS)

### DeepTraffic

<a href="https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/"><picture><source media="(max-width: 1199px)" srcset="assets/deeptraffic.svg"><source srcset="assets/deeptraffic.svg 2x"><img align="right" src="assets/deeptraffic.svg" alt="Hourly vehicle counts on I-94 westbound from 25 to 31 December 2017, over the 90% forecast range. 29 of 167 hours fall outside the range and are marked red."></picture></a>

Predicts the next hour of highway traffic and gives a range, not just one number. I compared a neural network with XGBoost, and XGBoost won by a little.

**How it works**

1. Learn from past hourly counts on one US highway.
2. Use a later year to set how wide the range should be.
3. Test once on a year the models never saw.

<details><summary>Watch one day, hour by hour</summary><br>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/deeptraffic.webp"><img src="assets/demos/deeptraffic.gif" width="100%" alt="DeepTraffic forecasts 15 May 2018 one hour ahead, from 05:00 to 17:00. For 17:00 it says 6,501 vehicles, range 6,137 to 6,864. The real count was 6,548."></picture>

A replay of recorded traffic from the test year, not a live feed. Red squares are hours the range missed.

</details>

The network's 90% range held the real count in 90.3% of 8,665 [test hours](https://github.com/Ratthabhumi/DeepTraffic#forecast-results), from October 2017 to September 2018. The week in the picture was a bad one, at 83%.

<img src="assets/badges/pytorch.svg" alt="PyTorch" height="20"> <img src="assets/badges/xgboost.svg" alt="XGBoost" height="20"> <img src="assets/badges/scikit-learn.svg" alt="scikit-learn" height="20">

[Case study](https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/), [code](https://github.com/Ratthabhumi/DeepTraffic) or [live app](https://deeptraffic.vercel.app)

<br clear="both">

### Chat_HAND

<a href="https://ratthabhumi.github.io/Portfolio/projects/chat-hand/"><picture><source media="(max-width: 1199px)" srcset="assets/chat-hand.svg"><source srcset="assets/chat-hand.svg 2x"><img align="right" src="assets/chat-hand.svg" alt="ChatGPT sends a job to the control plane on my PC. The job needs my approval, typed there or given earlier as a grant. It then runs in a sandbox that reaches one project, the control plane checks what changed, and the result goes back to ChatGPT. Every step is kept in an audit log."></picture></a>

Lets ChatGPT start jobs on my PC, but only the ones I allow.

**How it works**

1. ChatGPT asks to run a job on one project.
2. I approve it on the PC, or a limited approval I gave earlier covers it.
3. The job runs in a sandbox that reaches only that project.
4. The result goes back to the chat, and a log keeps the record.

A private prototype that I use on one PC. One check in the full test suite still fails. The code stays private, but the case study is public.

<img src="assets/badges/node-js.svg" alt="Node.js" height="20"> <img src="assets/badges/mcp.svg" alt="MCP" height="20"> <img src="assets/badges/windows-appcontainer.svg" alt="Windows AppContainer" height="20">

[Public case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/)

<br clear="both">

## <img src="assets/icons/layers.svg" alt="" height="16"> More work

[-SEED](https://github.com/Ratthabhumi/-SEED), a browser survival game that goes from stone tools to space. Still in development.<br>
[Bitlocker_Check](https://github.com/Ratthabhumi/Bitlocker_Check), a USB tool that encrypts drive C: and saves proof that it worked.

<details><summary>Watch the Bitlocker_Check test run</summary><br>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/bitlocker-check.webp"><img src="assets/demos/bitlocker-check.gif" width="100%" alt="Output of the Bitlocker_Check end-to-end simulation, five scenarios, 25 checks passed and 0 failed."></picture>

The Windows encryption command is simulated here, so no real drive is touched. All 25 checks passed.

</details>

## <img src="assets/icons/wrench.svg" alt="" height="16"> Tools

**Backend**<br>
<img src="assets/badges/python.svg" alt="Python" height="20"> <img src="assets/badges/fastapi.svg" alt="FastAPI" height="20"> <img src="assets/badges/postgresql.svg" alt="PostgreSQL" height="20">

**Machine learning**<br>
<img src="assets/badges/pytorch.svg" alt="PyTorch" height="20"> <img src="assets/badges/xgboost.svg" alt="XGBoost" height="20">

**Infrastructure**<br>
<img src="assets/badges/windows-server.svg" alt="Windows Server" height="20"> <img src="assets/badges/powershell.svg" alt="PowerShell" height="20"> <img src="assets/badges/docker-compose.svg" alt="Docker Compose" height="20"> <img src="assets/badges/cisco-catalyst.svg" alt="Cisco Catalyst" height="20">

## <img src="assets/icons/mail.svg" alt="" height="16"> Contact

Hiring for infrastructure or automation? Message me on [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/). For freelance work, use [Fastwork](https://fastwork.com/user/hiamew).

<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ratthabhumi/Ratthabhumi/output/snake-dark.svg"><img src="https://raw.githubusercontent.com/Ratthabhumi/Ratthabhumi/output/snake.svg" width="100%" alt="A snake eating the squares of my GitHub contribution graph from the past year."></picture>
