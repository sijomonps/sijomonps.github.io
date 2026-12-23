# Hero · #home

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/home-desktop.jpg) · [Mobile](references/home-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/home-light-desktop.jpg) · [Light mobile](references/home-light-mobile.jpg)

[Hero.tsx](../../app/components/sections/Hero.tsx) holds the content and layer order. [Hero.module.css](../../app/components/sections/Hero.module.css) controls placement and keyframes. The single accessible name comes from the h1’s `aria-label`. Decorative letters, SVGs and scenery stay hidden from screen readers.

## Composition

- `.hero` is an isolated 100svh scene, minimum 620px. `.scene` sits behind the copy and ignores pointer input. `.intro` centers at 39% height. Keep the role and two actions together above the horizon. Social links and the motion toggle sit bottom left. The interactive avatar sits bottom right.
- The [landscapes](../../public/hero) use `backwaters.webp` and `backwaters-portrait.webp` at night and `daybreak.webp` and `daybreak-portrait.webp` in daylight. At aspect ratios up to 4/5, the intro moves to 36%, the name uses 17.5vw, the role breaks and the water shifts from 77.5% to 81%. Update the picture source, CSS and canvas together when moving the horizon. [BackwaterImage](../../app/components/common/BackwaterImage.tsx) prioritizes the hero and offers AVIF and WebP. The [closing scene](contact.md) reuses those files lazily.
- At 640px and 365px the controls tighten. Short landscape uses special rules at 600px and 400px height. Check the menu, avatar and actions before increasing any text sizes.

## Daylight details

The light rules in Hero.module.css switch the greeting to terracotta and the name to deep teal, place the social controls on a pale surface and show a rotating sun. Keep the sun inside the sky so the pause button stops its rays. NightSky draws three ambient kites in daylight and lanterns at night. The kite tail bends with time and the same pointer input moves both kinds of flight. Tap the open sky or lake to launch another. Check the name, avatar cue and menu against the palms in both orientations.

## Name lettering

Only the hero h1 uses [Sijo Backwaters](../../app/fonts/SijoBackwaters.woff2), a local subset of Fraunces Bold Italic with a four-point star in place of the dot over the lowercase i. The original settings are optical size 144, weight 700, SOFT 45 and WONK 1. Keep the [font license](../../public/fonts/Fraunces-OFL.txt) with the site.

- Preserve the mixed case in `nameEntrance`. The font contains only the letters and spaces needed for “Sijomon P S”. If the spelling changes, check glyph coverage as well as the accessible name.
- `.name` uses `min(12vw, 20svh, 228px)`, a line height of 1 and tracking of −0.026em. The last two spans adjust the space before P and S separately. Leave room below the j for its curved tail.
- Portrait screens narrow the comet orbit to 118% of the heading so the star stays on screen. Short landscape switches to `min(13vw, 18svh)`. Check both at the widest point in the comet’s path.

## Motion and small edits

| Change | Where to edit | Keep in sync |
| --- | --- | --- |
| Greeting, role or buttons | `.intro` in Hero | Keep `#works` and the case-sensitive `/Resume.pdf` destination. Check the portrait line break. |
| Name arrival | `nameEntrance` tuples hold letter, x in vw, y in svh, rotation in degrees and arrival order. | Nine spans assemble in 1.06s with 52ms steps. `gleam` sweeps after 1.21s. Keep the nonbreaking spaces before initials and update the accessible name if spelling changes. Each inner `b` handles hover independently. |
| Name on scroll | `scatter`, `lift`, `drift` and `fadeOrbit` in the view timeline block | Preserve the first two time-based animations on each span when adding the scroll animation. Scrolling back to the top must restore the name. |
| Comet | `#name-orbit` in Hero and `.orbit` in CSS | Two SVG trails and a star share one path. Both animations use a 9s cycle, 1.05s delay and the same easing. Change timing together. Keep the bottom of the curve above the role. |
| Lanterns | [NightSky.tsx](../../app/components/sections/NightSky.tsx), `flights` | Each tuple holds horizontal fraction, starting phase, travel seconds and depth. Increase seconds for slower ascent. Keep automatic flights away from the text and moon. |
| Avatar | [HeroAvatar.tsx](../../app/components/sections/HeroAvatar.tsx) and [its CSS](../../app/components/sections/HeroAvatar.module.css) | The beanbag rebounds on landing and settles twice while the cue arrow points. The pause control stops the follow-up motion. The beanbag, standing and walking layers use `seated → leaving → away → returning → seated`. Animation-end handlers advance the state. Keep the return button and reduced-motion shortcut. |

The night canvas reuses one folded-paper sprite. Pointer movement shifts the wind. Tapping open scenery adds a six-second flight and expanding rings, flattened on water. Only four user flights persist. Ignore controls and text, and leave native touch scrolling intact. Keep the animation clock outside React state, drawing at roughly 30fps with a 1.5× pixel ratio cap. The pause button and viewport observer share the paused flag. A hidden tab stops canvas work. Reduced motion hides the canvas and comet and shows the settled title.

**Check** a fresh load, letter hover, a tap on the lake, pause and resume, avatar departure and return, and the transition into Works and back. Repeat on a narrow phone and with reduced motion. The illustrated background and links must work without canvas.
