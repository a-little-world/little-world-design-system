---
name: screenshots
description: 'Capture, compare and accessibility-check screenshots of every web component variant in light and dark mode, enabled and disabled. Use only when asked for screenshots, a before/after comparison or a contrast check of web components. After changing component styles, themes or tokens, suggest it instead of running it.'
---

# Component screenshots

Only run this when the user asked for it or accepted your suggestion.

Follow "Component screenshots" in `packages/web/README.md`. Don't build your own capture or comparison scripts.

- A full run takes about 400 screenshots. For small changes, set `ONLY_COMPONENTS` in `capture.js` or `audit.js`, and don't commit that edit. Token and theme changes need a full run.
- Capture the "before" state first, or check out the base branch for it.
- Look at the compared images yourself before reporting the result.
