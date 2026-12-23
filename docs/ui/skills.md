# Technical skills · #skills

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/skills-desktop.jpg) · [Mobile](references/skills-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/skills-light-desktop.jpg) · [Light mobile](references/skills-light-mobile.jpg)

[MySkills.tsx](../../app/components/sections/MySkills.tsx) contains `skillsByCategory`. [Skills.module.css](../../app/components/sections/Skills.module.css) keeps the list compact with a single pair of horizontal rules, a gold selection underline and colored icons above short labels.

- To add a skill, import its React Icons component and add `{ name, icon, color }` to the right category. Use a unique label and a brand color that stays visible on black. For monochrome logos use `var(--foreground)`. The light list mixes brand colors with dark ink to keep pale icons visible.
- The four categories are Frontend, Backend, Databases and Cloud & tools. All and the filter labels are derived from the array. Change the data once. Keep `aria-pressed` on each filter and `aria-controls="skill-list"`.
- The centered flex list uses `--columns` to fit 13 items per row at 1200px and up, 9 at 1024–1199px, 7 at 701–1023px and 5 below that. Icons shrink from 30px to 25px on phones. The list minimum height limits layout shifts when changing filters.
- The selected index keys the list so switching categories replays the cascade. Each item supplies `--brand` for color and `--i` equal to its index times 0.55 for timing.

The [rocket](avatar-art.md#in-section-artwork) launches beside the title, banks twice and leaves a short flickering exhaust trail. Changing the selected category replays the boost and hover. The mobile heading and rocket share a row above the filters. Keep the exhaust clear of the last letter.

**Check** each filter and All by keyboard and touch. Verify long labels and filter spacing at 320px. Keep the last row centered and check the gap before Education.
