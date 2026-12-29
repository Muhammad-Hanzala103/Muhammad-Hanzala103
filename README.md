<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/hero-narrow.svg">
    <img src="assets/hero.svg" width="100%" alt="Muhammad Hanzala. Android apps in Kotlin and Rust, Windows apps in C#. Below the name, one year of contributions drawn as a sound wave.">
  </picture>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/muhammad-hanzala-47439328a/"><img src="assets/link-linkedin.svg" height="38" alt="LinkedIn"></a>
  <a href="mailto:hani75384@gmail.com"><img src="assets/link-email.svg" height="38" alt="Email"></a>
  <a href="https://www.fiverr.com/sellers/mr0_0hani/"><img src="assets/link-fiverr.svg" height="38" alt="Fiverr"></a>
  <a href="https://www.upwork.com/freelancers/~01dcd0859017452a7e"><img src="assets/link-upwork.svg" height="38" alt="Upwork"></a>
</p>

I study computer science at the Institute of Space Technology in Islamabad (KICSIT) and work as a freelancer. I like software that runs on your own device, works offline, shows no ads and says openly what it cannot do yet.

**[Projects](#projects)** · **[Downloads](#download-and-try)** · **[Inside the apps](#inside-the-apps)** · **[Tools](#tools-and-where-i-used-them)** · **[The year](#the-year)** · **[More work](#more-work)** · **[Work with me](#work-with-me)**

## Projects

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/hamrah"><img src="assets/card-hamrah.svg" width="49%" alt="Hamrah: prayer times, Quran, hadith and family groups for Android"></a>
  <a href="https://github.com/Muhammad-Hanzala103/sadaa"><img src="assets/card-sadaa.svg" width="49%" alt="Sadaa: a sound recorder for Android with studio filters"></a>
  <a href="https://github.com/Muhammad-Hanzala103/AlphaCam"><img src="assets/card-alphacam.svg" width="49%" alt="AlphaCam: an Android phone as webcam and microphone for a Windows PC"></a>
  <a href="https://github.com/Muhammad-Hanzala103/University-Library-Management-system"><img src="assets/card-library.svg" width="49%" alt="Ilm o Kutub: library management for Windows"></a>
  <a href="https://github.com/Muhammad-Hanzala103/ai-agent-rules"><img src="assets/card-rules.svg" width="49%" alt="AI Agent Rules: one file that teaches coding agents to push safely"></a>
  <a href="https://github.com/Muhammad-Hanzala103/sabz-plants"><img src="assets/card-sabz.svg" width="49%" alt="Sabz Plants: an online plant shop in React"></a>
</p>

## Download and try

These links always lead to the newest release.

| Project | What you get | Needs | Get it |
|---|---|---|---|
| **Hamrah** | Prayer times, Quran, hadith, fasting and family groups in four languages | Android 8.0+ | [Hamrah.apk](https://github.com/Muhammad-Hanzala103/hamrah/releases/latest/download/Hamrah.apk) |
| **Sadaa** | Sound recorder with 13 filters, an editor and a recycle bin | Android 8.0+ | [Sadaa.apk](https://github.com/Muhammad-Hanzala103/sadaa/releases/latest/download/Sadaa.apk) |
| **AlphaCam** | Phone as webcam and microphone, over Wi-Fi or USB | Android 8.0+ and Windows 10 or 11 | [Phone](https://github.com/Muhammad-Hanzala103/AlphaCam/releases/latest/download/AlphaCam.apk) · [PC](https://github.com/Muhammad-Hanzala103/AlphaCam/releases/latest/download/AlphaCamWindows.zip) |
| **AI Agent Rules** | One Markdown file for Claude Code, Codex, Cursor, Gemini CLI and others | Git, GitHub CLI, Node.js | [AGENT-RULES.md](https://github.com/Muhammad-Hanzala103/ai-agent-rules/releases/latest/download/AGENT-RULES.md) |
| **Sabz Plants** | Plant shop with search, cart and receipt | A browser | [Sabz-Plants.zip](https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip) |

If one of them is useful to you, a star on its repository helps other people find it. Something broken? Open an issue there.

## Inside the apps

<details open>
<summary><b>Sadaa</b>: how sound becomes a small file</summary>
<br>

Kotlin does what belongs to Android, Rust does what belongs to sound. On a Xiaomi 12T the Rust engine handles *Auto* mode 51 times faster than real time on one core, and three hours of speech take about 20 MB.

```mermaid
flowchart LR
  Mic[Microphone] --> Service[Kotlin recording service]
  Service -->|48 kHz float| Filters[Rust filters]
  Filters --> Opus[libopus]
  Opus --> Ogg[Rust Ogg writer]
  Ogg -->|a page every second| File[(.opus file)]
  File --> Player[Player]
  File --> Editor[Lossless editor]
```

A recording is written to storage while it runs. If the phone dies in the middle, Sadaa repairs the file at the next start.

</details>

<details>
<summary><b>Hamrah</b>: how family records stay private</summary>
<br>

Everything except groups and synchronisation works without an account. Records that leave the phone are sealed first with X25519, HKDF and AES-256-GCM, so the server can store them but not read them.

```mermaid
flowchart LR
  UI[Compose pages and widgets] --> Repo[Repositories]
  Repo --> Room[(Room database)]
  Repo --> Core[Rust core: prayer times, search, encryption]
  Room --> Sync[Sync engine]
  Sync --> Core
  Sync <-->|sealed records| Server[(Supabase Postgres)]
  Server <-->|sealed records| Other[Phone of a family member]
```

Groups see what they achieved together and never a ranking of who prayed most.

</details>

<details>
<summary><b>AlphaCam</b>: how a phone turns into a webcam</summary>
<br>

The phone captures and encodes. The PC decodes, applies filters and offers the result to OBS and other apps as a camera and a microphone. No cloud account is involved.

```mermaid
flowchart LR
  Cam[Camera2] --> AVC[H.264 encoder]
  Voice[Phone microphone] --> Audio[Opus encoder]
  AVC --> Link[Paired TLS link]
  Audio --> Link
  Link --> Rx[Windows receiver in C#]
  Rx --> Video[Rust video filters]
  Rx --> Sound[Rust audio processing]
  Video --> VCam[AlphaCam camera]
  Sound --> VMic[AlphaCam Mic]
```

Four languages share the work: Kotlin on the phone, C# for the Windows interface, C++ for the DirectShow devices, and Rust for the processing on both sides.

</details>

<details>
<summary><b>Ilm o Kutub</b>: how a library survives a bad day</summary>
<br>

A .NET 8 WPF application in six projects, built with two fellow students for our visual programming course. Backups use SQLite's own online backup, are checked with SHA-256 and an integrity check, and a restore is staged so that a failed one rolls back.

```mermaid
flowchart LR
  WPF[WPF and MVVM] --> Services[Services: circulation, fines, clearance]
  Services --> EF[EF Core]
  EF --> DB[(SQLite)]
  Services --> Reports[17 reports: CSV, Excel, PDF]
  DB --> Backup[Verified backup]
  Backup --> Restore[Staged restore with rollback]
```

It has 475 automated tests, each with a temporary database of its own.

</details>

## Tools, and where I used them

| Area | Tools | Used in |
|---|---|---|
| **Android** | Kotlin, Jetpack Compose, Room, WorkManager, Glance, Camera2 | Hamrah, Sadaa, AlphaCam |
| **Android, earlier work** | Java, XML layouts, Firebase, Google Maps | Smart Campus |
| **Audio, video, encryption** | Rust, Opus, Media Foundation, DirectShow, C++ | Sadaa, AlphaCam, Hamrah |
| **Windows** | C#, .NET, WPF, Windows Forms, EF Core, SQLite | Ilm o Kutub, AlphaCam, Hostel Management |
| **Web** | TypeScript, React, Next.js, Vite, Tailwind CSS, Node.js | PharmaNotes, Sabz Plants, AI Chatbot Builder |
| **AI** | FastAPI, YOLO, retrieval with ChromaDB, ONNX Runtime | VisionForge AI Pro, AI Chatbot Builder, AlphaCam |
| **Data** | PostgreSQL, Supabase, MongoDB, SQL Server | Hamrah, AI Chatbot Builder, Open Ended Lab |
| **Automation and design** | Python, n8n, Figma, Blender, Photoshop, After Effects, Premiere Pro | Freelance and personal work |

## The year

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="assets/year-light-narrow.svg">
    <source media="(max-width: 600px)" srcset="assets/year-dark-narrow.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/year-light.svg">
    <img src="assets/year-dark.svg" width="100%" alt="Contributions, active days, longest run and best day of the last twelve months, with a calendar">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="assets/languages-light-narrow.svg">
    <source media="(max-width: 600px)" srcset="assets/languages-dark-narrow.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/languages-light.svg">
    <img src="assets/languages-dark.svg" width="100%" alt="Programming languages by share of code in the public repositories">
  </picture>
</p>

Language shares count bytes of code in my public repositories, without forks and without HTML, CSS and notebooks.

## More work

| Repository | What it is | Built with |
|---|---|---|
| [PharmaNotes](https://github.com/Muhammad-Hanzala103/PharmaNotes) | Study platform for pharmacy students in Pakistan: notes, flashcards, question practice and timed mock exams | Next.js, TypeScript |
| [VisionForge AI Pro](https://github.com/Muhammad-Hanzala103/Vision-Forge-AI-PRO) | Object detection and tracking for webcam, video and images, with a dashboard | FastAPI, YOLO, React |
| [AI Chatbot Builder](https://github.com/Muhammad-Hanzala103/ai-chatbot-builder) | Turns uploaded documents into a support chatbot that can be embedded in a website | React, Express, MongoDB, ChromaDB |
| [Smart Campus](https://github.com/Muhammad-Hanzala103/Smart_Campus_Navigation_Safety_Assistant-Mobile-App-) | Campus navigation, incident reports and a one-tap SOS | Java, Android |
| [Hostel Management](https://github.com/Muhammad-Hanzala103/Hostel-Management-System-) | Students, rooms, payments, visitors and leave, in a console app with a web dashboard | C#, .NET 10 |
| [Subway Surfing Game](https://github.com/Muhammad-Hanzala103/Subway-Surfing-Game) | Endless runner in 3D with daily challenges and a shop | Python, PyOpenGL |

## Work with me

I take on Android apps, Windows desktop tools, web apps and workflow automation. Tell me what the software should do and who will use it.

- **Freelance projects:** [Fiverr](https://www.fiverr.com/sellers/mr0_0hani/) or [Upwork](https://www.upwork.com/freelancers/~01dcd0859017452a7e)
- **Jobs and internships:** [LinkedIn](https://www.linkedin.com/in/muhammad-hanzala-47439328a/)
- **Anything else:** [hani75384@gmail.com](mailto:hani75384@gmail.com)

<details>
<summary><b>How this page works</b></summary>
<br>

Every picture here is an SVG drawn by [one script](scripts/build.mjs) without any dependency. A [workflow](.github/workflows/refresh.yml) redraws them from fresh numbers and commits them when they changed; the calendar shows the day it was counted. Nothing depends on an outside statistics service, so nothing breaks when one goes offline.

```mermaid
flowchart LR
  Clock[Schedule] --> Action[GitHub Actions]
  Action -->|GraphQL| Data[Contributions and languages]
  Data --> Script[build.mjs]
  Fonts[Fonts and screenshots] --> Script
  Script --> Pictures[SVG pictures]
  Pictures --> Page[This page]
```

To draw them yourself you need Node.js 20 or newer and a GitHub token in `GITHUB_TOKEN`:

```sh
node scripts/build.mjs
```

Animations stop when your system asks for less motion. The fonts are [Fraunces](https://github.com/undercasetype/Fraunces) and [Figtree](https://github.com/erikdkennedy/figtree), both under the [SIL Open Font License](scripts/fonts).

</details>
