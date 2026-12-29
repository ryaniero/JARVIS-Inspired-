# ADR-003: Recognise speech on the PC, think with Claude, remember in Obsidian

**Status:** accepted, December 2026

## Context

Some model APIs take live audio and answer in speech, which gives the fastest conversation. Claude's API takes text and images. The first plan used a live audio model with a private database for memory.

## Decision

- **Hearing:** Whisper runs on the PC. It waits for "Hey Jarvis"; speech without the name is dropped there and never sent anywhere, except for a 10-second reply window after it wakes or answers. The best-known ready-made model for this phrase, from openWakeWord, was passed over because its official models are licensed for non-commercial use only. The cost of using Whisper instead is about 0.7 seconds of processing for each thing said nearby, measured on a CI machine.
- **Thinking:** Claude. A small, fast model holds the conversation and a stronger one does research.
- **Speaking:** the browser's own voices.
- **Memory:** Markdown notes in the user's Obsidian vault: one fact per line, one note per routine. The files are read fresh every time, so an edit in Obsidian counts at once.

## Consequences

- Microphone audio never leaves the PC.
- There is a short pause before each answer, and the user can't interrupt by talking over it.
- The user can read, correct and delete everything the assistant knows, with a tool they already have.
- The program writes only in its own folder of the vault. Reading the rest is off by default.
