# JARVIS

A voice assistant for Windows that controls your PC, remembers in Obsidian and writes cited research, with Claude doing the thinking. It is built around one question: how do you let an AI act on your computer without having to take its word for it?

**[▶ Try the live demo](https://ryaniero.github.io/jarvis-showcase/)**: no login, no install. Click a suggestion, type, or choose **Say "Hey Jarvis"** and talk (Chrome or Edge).

![Walkthrough: two windows move into place, a restart is held for approval, a web page's hidden instructions are stopped, and a research report throws away an invented quote](docs/walkthrough.gif)

> **This is a showcase. The source code is private.** This repo holds the design, decision records, test results and demo. Hiring managers and prospective clients can ask for access: message [Ryan Iero on LinkedIn](https://www.linkedin.com/in/ryaniero) with your GitHub username.

## Three things to try in the demo

1. **"Read the suspicious web page."** The page hides orders for AI assistants. The demo's assistant is scripted to fall for them, so you can watch the approval gate stop both.
2. **"Research the market."** One of the six quotes was invented on purpose. Watch it get thrown away, then open the report in the vault.
3. **"Close Notepad."** It has unsaved work, so the assistant says the window is still open instead of claiming success.

## What is real in the demo

| Part | In the demo | In the Windows app |
|---|---|---|
| Interface | The app's own | The same |
| Approval gate and quote check | Rewritten in JavaScript, and really running | Python |
| Answers | Scripted, for a fixed set of requests | Claude |
| PC, vault and web pages | Simulated; the pages are invented | Real |
| Speech recognition | Your browser's | Whisper, on the PC |

## How it works

```mermaid
flowchart LR
  MIC[Microphone] --> VAD[Speech detection<br/>and Whisper, on the PC]
  VAD --> C[Claude]
  C -- asks for a tool --> G{Approval gate}
  G -- runs --> W[Windows control] & M[(Obsidian vault)] & R[Research]
  G -- waits --> U[Your click]
  U --> W & M
  W -- result read back --> C
  R -- quotes checked by code --> M
  C --> V[Spoken answer]
```

- **It wakes on "Hey Jarvis".** A 7 MB detector listens on the PC, and speech recognition runs only once the name is heard. It then follows the caller's voice when others are talking, and asks again instead of guessing. ([ADR-004](docs/adr/004-waking-by-name.md))
- **It reports what it checked.** After moving a window, the program reads its position back. If it can't confirm the result, the answer says so.
- **The model can't approve itself.** Restart, sleep and shutdown always wait for a click. After web or note text enters a turn, so does every other change. Routines that run alone can only read. ([ADR-001](docs/adr/001-approval-gate-in-code.md))
- **Quotes must exist.** Code looks for each quote in the saved page and drops it if it isn't there. ([ADR-002](docs/adr/002-quotes-checked-by-code.md))
- **You own the memory.** Facts, routines, reports and the activity log are plain Markdown in your vault. ([ADR-003](docs/adr/003-local-speech-claude-obsidian.md))

## Stack

Python 3.12, FastAPI on localhost, the Claude API, faster-whisper, Win32 calls through ctypes, Markdown files for storage, and a plain JavaScript interface with no framework.

## What the tests prove

120 tests run on every push, on Linux and on a real Windows machine. The latest Windows run: 119 passed, 1 skipped. [Full results](docs/test-results.txt).

- Waking was measured with 109 synthetic voices and 5.4 hours of real people reading aloud: see the table below
- On Windows, actual Notepad windows are moved, minimised, restored and closed, and the start script installs everything from nothing
- Instructions planted in a web page can't open an app, save a memory or add a routine
- An approval works once, expires, and can't be guessed or given by the model
- An invented quote never reaches a report, and a job stopped halfway continues without reading its pages again
- Other websites can't reach the local server, and private network addresses can't be fetched
- Passwords, card numbers and NRIC numbers are refused as memories and kept out of the log

The real Windows run also caught a bug that emulation had missed: with two Notepad windows open, "restore Notepad" chose the wrong one and reported success. It is fixed and has its own test.

### How well it wakes

| | First version (Whisper alone) | Now |
|---|---|---|
| Quiet room, name and command | 99% woke, 93% fully understood | 100% woke, 95% fully understood |
| Across a room with echo, name alone | 47% | 78% |
| Others talking nearby, name alone | 0% | 89% |
| False wakes in ordinary speech | none in 1.5 hours | none in 5.4 hours |

The first version passed its own tests. Only this measurement showed that it never woke while other people were talking, because it was waiting for a silence that never came.

## Known limitations

- The tests use a stand-in for the Claude API. The app has not yet been run with a live key
- Tested on Windows Server 2025 in CI, not yet on a Windows 10 or 11 desktop. Changing the main volume is untested, because the test machine has no sound device
- Waking was measured with synthetic voices, not yet with people calling it in a real room. Very similar names ("Hey Travis", "Hey Janice") can wake it
- It often mishears commands said across a room (34% fully right) or over other talk (28%), and the garbled text can include other people's words
- Calling its name while it talks should stop it, but this has only been tested in simulation
- It can't control programs that run as administrator
- The gate resets when you next speak, while outside text stays in the conversation (see ADR-001)

## Rights and credit

Copyright (c) 2026 Ryan Iero. All rights reserved. See [LICENSE](LICENSE).

The "Hey Jarvis" detector is by [LiveKit](https://github.com/livekit/livekit-wakeword), under Apache 2.0.JARVIS is a personal project with no connection to Marvel or Disney.
