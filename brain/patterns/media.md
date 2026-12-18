# Media components

Adapted from the BBC GEL Technical Guides (OGL v3.0, © BBC). See README for attribution. Behaviour is summarised; the code is our own.

## Cards and promos
- The whole card can be clickable, but only one element is the link (the headline). Extend the hit area with a pseudo-element instead of wrapping the card in `<a>`.
- Secondary actions inside a card (save, share) are separate buttons, reachable by keyboard after the main link.
- Headline first in the DOM, even if the image appears first visually.

## Carousels
- Avoid them when a grid will do. If used: visible previous and next buttons, no autoplay (or a pause button if it must), slides hidden from assistive tech when off-screen, and an announcement of position ("3 of 8").
- Swipe on touch, buttons for everyone.

## Video controls
- Real buttons for play, pause, mute, captions and full screen, each with an accessible name that reflects its state.
- Captions on by default where speech carries meaning. Never autoplay with sound.

## Share tools
- A single "Share" button that opens the platform share sheet where supported; a short list otherwise. Each link says where it goes.
