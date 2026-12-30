<picture><source media="(max-width: 600px)" srcset="assets/header-small.webp"><img src="assets/header.webp" width="100%" alt="I build systems. I prove they work. Ratthabhumi Peansukmanee, Computer Engineering, KMITL, Bangkok."></picture>

**Computer Engineering Student**<br>
Backend Systems | Infrastructure | Automation<br>
KMITL | Expected Graduation: April 2027

I'm a final-year Computer Engineering student. In 2026 I worked on PC deployment and migration, Microsoft 365 setup, 
switches and firewalls at Kanematsu Electronics (Thailand).

**Looking for:** an Infrastructure Engineering, Systems Engineering, Backend Development and IT Automation.

**[Portfolio and case studies](https://ratthabhumi.github.io/Portfolio/)**, [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/) or [Fastwork](https://fastwork.com/user/hiamew)

<picture><source media="(prefers-reduced-motion: reduce) and (max-width: 767px)" srcset="assets/notes/system-map-small-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="assets/notes/system-map-still.svg"><source media="(max-width: 767px)" srcset="assets/notes/system-map-small.svg"><img src="assets/notes/system-map.svg" width="100%" alt="How each project goes from input to evidence. OCR_Center: a scan or PDF is read line by line, I compare it with the original, and the searchable text keeps the first reading. EIMS: event logs are imported by USB, repeats are skipped, and each finding names its source event. DeepTraffic: hourly counts become a forecast, tested on an unseen year, and the range held 90.3% of the time. Chat_HAND: an approved job runs in a sandbox, changes are checked, and the result leaves an audit log."></picture>

## Selected work

### OCR_Center

OCR makes mistakes in Thai and English documents, and they are hard to spot. OCR_Center shows each line next to the original so I can fix it, and it keeps the first reading.

<picture><source media="(max-width: 767px)" srcset="assets/notes/ocr-center-small.webp"><img src="assets/notes/ocr-center.webp" width="100%" alt="The OCR_Center review screen with a noisy Thai and English invoice on the left and the text it read on the right. Each line has a score, and a warning asks to check two numbers."></picture>

**Tested:** on 30 slide photos, OpenThai got 4.7% of characters wrong and Tesseract 50.1%.<br>
**Limit:** accuracy on real invoices isn't measured yet. The invoice above is synthetic.

<a href="https://docs.python.org/3/"><img src="assets/badges/python.svg" height="22" align="absmiddle" alt="Python documentation"></a> <a href="https://fastapi.tiangolo.com/"><img src="assets/badges/fastapi.svg" height="22" align="absmiddle" alt="FastAPI documentation"></a> <a href="https://www.postgresql.org/docs/"><img src="assets/badges/postgresql.svg" height="22" align="absmiddle" alt="PostgreSQL documentation"></a>

[Read case study](https://ratthabhumi.github.io/Portfolio/projects/ocr-center/) · [Browse source code](https://github.com/Ratthabhumi/OCR_Center) · [Open live demo](https://ocr-center-demo.onrender.com) (slow to start)

Inside: the workflow, a demo and the benchmark.

<details>
<summary><picture><img src="assets/notes/details.svg" align="absmiddle" alt="Explore technical details"></picture></summary>
<br>

1. Upload a document.
2. OCR reads each line and scores how sure it is.
3. I fix mistakes next to the original.

In the picture above, OpenThai missed two numbers, so a second engine filled them in and the page asks me to check them.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/ocr-center.webp"><img src="assets/demos/ocr-center.gif" width="100%" alt="A blurry synthetic invoice is uploaded and read. The total line scores 90 but the word Total is misread. It is corrected next to the original and the page is saved as checked."></picture>

This one is a local run with Tesseract and a synthetic invoice. The total line scored 90 and still had a wrong word.

The numbers are character error rates (CER). On 30 screenshots it was closer, 9.4% and 13.7%. I only skimmed the reference text ([benchmark](https://github.com/Ratthabhumi/OCR_Center/blob/main/docs/benchmark.md)).

</details>

### EIMS

When a Windows PC has no network, its event logs are stuck on it. EIMS, my cooperative education project, brings them out on a USB drive and shows what went wrong.

<picture><source media="(max-width: 767px)" srcset="assets/notes/eims-small.webp"><img src="assets/notes/eims.webp" width="100%" alt="The EIMS Log Analyzer page: 117 logs analysed, 61 critical errors, a daily trend and a chart of event types."></picture>

**Limit:** a finished prototype that never ran in production. The dashboard shows development data.

<a href="https://fastapi.tiangolo.com/"><img src="assets/badges/fastapi.svg" height="22" align="absmiddle" alt="FastAPI documentation"></a> <a href="https://www.postgresql.org/docs/"><img src="assets/badges/postgresql.svg" height="22" align="absmiddle" alt="PostgreSQL documentation"></a> <a href="https://redis.io/docs/latest/"><img src="assets/badges/redis.svg" height="22" align="absmiddle" alt="Redis documentation"></a> <a href="https://nextjs.org/docs"><img src="assets/badges/next-js.svg" height="22" align="absmiddle" alt="Next.js documentation"></a>

[Read case study](https://ratthabhumi.github.io/Portfolio/projects/eims/) · [Browse source code](https://github.com/Ratthabhumi/EIMS)

Inside: the path from an offline PC to a finding, and the full dashboard.

<details>
<summary><picture><img src="assets/notes/details.svg" align="absmiddle" alt="Explore technical details"></picture></summary>
<br>

<picture><source media="(max-width: 700px)" srcset="assets/eims-flow-small.svg"><img src="assets/eims-flow.svg" width="100%" alt="On the offline PC, a USB auditor reads event logs and saves a JSON report on the USB drive. On the EIMS server, the import API finds or adds the asset, a SHA-256 key skips events already saved, and PostgreSQL stores the rest. The analyzer takes at most 10 new events, worst first, and saves findings. The dashboard shows each finding with its event."></picture>

The full dashboard, with development data:

<picture><img src="assets/eims.webp" width="100%" alt="The whole EIMS Log Analyzer page, with the analysis history below the charts."></picture>

</details>

### DeepTraffic

A traffic forecast with one number hides how wrong it can be. DeepTraffic predicts the next hour on a US highway and gives a range.

<picture><source media="(max-width: 767px)" srcset="assets/notes/deeptraffic-small.webp"><img src="assets/notes/deeptraffic.webp" width="100%" alt="Hourly vehicle counts on I-94 westbound from 25 to 31 December 2017, over the 90% forecast range. 29 of 167 hours fall outside the range and are marked orange."></picture>

**Tested:** the network's 90% range held the real count in 90.3% of 8,665 [test hours](https://github.com/Ratthabhumi/DeepTraffic#forecast-results).<br>
**Limit:** the week above was a bad one, at 83%. It's past data, not a live feed.

<a href="https://docs.pytorch.org/docs/stable/index.html"><img src="assets/badges/pytorch.svg" height="22" align="absmiddle" alt="PyTorch documentation"></a> <a href="https://xgboost.readthedocs.io/en/stable/"><img src="assets/badges/xgboost.svg" height="22" align="absmiddle" alt="XGBoost documentation"></a> <a href="https://scikit-learn.org/stable/"><img src="assets/badges/scikit-learn.svg" height="22" align="absmiddle" alt="scikit-learn documentation"></a>

[Read case study](https://ratthabhumi.github.io/Portfolio/projects/deeptraffic/) · [Browse source code](https://github.com/Ratthabhumi/DeepTraffic) · [Open live demo](https://deeptraffic.vercel.app)

Inside: the method, and one day hour by hour.

<details>
<summary><picture><img src="assets/notes/details.svg" align="absmiddle" alt="Explore technical details"></picture></summary>
<br>

1. Learn from past hourly counts on one US highway.
2. Use a later year to set how wide the range should be.
3. Test once on a year the models never saw, October 2017 to September 2018.

I compared a neural network with XGBoost, and XGBoost won by a little.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/deeptraffic.webp"><img src="assets/demos/deeptraffic.gif" width="100%" alt="DeepTraffic forecasts 15 May 2018 one hour ahead, from 05:00 to 17:00. For 17:00 it says 6,501 vehicles, range 6,137 to 6,864. The real count was 6,548."></picture>

A replay of 15 May 2018 from the test year. Red squares are hours the range missed.

</details>

### Chat_HAND

Letting ChatGPT start jobs on my PC is risky. Chat_HAND runs only the jobs I allow, inside a sandbox.

<picture><source media="(max-width: 767px)" srcset="assets/notes/chat-hand-small.webp"><img src="assets/notes/chat-hand.webp" width="100%" alt="ChatGPT asks for a job. The control plane on my PC checks the project, and the job waits for my approval, typed there or given earlier as a grant. It runs in a sandbox that reaches one project, the control plane checks what changed, and the result goes back to ChatGPT. Every step is recorded in an audit log."></picture>

**Limit:** a private prototype that I use on one PC. One check in the full test suite still fails.

<a href="https://nodejs.org/docs/latest/api/"><img src="assets/badges/node-js.svg" height="22" align="absmiddle" alt="Node.js documentation"></a> <a href="https://modelcontextprotocol.io/"><img src="assets/badges/mcp.svg" height="22" align="absmiddle" alt="MCP documentation"></a> <a href="https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation"><img src="assets/badges/windows-appcontainer.svg" height="22" align="absmiddle" alt="Windows AppContainer documentation"></a>

[Read case study](https://ratthabhumi.github.io/Portfolio/projects/chat-hand/) (the code stays private)

Inside: how a job is approved and contained.

<details>
<summary><picture><img src="assets/notes/details.svg" align="absmiddle" alt="Explore technical details"></picture></summary>
<br>

1. ChatGPT connects through an outbound tunnel, so my PC has no open port.
2. I type my approval on the PC for that exact request, or use a limited grant I made earlier.
3. If the sandbox can't be set up, nothing runs.

Two gaps remain. Internet access is all or nothing for each project, and a secret inside an ordinary file can still be read.

</details>

## More work

[Bitlocker_Check](https://github.com/Ratthabhumi/Bitlocker_Check), a USB tool that encrypts drive C: and saves proof that it worked.<br>
[-SEED](https://github.com/Ratthabhumi/-SEED), a browser survival game, still in development.

Inside: a simulated Bitlocker_Check test run.

<details>
<summary><picture><img src="assets/notes/details.svg" align="absmiddle" alt="Explore technical details"></picture></summary>
<br>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/demos/bitlocker-check.webp"><img src="assets/demos/bitlocker-check.gif" width="100%" alt="Output of the Bitlocker_Check end-to-end simulation, five scenarios, 25 checks passed and 0 failed."></picture>

The Windows encryption command is simulated here, so no real drive is touched. All 25 checks passed.

</details>

## Tools

**Backend:** <a href="https://docs.python.org/3/"><img src="assets/badges/python.svg" height="22" align="absmiddle" alt="Python documentation"></a> <a href="https://fastapi.tiangolo.com/"><img src="assets/badges/fastapi.svg" height="22" align="absmiddle" alt="FastAPI documentation"></a> <a href="https://www.postgresql.org/docs/"><img src="assets/badges/postgresql.svg" height="22" align="absmiddle" alt="PostgreSQL documentation"></a><br>
**Machine learning:** <a href="https://docs.pytorch.org/docs/stable/index.html"><img src="assets/badges/pytorch.svg" height="22" align="absmiddle" alt="PyTorch documentation"></a> <a href="https://xgboost.readthedocs.io/en/stable/"><img src="assets/badges/xgboost.svg" height="22" align="absmiddle" alt="XGBoost documentation"></a><br>
**Infrastructure:** <a href="https://learn.microsoft.com/en-us/windows-server/"><img src="assets/badges/windows-server.svg" height="22" align="absmiddle" alt="Windows Server documentation"></a> <a href="https://learn.microsoft.com/en-us/powershell/"><img src="assets/badges/powershell.svg" height="22" align="absmiddle" alt="PowerShell documentation"></a> <a href="https://docs.docker.com/compose/"><img src="assets/badges/docker-compose.svg" height="22" align="absmiddle" alt="Docker Compose documentation"></a> <a href="https://www.cisco.com/site/us/en/products/networking/switches/index.html"><img src="assets/badges/cisco-catalyst.svg" height="22" align="absmiddle" alt="Cisco Catalyst switches"></a>

## Contact

Hiring for infrastructure or automation? Message me on [LinkedIn](https://www.linkedin.com/in/ratthabhumi-peansukmanee/). For freelance work, use [Fastwork](https://fastwork.com/user/hiamew).

<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ratthabhumi/Ratthabhumi/output/snake-dark.svg"><img src="https://raw.githubusercontent.com/Ratthabhumi/Ratthabhumi/output/snake.svg" width="100%" alt="A snake eating the squares of my GitHub contribution graph from the past year."></picture>
