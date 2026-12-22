# Navigation and floating controls

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/home-desktop.jpg) · [Mobile](references/home-mobile.jpg) · [Shared styles](design-system.md)

[Navbar.tsx](../../app/components/common/Navbar.tsx) owns the handwritten home link, desktop navigation, contact action, private area link and mobile menu. [SectionJumpToggle.tsx](../../app/components/common/SectionJumpToggle.tsx) owns next-section navigation, its menu and return to home. [FixedSocialRail.tsx](../../app/components/common/FixedSocialRail.tsx) holds the floating social shortcuts.

- Keep `navItems`, `sections`, the section IDs and [page order](../../app/page.tsx) aligned. The jump list starts with Home. Gallery uses `highlights`. Changing a visible label rarely requires renaming the anchor.
- Desktop navigation begins at 1024px. The header scroll offset changes from 64px to 80px. The header’s `data-section` is empty over the hero. At the bottom it identifies Contact. Preserve the smooth-scroll preference check.
- [Global selectors](../../app/globals.css) rely on the header, main and floating elements being siblings in that order. The hero already has its own social row. Works, About and Gallery use `data-works-footer-visible`, `data-about-reading` and `data-gallery-end` to leave room for reading and controls.
- Recommendations through Contact have `data-avoid-jump`. The jump control observes their direct child divs in the bottom 78px of the viewport. Changing those wrappers can cover a button or hide the shortcut. Check the [compact Skills layout](references/skills-desktop.jpg) when changing this logic.

**Check** keyboard access, mobile menu opening and closing, direct anchors, the active desktop underline, final return to Home and floating controls while scrolling slowly. Every visible link must be clickable at its center.
