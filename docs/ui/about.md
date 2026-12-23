# About me · #about

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/about-desktop.jpg) · [Mobile](references/about-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/about-light-desktop.jpg) · [Light mobile](references/about-light-mobile.jpg)

[About.tsx](../../app/components/sections/About.tsx) contains the three story paragraphs, the contact link and `PhotoStack`. [About.module.css](../../app/components/sections/About.module.css) builds the taped photo collage with layered frames, rotations, paper borders and gold SVG strokes.

- For a wording change edit the relevant paragraph only. Keep the short `strong` highlights, three separate right-side reveals and the final `#contact` link. The reading column is capped at 51ch.
- The main portrait uses `/avatar.jpg`. The smaller frames use `/higlight/Editing.webp` and `/higlight/Drawing.webp`. Update the alt text and dimensions for replacements. These photos can also appear in the Gallery. The responsive portrait also supplies the profile image in search metadata. Keep it square.
- The wide layout is capped at 1210px. It uses two 46% columns before narrowing at 1099px. At 800px and below the title, photos and story stack in a single column. Keep the photo container’s proportions so tape and SVG accents remain aligned.
- The stack observes its own position. Keep the bottom padding after the contact link so it can scroll above the [avatar guide](navigation.md).

The [artist](avatar-art.md#in-section-artwork) occupies 37% of the collage width at the upper right. Three small nods follow the pencil strokes. Position the gold curl between the sketchpad and the editing photo. Scope the larger SVG animations to direct children of the stack so the small pencil strokes keep their own timing.

**Check** the edges of the tilted photos at 320px, the 800px layout change, the end of the story and the Let’s talk link. Scroll back up to check replay.
