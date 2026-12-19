---
"@quartz-community/types": minor
---

Browser globals for Quartz 5.6: the `popover` event (`CustomEvent<{ element: HTMLElement }>`, fired when a popover preview is added) and `window.quartzOffline`. Scripts can listen with `document.addEventListener("popover", (e) => setUp(e.detail.element))` without casting.
