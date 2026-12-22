# My Works · #works

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/works-desktop.jpg) · [Mobile](references/works-mobile.jpg) · [Shared styles](design-system.md)

[project.ts](../../app/data/project.ts) supplies the ordered records. [Projects.tsx](../../app/components/sections/Projects.tsx) renders the heading, controls, horizontal rail and footer. [Projects.module.css](../../app/components/sections/Projects.module.css) controls the full-card colors, preview window and entrance.

## Add or edit a project

1. For a new project, add the original preview to [public/projects](../../public/projects). Use a sharp, centered screenshot with a safe 16:10 crop. Match the exact filename in `image`, starting with `/projects/`.
2. Insert a record at the requested array position with a stable unique `id`, two-digit `number`, `title`, `category`, `description`, ordered `technologies`, `image` and `liveUrl`. Include `githubUrl` only for a public source link. Renumber later entries when reordering. Keep at least one card.
3. For a tint, add `.card[data-project="the-id"] { --tone: #388064; }` beside the other overrides and choose a color from that project. The gradient runs behind both image and text. The fallback is `#46577b`.
4. Restart dev or build. [ResponsiveImage](../../app/components/common/ResponsiveImage.tsx) uses 320, 448, 640 and 896px WebP variants. MarianResearch uses a separate original-image branch. Check both live links and the expanded technology list.

## Keep the rail stable

Three cards fit at 1100px and above, two at 760–1099px and one with a hint of the next on phones. Keep one native scroll-snap row. `measure` reads card spacing and scroll width to update progress and arrow availability. The stack initially shows two or three technologies depending on combined label length.

The heading and rail have separate stationary observers. The pre-entry `--start` value and the first card keyframe must match. Retain the scripting, focus and reduced-motion conditions. This prevents a one-frame flash of settled cards when entering from the hero.

**Check** slow and fast scroll in both directions, the hero link, swipe, arrows, Home and End, expanding a long stack and the last card’s counter. Check that the floating jump control leaves the links clear.
