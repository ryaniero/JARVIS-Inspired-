# ADR-002: Keep a quote only if code finds it on the page

**Status:** accepted, December 2026

## Context

Language models can cite a real page for something it doesn't say. Asking the same model to double-check repeats the weakness.

## Decision

Research runs in stages: plan, search, read, collect evidence, look again where evidence is thin, write, check. The model hands over each piece of evidence as a claim plus the exact words that support it. Code then looks for those words in the saved text of the page. If they aren't there, the evidence is dropped before the report is written.

The model cites evidence by number while writing. Code turns those numbers into sources, removes any that point at nothing, and lists sentences with no source and figures that don't appear in their cited evidence.

## Consequences

- An invented quote can't reach a report.
- A real quote can still be wrong, or used out of context. Each report says that a match shows the page says it, not that it is true.
- Pages that show text only with JavaScript, or behind a login, give no evidence.
- Each stage is saved, so a job interrupted by a restart continues without paying for the same pages twice.
