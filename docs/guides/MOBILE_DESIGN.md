# Mobile Design

Start with the smallest supported screen and the main task. Add space, columns and secondary controls as the content allows. Follow an explicit desktop-first assignment when one is given.

## Mobile-first web design

- Put essential content and actions first in the HTML. Keep reading and keyboard order logical when the layout changes.
- Use the device-width viewport and allow zoom. Start with fluid widths, flexible media and wrapping layouts. Add a breakpoint when content stops fitting or has room for a better layout. A wrapping Flexbox row can do this without a media query.
- Support portrait and landscape. Keep controls clear of cutouts, browser bars and the on-screen keyboard. For edge-to-edge or fixed controls, account for safe-area insets in addition to normal spacing.
- Aim for a **48 × 48 CSS pixel hit area** for standalone touch controls. Measure the clickable area, including an associated label. A small switch can have a large label. Leave space between actions and keep frequent controls within reach. This is a project design target.
- Make every action available without hover. Preserve scrolling, pinch zoom and keyboard operation. Give immediate visual feedback for focus, activation, loading and errors. Keep labels visible and choose appropriate input types.
- Keep text readable when enlarged and respect reduced-motion preferences. Provide useful alternatives for images and media. Avoid downloading large offscreen media before the main task is usable.

## Games and sustained interaction

- Keep the heads-up display readable and important controls within thumb reach. Scope gesture handling to the play surface so the rest of the page retains normal browser behavior.
- Treat haptics as optional feedback. Pair them with visible or audible cues and let players turn them off.
- Prioritize battery efficiency, thermal management and stable frame pacing. Pause unnecessary work when the page is hidden. Test a sustained session on real hardware.

## Acceptance criteria

1. Check important pages and states at 320 CSS pixels, a typical phone width, landscape and a wider layout. Rotate while using the page. Verify that content reflows without clipping, unintended horizontal scrolling or lost state.
2. Measure hit areas and test taps, keyboard focus, text enlargement and forms. Record exceptions to the 48-pixel target and why they are appropriate.
3. On real supported devices, verify touch accuracy, safe areas, orientation changes and on-screen keyboard behavior. For games, also check frame pacing and sustained performance.
4. Record the device, browser, viewport, scenario and outcome. Separate emulation results from physical-device evidence. Mark checks that could not run as unverified. Apply the [web quality requirements](frontend-best-practices.md#engineering-and-above) alongside these checks.
