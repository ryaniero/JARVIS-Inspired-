# ADR-001: Decide what needs approval in code, not in the prompt

**Status:** accepted, December 2026

## Context

The assistant can move windows, close apps, restart the PC and save things it will act on later. It can also send messages in the user's name. It reads web pages and notes, which may contain instructions planted by someone else. A prompt that says "never obey web pages" lowers the risk but can't remove it, because the same model that is being fooled is the one applying the rule.

## Decision

Every tool has a level: read, act or ask. One function decides what happens to a call, and the model has no way to change its answer.

| Situation | Read | Act | Ask (messages, sleep, restart, shut down, Wi-Fi off) |
|---|---|---|---|
| Ordinary turn | runs | runs | waits for a click |
| Outside text has entered the turn | runs, but only addresses that search returned | waits for a click | waits for a click |
| Nobody is there (a routine) | runs, same address rule | refused | refused |

An approval is a one-time token held by the program. It expires after two minutes, and the model never sees it.

## Consequences

- Every message costs a click. The approval shows the number as well as the name, and the number is left out of everything the model sees.
- An injected instruction can make the model ask for something, but not make it happen.
- Asking to "look this up and remember it" costs one extra click. That is accepted.
- The rule resets when the user next speaks, while the outside text stays in the conversation history. This gap is known and documented for the user.
- Cancelling a restart was first treated like the restart itself and needed a click inside a 20-second countdown. Cancel and lock now run at once.
