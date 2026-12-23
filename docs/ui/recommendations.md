# What people say · #recommendations

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/recommendations-desktop.jpg) · [Mobile](references/recommendations-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/recommendations-light-desktop.jpg) · [Light mobile](references/recommendations-light-mobile.jpg)

[Recommendations.tsx](../../app/components/sections/Recommendations.tsx) presents one quote at a time with a portrait selector and full-text dialog. [Recommendations.module.css](../../app/components/sections/Recommendations.module.css) provides the centered composition, dark violet light, gold underline and progress ring.

## Edit a recommendation

- Edit [recommendations.ts](../../app/data/recommendations.ts). Keep a unique `id`, the person’s `name`, `role`, `institution`, `date`, `previewText`, `fullText` and `avatar`. Preserve their words and punctuation. Choose a short verbatim excerpt for the preview. The component adds quotation marks.
- The preview displays the part of `role` before ` | `. The dialog shows the complete role, institution, original paragraph breaks and date.
- Use an actual square WebP portrait in [public/recommendations](../../public/recommendations/README.md). The browser selects a generated portrait for the rendered size and screen density. The name on the surrounding button supplies its accessible label.
- All figures share a grid cell. Inactive figures reserve the height of the longest preview to prevent the controls from jumping. Check the longest quote before changing font size. Keep the text within 26em. At 700px and below the type and portrait controls shrink.

## Motion

The active portrait’s SVG circle runs for 12 seconds. Its `onAnimationEnd` advances to the next quote. Change the CSS duration to adjust reading time. Keep the single timer. The ring pauses on mouse hover, when the section is less than 22% visible and after manual selection. Opening the reader pauses autoplay. Reduced motion uses manual selection.

The [listening avatar](avatar-art.md#in-section-artwork) sits on golden quotation marks beside the heading. The active recommendation index replays a lean, a thumbs-up and floating hearts. The figure uses 22vw on phones and 86–154px above 700px. Only the decorative figure changes pose. The four reviewer portraits stay tied to their records. Keep the title and avatar on one line and the reader action above the guide on short phones.

**Check** arrow buttons, portrait selection, keyboard arrows in the group, swipe, pause and resume. Open a long recommendation and close with Escape. If adding a fifth portrait, first check the combined control width at 320px and allow wrapping if needed.
