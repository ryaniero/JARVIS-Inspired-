# Design system: a heads-up display

JARVIS looks like a head-up display because it behaves like one: it sits beside your work, stays quiet, and lights up when it needs you. The interface is dark only.

## Colour

| Role | Colour | Used for |
|---|---|---|
| Canvas | `#020712` to `#0A0A0F` | The screen behind everything |
| Panel | `#111827` at 62% | Conversation cards, lists, the sidebar |
| Accent | `#06B6D4` and `#00FFFF` | The core and head, the dial, active tabs, buttons, finished actions |
| Secondary | `#0891B2` | Borders, dividers, the grid |
| Attention | `#F59E0B` | An action waiting for your OK, or a result that couldn't be confirmed |
| Critical | `#EF4444` | Errors and failed actions |

## Rules

1. **Warm colours mean something.** Amber appears only when you need to look or decide, and red only when something failed. Success is cyan, not green, so it never competes with them.
2. **Opacity makes the depth.** Panels, selected states and grid lines are the same few colours at low alpha, such as `rgba(6, 182, 212, 0.15)`. There are no grey shadows.
3. **The dial tells the truth.** Its cyan arc follows the real sound level. When an action is waiting, the whole dial turns amber, so you notice from across the room.
4. **Colour is never the only signal.** Every state is also written out: "Done", "Waiting for you", "Asked for, not confirmed".
5. **It stays readable.** Text has a contrast of at least 4.5 to 1 on its panel. The lowest pair is red status text, at 4.7.

Type is Overpass, drawn from highway signs, which are also read at a glance.
