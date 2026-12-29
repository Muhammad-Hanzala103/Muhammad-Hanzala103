<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/planets-narrow.svg">
    <img src="assets/planets.svg" width="100%" alt="Muhammad Hanzala. All 20 public repositories circle the name as planets.">
  </picture>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/muhammad-hanzala-47439328a/"><img src="assets/link-linkedin.svg" height="38" alt="LinkedIn"></a>
  <a href="https://www.fiverr.com/sellers/mr0_0hani/"><img src="assets/link-fiverr.svg" height="38" alt="Fiverr"></a>
  <a href="https://www.upwork.com/freelancers/~01dcd0859017452a7e"><img src="assets/link-upwork.svg" height="38" alt="Upwork"></a>
</p>

I study computer science at the Institute of Space Technology in Islamabad (KICSIT) and work as a freelancer. Each planet above is one of my 20 public repositories: the bigger it is, the more code it holds. Below, every one has a card. Click it to open the code.

**[Android](#android)** · **[Windows and .NET](#windows-and-net)** · **[Web](#web)** · **[AI](#ai)** · **[Games, security and tools](#games-security-and-tools)** · **[Technologies](#technologies)** · **[My year](#my-year)** · **[Work with me](#work-with-me)**

## Android

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/hamrah"><img src="assets/repo-hamrah.svg" width="49%" alt="Hamrah: prayer times, Quran, hadith and family groups"></a>
  <a href="https://github.com/Muhammad-Hanzala103/sadaa"><img src="assets/repo-sadaa.svg" width="49%" alt="Sadaa: sound recorder with 13 studio filters"></a>
  <a href="https://github.com/Muhammad-Hanzala103/AlphaCam"><img src="assets/repo-alphacam.svg" width="49%" alt="AlphaCam: a phone as webcam and microphone for a Windows PC"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Smart_Campus_Navigation_Safety_Assistant-Mobile-App-"><img src="assets/repo-smart-campus.svg" width="49%" alt="Smart Campus: campus navigation, incident reports and SOS"></a>
</p>

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/hamrah/releases/latest/download/Hamrah.apk"><img src="assets/get-hamrah.svg" height="36" alt="Download Hamrah.apk"></a>
  <a href="https://github.com/Muhammad-Hanzala103/sadaa/releases/latest/download/Sadaa.apk"><img src="assets/get-sadaa.svg" height="36" alt="Download Sadaa.apk"></a>
  <a href="https://github.com/Muhammad-Hanzala103/AlphaCam/releases/latest/download/AlphaCam.apk"><img src="assets/get-alphacam-phone.svg" height="36" alt="Download AlphaCam for Android"></a>
  <a href="https://github.com/Muhammad-Hanzala103/AlphaCam/releases/latest/download/AlphaCamWindows.zip"><img src="assets/get-alphacam-pc.svg" height="36" alt="Download AlphaCam for Windows"></a>
</p>

These three apps need Android 8.0 or newer. AlphaCam also needs Windows 10 or 11.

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

## Windows and .NET

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/University-Library-Management-system"><img src="assets/repo-ilm-o-kutub.svg" width="49%" alt="Ilm o Kutub: library management for Windows"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Hostel-Management-System-"><img src="assets/repo-hostel-manager.svg" width="49%" alt="Hostel Manager: rooms, payments, visitors and leave"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Open-Ended-Lab"><img src="assets/repo-task-manager.svg" width="49%" alt="Task Manager: ASP.NET Core with SQL Server in containers"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Quiz"><img src="assets/repo-employee-records.svg" width="49%" alt="Employee Records: ASP.NET Core MVC with checked forms"></a>
</p>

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

## Web

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/PharmaNotes"><img src="assets/repo-pharmanotes.svg" width="49%" alt="PharmaNotes: study platform for pharmacy students"></a>
  <a href="https://github.com/Muhammad-Hanzala103/sabz-plants"><img src="assets/repo-sabz-plants.svg" width="49%" alt="Sabz Plants: a plant shop in React"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Ecommerce-Store"><img src="assets/repo-ecommerce-store.svg" width="49%" alt="Ecommerce Store: React and Supabase"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Muhammad-Hanzala103.github.io"><img src="assets/repo-aether-studio.svg" width="49%" alt="Aether Studio: a shop with a Shopify theme"></a>
</p>

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip"><img src="assets/get-sabz.svg" height="36" alt="Download Sabz-Plants.zip"></a>
</p>

## AI

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/Vision-Forge-AI-PRO"><img src="assets/repo-visionforge-ai.svg" width="49%" alt="VisionForge AI: object detection and tracking with YOLO"></a>
  <a href="https://github.com/Muhammad-Hanzala103/ai-chatbot-builder"><img src="assets/repo-chatbot-builder.svg" width="49%" alt="Chatbot Builder: a support chatbot from your documents"></a>
  <a href="https://github.com/Muhammad-Hanzala103/ai-agent-rules"><img src="assets/repo-ai-agent-rules.svg" width="49%" alt="AI Agent Rules: one file that teaches coding agents to push safely"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Cheesy-Burgur-SaaS-Text-To-Speach-Speach-to-Text-agent-"><img src="assets/repo-cheesy-burger.svg" width="49%" alt="Cheesy Burger: a burger shop with orders by voice"></a>
</p>

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/ai-agent-rules/releases/latest/download/AGENT-RULES.md"><img src="assets/get-rules.svg" height="36" alt="Download AGENT-RULES.md"></a>
</p>

Cheesy Burger is a fork of [Mair-cpu/cheesyburger-saas](https://github.com/Mair-cpu/cheesyburger-saas).

## Games, security and tools

<p align="center">
  <a href="https://github.com/Muhammad-Hanzala103/Subway-Surfing-Game"><img src="assets/repo-subway-runner.svg" width="49%" alt="Subway Runner: endless runner in Python and OpenGL"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Cyber"><img src="assets/repo-wireless-security-lab.svg" width="49%" alt="Wireless Security Lab: attacks on Wi-Fi and how to defend against them"></a>
  <a href="https://github.com/Muhammad-Hanzala103/Library"><img src="assets/repo-library-on-the-web.svg" width="49%" alt="Library on the Web: library management with FastAPI"></a>
  <a href="https://github.com/Muhammad-Hanzala103/unlock_phone"><img src="assets/repo-media-rescue.svg" width="49%" alt="Media Rescue: finds lost videos on USB drives and repairs MP4 files"></a>
</p>

If one of these is useful to you, a star on its repository helps other people find it.

## Technologies

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/tools-narrow.svg">
    <img src="assets/tools.svg" width="100%" alt="Technologies used in the projects, from Kotlin and Rust to Figma and Blender">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/languages-narrow.svg">
    <img src="assets/languages.svg" width="100%" alt="Programming languages by share of code in the public repositories">
  </picture>
</p>

Shares count bytes of code in my own public repositories, without HTML, CSS and notebooks.

## My year

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/city-narrow.svg">
    <img src="assets/city.svg" width="100%" alt="One year of contributions as a city. Each day is a building, taller for more contributions.">
  </picture>
</p>

## Work with me

I take on Android apps, Windows desktop tools, web apps and workflow automation. Tell me what the software should do and who will use it: [Fiverr](https://www.fiverr.com/sellers/mr0_0hani/), [Upwork](https://www.upwork.com/freelancers/~01dcd0859017452a7e) or [LinkedIn](https://www.linkedin.com/in/muhammad-hanzala-47439328a/).

<details>
<summary><b>How this page works</b></summary>
<br>

Every picture here is an SVG drawn by [one script](scripts/build.mjs) without any dependency, from [one list of repositories](scripts/repos.mjs). A [workflow](.github/workflows/refresh.yml) redraws them from fresh numbers and commits them when they changed; the calendar shows the day it was counted. Nothing depends on an outside statistics service, so nothing breaks when one goes offline.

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

Animations stop when your system asks for less motion. The fonts are [Fraunces](https://github.com/undercasetype/Fraunces) and [Figtree](https://github.com/erikdkennedy/figtree), both under the [SIL Open Font License](scripts/fonts). The technology icons come from [Simple Icons](https://github.com/simple-icons/simple-icons); the marks belong to their owners.

</details>
