# Motion

**MO-01 Motion explains, it doesn't decorate.** Use it to show where something came from, where it went, or that something changed. *Source:* Material motion; Apple HIG.

**MO-02 Fast and quiet in tools.** 150ms for small state changes, 200 to 250ms for panels and dialogs, ease `cubic-bezier(.2,.7,.2,1)`. Nothing over 400ms in Dense mode.

**MO-03 One playful moment per flow.** A considered transition on the hero, a success moment, a page change. Loud mode only. *Source:* Constitution P10.

**MO-04 Reduced motion means no motion.** Replace movement with instant changes or short fades. Never parallax, autoplay or scroll-jacking for reduced-motion users. *Source:* WCAG 2.3.3.

**MO-05 No bounce or elastic easing in product UI.** It reads as cheap and slows people down.

**MO-06 Never move what someone is about to click.** Layout shift after load is a bug.
