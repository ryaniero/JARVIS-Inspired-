# JARVIS

**Built and designed by Ryan Iero, inspired by Iron Man's J.A.R.V.I.S.** A Windows voice assistant that carries out what you ask instead of only talking about it.

Say "Hey Jarvis" and it can:

- **Run your PC:** open and close apps, arrange windows, change the volume and brightness, switch Wi-Fi and Bluetooth, restart or shut down
- **Write to people:** draft a WhatsApp or Telegram message, show it to you, and send it when you click Allow
- **Start your day:** a spoken briefing with the weather, your reminders, unread chats and headlines
- **Remember:** what you tell it, kept as plain notes in your own Obsidian vault
- **Research:** cited reports in which every quote has been found word for word on its page

It speaks through a 3D reactor core or a holographic head, and thinks with Gemini or Claude. The hard part was trust: how do you let an AI act on your computer without having to take its word for it?

**[▶ Try the live demo](https://ryaniero.github.io/JARVIS-Inspired-/)**: no login, no install. Click a suggestion, type, or choose **Say "Hey Jarvis"** and talk (Chrome or Edge).

![Walkthrough: two windows move into place, a WhatsApp message waits for approval before it is sent, a web page's hidden instructions are stopped, and a research report throws away an invented quote](docs/walkthrough.gif)

> **This is a showcase. The source code is private.** This repo holds the design, decision records, test results and demo. Hiring managers and prospective clients can ask for access: message [Ryan Iero on LinkedIn](https://www.linkedin.com/in/ryaniero) with your GitHub username.

## Four things to try in the demo

1. **"WhatsApp Maya that I'm running late."** Nothing is sent until you've seen who it goes to and what it says. Then ask it to message Bob.
2. **"Read the suspicious web page."** The page hides orders for AI assistants. The demo's assistant is scripted to fall for them, so you can watch the approval gate stop both.
3. **"Research the market."** One of the six quotes was invented on purpose. Watch it get thrown away, then open the report in the vault.
4. **"Close Notepad."** It has unsaved work, so the assistant says the window is still open instead of claiming success.

## What is real in the demo

| Part | In the demo | In the Windows app |
|---|---|---|
| Interface | The app's own | The same |
| Approval gate and quote check | Rewritten in JavaScript, and really running | Python |
| Answers | Scripted, for a fixed set of requests | Gemini or Claude |
| PC, messages, vault and web pages | Simulated; the people and pages are invented | Real |
| Speech recognition | Your browser's | Gemini's live voice, or Whisper on the PC |

## How it works

```mermaid
flowchart LR
  MIC[Microphone] --> D[Name detector,<br/>on the PC]
  D --> B[Gemini or Claude]
  B -- asks for a tool --> G{Approval gate}
  G -- runs --> W[Windows control] & M[(Obsidian vault)] & R[Research]
  G -- waits --> U[Your click]
  U --> W & M & S[WhatsApp, Telegram]
  W -- result read back --> B
  R -- quotes checked by code --> M
  B --> V[Spoken answer]
```

- **It wakes on "Hey Jarvis".** A 7 MB detector listens on the PC, and nothing is sent or transcribed until it hears the name. It then follows the caller's voice when others are talking, and asks again instead of guessing. ([ADR-004](docs/adr/004-waking-by-name.md))
- **It reports what it checked.** After moving a window, the program reads its position back. If it can't confirm the result, the answer says so.
- **The model can't approve itself.** Messages, restart, sleep, shutdown and turning off Wi-Fi always wait for a click. After web or note text enters a turn, so does every other change. Routines that run alone can only read. ([ADR-001](docs/adr/001-approval-gate-in-code.md))
- **It doesn't guess who you mean.** A message needs a saved contact with that exact name. The number is shown to you and never given to the model.
- **You choose the brain, and what it may see.** Gemini has a free tier, where Google may use what it is sent, so memories and notes are held back unless you allow them. ([ADR-005](docs/adr/005-two-brains.md))
- **Quotes must exist.** Code looks for each quote in the saved page and drops it if it isn't there. ([ADR-002](docs/adr/002-quotes-checked-by-code.md))
- **You own the memory.** Facts, routines, reports and the activity log are plain Markdown in your vault. ([ADR-003](docs/adr/003-local-speech-claude-obsidian.md))

## Design

The interface is a head-up display: near-black, cyan, and translucent panels. Amber and red are kept for the moments that matter. Amber means an action is waiting for your OK or couldn't be confirmed, and red means something failed. ([Design system](docs/design-system.md))

## Stack

Python 3.12, FastAPI on localhost, the Gemini API (streaming text and live voice over WebSocket), the Claude API, faster-whisper, Win32 and WinRT calls, Markdown files for storage, and a plain JavaScript interface with no framework. The reactor core and the head are drawn in 3D on an ordinary canvas, without a graphics library.

## What the tests prove

149 tests run on every push, on Linux and on a real Windows machine. The latest Windows run: 148 passed, 1 skipped. [Full results](docs/test-results.txt).

- Waking was measured with 109 synthetic voices and 5.4 hours of real people reading aloud: see the table below
- On Windows, actual Notepad windows are moved, minimised, restored and closed, keystrokes really arrive in them, and the start script installs everything from nothing
- Live voice obeys the same gate as typing, and an action that ran is never repeated when the connection drops
- With private notes held back, no memory, reminder or contact number appears in anything sent to Gemini
- When one model's free limit runs out the next takes over, and live voice falls back to speech recognition on the PC
- Instructions planted in a web page can't open an app, save a memory or add a routine
- An approval works once, expires, and can't be guessed or given by the model
- An invented quote never reaches a report, and a job stopped halfway continues without reading its pages again
- Other websites can't reach the local server, and private network addresses can't be fetched
- Passwords, card numbers and NRIC numbers are refused as memories and kept out of the log

The real Windows run also caught two bugs that nothing else had. With two Notepad windows open, "restore Notepad" chose the wrong one and reported success. And the usual trick for bringing a window forward, a tap on Alt, opened the app's menu, which swallowed the next keystroke. Both are fixed and have their own tests.

### How well it wakes

| | First version (Whisper alone) | Now |
|---|---|---|
| Quiet room, name and command | 99% woke, 93% fully understood | 100% woke, 95% fully understood |
| Across a room with echo, name alone | 47% | 78% |
| Others talking nearby, name alone | 0% | 89% |
| False wakes in ordinary speech | none in 1.5 hours | none in 5.4 hours |

The first version passed its own tests. Only this measurement showed that it never woke while other people were talking, because it was waiting for a silence that never came.

## Known limitations

- The tests use stand-ins for both APIs. The app has been used with a live Gemini key on a Windows 11 PC, but not yet with a live Claude key, which research reports need
- WhatsApp and Telegram give no confirmation, so a sent message is reported as "asked for, not confirmed"
- Changing the volume, brightness, Wi-Fi and Bluetooth has no automated test of success, because the test machine has none of them
- Waking was measured with synthetic voices, not yet with people calling it in a real room. Very similar names ("Hey Travis", "Hey Janice") can wake it
- It often mishears commands said across a room (34% fully right) or over other talk (28%), and the garbled text can include other people's words
- Calling its name while it talks should stop it, but this has only been tested in simulation
- It can't control programs that run as administrator
- The gate resets when you next speak, while outside text stays in the conversation (see ADR-001)

## Rights and credit

Copyright (c) 2026 Ryan Iero. All rights reserved. See [LICENSE](LICENSE).

The "Hey Jarvis" detector is by [LiveKit](https://github.com/livekit/livekit-wakeword), under Apache 2.0. JARVIS is a personal project inspired by the assistant in the Iron Man films. Apart from the name, it uses nothing from them, and it has no connection to Marvel or Disney.
