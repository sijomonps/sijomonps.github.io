# Gallery · #highlights

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/highlights-desktop.jpg) · [Mobile](references/highlights-mobile.jpg) · [Shared styles](design-system.md)

[Experience.tsx](../../app/components/sections/Experience.tsx) owns the photo wall and grid. [Gallery.module.css](../../app/components/sections/Gallery.module.css) styles both and the [HighlightModal viewer](../../app/components/sections/HighlightModal.tsx). Keep the `#experience` alias for older links.

## Add a photo

1. Save the original in [public/higlight](../../public/higlight). The spelling `higlight` is intentional in paths. Use WebP, JPEG or PNG and keep file extensions lowercase.
2. Add a tuple to `photos` in [highlights.ts](../../app/data/highlights.ts) with the exact filename, meaningful description, displayed pixel width and height. Use dimensions after orientation. The ratio reserves space before the image loads. The description doubles as alt text.
3. Restart dev or rebuild. `photoSource` uses WebP originals directly and a generated `.full.webp` for other formats. The build creates 96px and 192px square thumbnails for the filmstrip.
4. Check the new photo in both layouts and the viewer. The count and navigation come from the array. Moving a tuple affects its row and viewer position.

## Interaction

The default wall interleaves photos across two rows. It switches to three at 700px or below and on portrait screens up to 1100px wide. Keep the component query and CSS row heights aligned. Alternating directions use real horizontal scroll containers. The animation pauses offscreen, during viewing and under reduced motion. Preserve mouse drag, native touch scrolling, pause and the All photos grid.

**Check** a portrait and landscape photo, drag versus click, grid switching and the certificates link. The dialog should support swipe, arrow keys, Home, End, thumbnail selection and Escape. The page behind it should stay still and regain scrolling when the dialog closes.
