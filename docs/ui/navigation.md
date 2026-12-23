# Navigation and avatar guide

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/works-desktop.jpg) · [Mobile](references/highlights-mobile.jpg) · [Mobile picker](references/picker-mobile.jpg) · [Desktop picker](references/picker-desktop.jpg) · [Shared styles](design-system.md) · [Light desktop](references/picker-light-desktop.jpg) · [Light mobile](references/picker-light-mobile.jpg)

## Where to edit

- [sections.ts](../../app/data/sections.ts) defines the order, names, anchor IDs and avatar poses for both navigation controls. Match the order in [page.tsx](../../app/page.tsx). Keep Home first and Contact last. Gallery uses `highlights`. For a text-only change edit `name` and leave the ID and pose intact.
- [Navbar.tsx](../../app/components/common/Navbar.tsx) owns the fixed header, mobile menu, scroll target and current index. The header measures its rendered height, normally 64px below 1024px and 80px above. The current section is the last one whose top has crossed a point 12% of the viewport below the header, capped at 100px. Reaching the page bottom selects Contact.
- Scroll and resize events schedule one measurement per animation frame. A ResizeObserver watches section heights, including changes from filters, project details and the full photo grid. Both the underline and the navigator use that same index. Keep one tracker so a short section like Skills stays in sequence on tall displays.
- [SectionJumpToggle.tsx](../../app/components/common/SectionJumpToggle.tsx) displays the **current** section’s avatar and the **next** destination. Contact returns to Home. The hero keeps its original [interactive beanbag avatar](hero.md). The guide steps aside for the mobile header menu and full-screen readers.
- [The navigation CSS](../../app/components/common/SectionJumpToggle.module.css) sets the bottom safe area, stable button width, progress ring, picker and animations. The fade separates the guide from moving content. [Global CSS](../../app/globals.css) leaves scroll padding for keyboard focus and controls the separate [social rail](../../app/components/common/FixedSocialRail.tsx).

## Header and theme switch

The header stays transparent over Home until its lower edge meets the bottom of the hero. Measure the hero rectangle against the current header height in the existing scroll tracker. The active link changes slightly earlier because its reading position is lower. Keep these two decisions separate. An open mobile menu always uses a solid surface. Check the return trip and a resize while scrolled.

[ThemeToggle](../../app/components/common/ThemeToggle.tsx) sits beside Let’s talk. [Its CSS](../../app/components/common/ThemeToggle.module.css) animates the small landscape. Keep the 44px hit area, keyboard switch semantics and the compact contact arrow at widths up to 350px. The [shared rules](design-system.md#themes) cover persistence and motion.

## Avatar interactions

Tap the sticker or grid badge to open the native Jump to dialog. Its active row has `aria-current="location"`. Select a destination, press Escape, tap the backdrop or use the close button. The label and arrow beside the avatar form one Next button. The ring tracks section position.

The [transparent WebP sheet](../../public/hero/section-guide.webp) has four columns and two rows. The `pose` index starts at zero in the top left. Keep the 400% × 200% background sizing. The actor is keyed by the section ID so its short entrance plays on section changes. Reduced motion keeps the still pose and instant jumps.

| Cell | Section | Detail |
| --- | --- | --- |
| 0 | Works | Types at a laptop |
| 1 | About | Points to himself and nods |
| 2 | Gallery | Camera flashes |
| 3 | Recommendations | A heart rises above a thumbs-up |
| 4 | Skills | A gear turns beside the wrench |
| 5 | Education | Celebrates in a mortarboard |
| 6 | Contact | Sends a paper plane |
| 7 | Home in the picker | Waves |

**Check** the full path from View my work through Back to Home. Test the picker, Escape, focus, a manual reverse scroll, a changed skill filter, the expanded Gallery and both readers. Check 320px, 390px, short landscape, 1024px and wide screens. On small phones keep the full recommendation action above the guide. Keep fixed controls clear of the phone’s bottom inset.

[Avatar generation notes](avatar-art.md)
