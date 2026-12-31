# ADR-005: Two brains, with private notes held back from the free one

**Status:** accepted, 30 December 2026

## Context

Claude needs credit bought in advance, so nobody can try the assistant for nothing. Gemini has a free tier and a live voice model that hears and speaks directly. But on that tier Google may use what it is sent, and people may read some of it. An assistant that knows its user's family and work shouldn't send that by default.

Google's terms also forbid apps from collecting the links its search returns, which is exactly what a cited research report does.

## Decision

- Gemini and Claude sit behind the same interface. The conversation, the tools and the approval gate don't know which one is answering.
- With Gemini, the tools that read memories, notes, reminders and window titles don't exist unless the user turns them on. A prompt asking the model to be discreet would be weaker: it can't leak what it was never given.
- Changing the brain starts a new conversation, so what one service was told isn't passed to the other.
- Live voice is sent one utterance at a time, after the name is heard on the PC or as a reply to an answer. Silence and background talk are not streamed.
- Research reports always use Claude.

## Consequences

- It can be tried for nothing. The free limits vary and aren't published, so a model that runs out rests and the next is tried. If live voice runs out, speech recognition on the PC takes over in the same exchange.
- If the connection fails after a tool has run, the request is not tried again another way. Doing something twice is worse than saying it failed.
- The live model can call a tool before the program has seen that it searched the web. So searching is a separate request with no tools of its own, and its answer counts as outside text.
- Two services means two sets of limits, errors and terms to keep up with. Model names change quickly too: a live model that recent guides still recommend was due to be shut down before this was built.
