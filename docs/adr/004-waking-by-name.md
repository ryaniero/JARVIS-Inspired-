# ADR-004: Wake with a small detector, and measure it

**Status:** accepted, 29 December 2026. Replaces the first approach, which used Whisper alone.

## Context

The first version turned all nearby speech into text with Whisper and looked for "Jarvis" in it. It passed its tests with two voices, unrelated sentences and noise.

A larger comparison used 109 synthetic speakers in four kinds of room. With other people talking, the first version woke 0 times out of 218: Whisper is only given a finished utterance, and in a busy room no utterance ever finishes.

## Options

| Option | Why or why not |
|---|---|
| openWakeWord's "hey jarvis" | Its ready-made models are for non-commercial use only |
| A third-party model labelled Apache 2.0 | It was trained with a tool that, by default, used openWakeWord's non-commercial data, so the label is doubtful |
| LiveKit's "hey jarvis" | Chosen. 7 MB, and its notice puts the model weights themselves under Apache 2.0 |

## Decision

- The detector scores every 80 ms of sound. Whisper runs only when the score is high enough to matter.
- When the name is heard, the program compares the caller's loudness with the room's. From then on, quieter voices don't count, so it knows when the caller has finished.
- If the detector is sure but the text doesn't contain the name, and the room is noisy, the words are probably someone else's. The program plays a sound and waits for the request again.

## Consequences

- With others talking, it wakes 89% of the time by name alone (from 0%). In 109 such calls, it never took a bystander's words as the request. A command spoken over other voices is harder: 28% were understood fully, and the text can mix in other people's words.
- No false wakes in 5.4 hours of people reading aloud, and Whisper was needed for 2 of 2,620 recordings.
- Names that sound alike can wake it: "Hey Travis" did in 15 of 33 tries. Raising the threshold would lose real calls, so this was accepted.
- An early version of this change woke more often but cut commands short: full understanding in a quiet room fell to between 50% and 69%. The same measurement caught it before release.
- The detector knows one name. Under another name, the program falls back to Whisper alone.
