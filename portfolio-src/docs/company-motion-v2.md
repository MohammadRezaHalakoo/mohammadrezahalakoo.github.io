# My Company motion v2 — an illustrative office loop

Adapt the existing 12-department office on the portfolio route; no new application or dependency. Original vector robots and furniture; no third-party art/code copied. These are decorative characters, not real agent presence.

Primary references reviewed for movement vocabulary:
- [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents): walking between desk and other rooms, work-state cues; do not connect its runtime or expose terminals.
- [Agent Office](https://github.com/ignitrondev/agent-office): team roles, desk-specific visual activity and inter-role transfer.
- [Agent Office Sims](https://github.com/krasovsky22/agent-office-sims): desk-to-meeting-room transit and corridors.
- [Creator demonstration on YouTube](https://www.youtube.com/watch?v=62Rfe1w9NBc): virtual office as an interaction motif, not source of licensed assets or exact replica.
- [CSS Motion Path](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path): route-based motion rather than moving the whole canvas.

Six independent round trips among twelve conceptual departments. Room-door and corridor positions are calculated from rendered geometry with ResizeObserver; each route includes dwell time and returns continuously. The office runs on load, no start/demo button. One discreet accessible pause/resume control persists preference; prefers-reduced-motion disables walking. The static release evidence, 12 room selections, theme, language, and historical source labels remain unchanged. The public route still does not display real agents or private tasks. A private runtime adapter remains separate and not connected.
