# Gallery · #highlights

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/highlights-desktop.jpg) · [Mobile](references/highlights-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/highlights-light-desktop.jpg) · [Light mobile](references/highlights-light-mobile.jpg)

[Experience.tsx](../../app/components/sections/Experience.tsx) owns the photo wall and grid. [Gallery.module.css](../../app/components/sections/Gallery.module.css) styles both and the [HighlightModal viewer](../../app/components/sections/HighlightModal.tsx). Keep the `#experience` alias for older links.

## Add a photo

1. Save the original in [public/higlight](../../public/higlight). The spelling `higlight` is intentional in paths. Use WebP, JPEG or PNG and keep file extensions lowercase.
2. Add a tuple to `photos` in [highlights.ts](../../app/data/highlights.ts) with the exact filename, meaningful description, displayed pixel width and height. Use dimensions after orientation. The ratio reserves space before the image loads. The description doubles as alt text.
3. Restart dev or rebuild. The wall, filmstrip and viewer share responsive WebP files up to 1200px wide. The strip crops with CSS. Only the active viewer photo loads eagerly. Verify a portrait and a landscape in each layout.
4. Check the new photo in both layouts and the viewer. The count and navigation come from the array. Moving a tuple affects its row and viewer position.

## Google Images

The [sitemap](../../app/sitemap.ts) and [homepage structured data](../../app/page.tsx) read the same photo list. Keep the wall’s image elements in the initial HTML so crawlers can find them without opening the grid or viewer. The largest WebP in each photo’s `srcset` should also appear in `out/sitemap.xml` and the `ImageGallery` data after a build. The description supplies the image caption. Keep the profile portrait as the primary image and social preview.

## Interaction

The default wall interleaves photos across two rows. It switches to three at 700px or below and on portrait screens up to 1100px wide. Keep the component query and CSS row heights aligned. Alternating directions use real horizontal scroll containers. The animation pauses offscreen, during viewing and under reduced motion. Preserve mouse drag, native touch scrolling, pause and the All photos grid.

The [photographer](avatar-art.md#in-section-artwork) leans in and takes two shots above the photos. Switching between the wall and grid replays the action. Phone rows use 16.7svh with a 110px minimum. Short phones up to 750px tall use 88–125px rows to leave room for the photographer and footer. Keep the mobile controls in the top row and reserve space beside the subtitle.

**Check** a portrait and landscape photo, drag versus click, grid switching and the certificates link. The dialog should support swipe, arrow keys, Home, End, thumbnail selection and Escape. The page behind it should stay still and regain scrolling when the dialog closes.
