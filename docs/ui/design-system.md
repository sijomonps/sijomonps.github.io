# Shared portfolio design

[Section map](../../PROJECT_CONTEXT.md) · [Desktop opening](references/home-desktop.jpg) · [Mobile opening](references/home-mobile.jpg)

The Kerala backwaters open and close the page at dusk or in daylight. Use the existing section’s CSS Module for local changes. The header and floating controls also use Tailwind utilities.

## Themes

Dark is the default. The inline script in [layout.tsx](../../app/layout.tsx) reads `portfolio-theme` before paint. [ThemeToggle](../../app/components/common/ThemeToggle.tsx) updates the root `data-theme`, the Tailwind `dark` class, the browser theme color and storage. The switch still works for this page when storage is blocked. Use `useLightTheme()` for artwork that changes with the theme. For styling, scope overrides to `:global([data-theme="light"]) .localClass` in the owning module.

In [daylight](references/home-light-desktop.jpg), use the warm background `#faf9f3`, ink `#103641`, muted text `#49636b` and terracotta `#a54421` from [globals.css](../../app/globals.css). Local `--paper` and `--gold` map to `--foreground` and `--accent` for text and strokes. Verify text on filled buttons separately, including hover, focus and disabled states. Match the [phone composition](references/home-light-mobile.jpg) and keep the same content, order and controls in both themes.

The switch reveals the new view from its center where the View Transition API is available. Reduced motion uses an instant change. Check both directions while scrolled, reload with light selected and verify that the [personal area](../../app/f/README.md) shares the preference.

## Type, color and spacing

| Element | Existing treatment |
| --- | --- |
| Foundation | [globals.css](../../app/globals.css) sets `--background: #09090b`, `--foreground: #f4f4f5`, dark controls and a faint 56px grid behind the page. Most sections cover the grid. |
| Display | [layout.tsx](../../app/layout.tsx) loads Bebas Neue 400 as `--font-display`. Headings use tight leading and fluid sizes. The only h1 is the [hero name](hero.md#name-lettering), which uses its own local Sijo Backwaters bold italic font. Keep h2s for sections. |
| Handwriting | Caveat 600 via `--font-hand`, usually gold `#ffdb9f`. One short word, greeting or caption. Reuse the neighboring hand-drawn SVG strokes. |
| Reading | Plus Jakarta Sans via `--font-body`, near-white text, muted gray secondary labels. Use existing local sizes, usually 14–20px for body copy. |
| Controls | Rounded links and circular icon buttons, fine translucent borders, visible focus and accessible names. Match the local hover treatment. |
| Alignment | Works, Gallery and Skills share the wide-screen inset `max(7.5vw, 104px, (100vw - 1350px) / 2)`. The hero uses `clamp(24px, 5vw, 100px)`. Keep section-specific mobile overrides. |

Dark mode sets the baseline. Most sections define `--gold` and `--paper` locally. Paper is typically `#fffaf1`, with `#fffaf0` in the hero. A change to one section’s accent belongs in that module. Preserve `clamp()`, `svh`, safe-area spacing and local breakpoints. The fixed header occupies 80px from 1024px up and 64px below.

## Motion and structure

[AnimatedText.tsx](../../app/components/common/AnimatedText.tsx) observes a stationary wrapper and animates its child using [AnimatedText.module.css](../../app/components/common/AnimatedText.module.css). It replays on re-entry. Use `title` for a folding heading, default `rise` for copy, `left` or `right` for directional entry, and `pop` for scale. For a stagger, put `data-cascade` on the list and `--i` on each child. The delay is 100ms plus 48ms per index.

Keep scroll-linked motion inside feature checks. Keep the settled state readable without motion. Test `prefers-reduced-motion: reduce` and retain manual controls for autoplay. Avoid attaching a second entrance to an already animated element. When combining transforms, use separate wrappers. In CSS Modules keep keyframe names directly in animation declarations so the compiler scopes them correctly.

[Full-body avatars](avatar-art.md#in-section-artwork) belong inside each section after the hero. Use the shared SceneAvatar component and keep section-specific spacing in the owning module. The fixed [navigation guide](navigation.md) has separate artwork and behavior.

## Images and verification

- Store originals under [public](../../public). Paths are case sensitive. The [image script](../../scripts/prepare-portfolio-images.mjs) runs before dev and build. It writes size variants to `public/optimized/images/` and a manifest to `lib/images.generated.json`. Both outputs are ignored. Keep originals in source control and restart dev after adding or replacing one. Pass the original path and a fallback display size to [ResponsiveImage](../../app/components/common/ResponsiveImage.tsx). The [image helpers](../../lib/portfolioImages.ts) resolve the generated URLs. See [search and caching](../../README.md#images-and-search) for publishing details.
- Check the specific section’s interactions, keyboard focus and scrolling in both directions. Compare 1440×900 and 390×844. Include 320px for dense controls, a tablet near the relevant breakpoint and short landscape for the hero.
- Run `npm run lint`, `npm run build` and `git diff --check`. Check the exported site for broken images, shifted text, clipped focus rings and horizontal page overflow. See [local commands](../../hlp.md).
- The [reference screenshots](references) use Chrome at 1×, with the menu closed, the default selection and loaded fonts. Mobile About uses 390×1040 and Education uses 390×900 to include the entire section. Capture the same viewport after entrances settle, with controls visible. Moving objects and photos can change position. Refresh only affected images after an intentional visual change. These files stay outside the deployed site.
