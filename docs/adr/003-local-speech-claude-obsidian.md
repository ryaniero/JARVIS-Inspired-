# ADR-003: Recognise speech on the PC, think with Claude, remember in Obsidian

**Status:** accepted, December 2026. [ADR-005](005-two-brains.md) adds a second brain and live voice; this describes Claude, and what happens when live voice is off.

## Context

Some model APIs take live audio and answer in speech, which gives the fastest conversation. Claude's API takes text and images. The first plan used a live audio model with a private database for memory.

## Decision

- **Hearing:** Whisper runs on the PC. How it waits for its name is in [ADR-004](004-waking-by-name.md).
- **Thinking:** Claude. A small, fast model holds the conversation and a stronger one does research.
- **Speaking:** the browser's own voices.
- **Memory:** Markdown notes in the user's Obsidian vault: one fact per line, one note per routine. The files are read fresh every time, so an edit in Obsidian counts at once.

## Consequences

- Microphone audio never leaves the PC in this mode.
- There is a short pause before each answer.
- The user can read, correct and delete everything the assistant knows, with a tool they already have.
- The program writes only in its own folder of the vault. Reading the rest is off by default.
