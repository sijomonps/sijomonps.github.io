# My Works · #works

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/works-desktop.jpg) · [Mobile](references/works-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/works-light-desktop.jpg) · [Light mobile](references/works-light-mobile.jpg)

[project.ts](../../app/data/project.ts) supplies the ordered records. [Projects.tsx](../../app/components/sections/Projects.tsx) renders the heading, controls, horizontal rail and footer. [Projects.module.css](../../app/components/sections/Projects.module.css) controls the full-card colors, preview window and entrance.

The introduction highlights “Real client work.” in the theme accent. “Every site here is live.” sits beside it on desktop and below it on phones. The words arrive in sequence before the SVG draws an underline and three accent strokes. The green dot pulses three times. Reduced motion shows the complete line immediately. Keep the text readable without animation. Check each destination when adding or replacing work so the statement stays accurate.

## Add or edit a project

1. For a new project, add the original preview to [public/projects](../../public/projects). Use a sharp, centered screenshot with a safe 16:10 crop. Match the exact filename in `image`, starting with `/projects/`.
2. Insert a record at the requested array position with a stable unique `id`, two-digit `number`, `title`, `category`, `description`, ordered `technologies`, `image`, descriptive `imageAlt` and `liveUrl`. Include `githubUrl` only for a public source link. Renumber later entries when reordering. Keep at least one card.
3. For a tint, add `.card[data-project="the-id"] { --tone: #388064; }` beside the other overrides and choose a color from that project. The gradient runs behind both image and text. Light mode mixes the same tone with white at the image and warm paper near the details. The fallback is `#46577b`.
4. Restart dev or build. [ResponsiveImage](../../app/components/common/ResponsiveImage.tsx) serves WebP previews up to 1200px wide. MarianResearch keeps its natural proportions. The card ID also anchors its search record. [Profile data](../../app/page.tsx) and the [image sitemap](../../app/sitemap.ts) read the same project records. Check both live links and the expanded technology list.

## Keep the rail stable

Three cards fit at 1100px and above, two at 760–1099px and one with a hint of the next on phones. Keep one native scroll-snap row. `measure` reads card spacing and scroll width to update progress and arrow availability. The stack initially shows two or three technologies depending on combined label length.

The heading and rail have separate stationary observers. The pre-entry `--start` value and the first card keyframe must match. A directly linked card such as `#axess` fades in at its final position so the header stays clear. Retain the scripting, focus and reduced-motion conditions. This prevents a one-frame flash of settled cards when entering from the hero.

The [presenter](avatar-art.md#in-section-artwork) drops onto the rail, switches poses at touchdown and leans toward the cards twice. A new first visible project replays the hop and pointing motion. The avatar uses 25vw on phones with an 86–120px range. Keep the 5px rail padding in sync with the shoe position. On phones the subtitle leaves room below the arrows. The drawn pointer appears from 1000px.

**Check** slow and fast scroll in both directions, the hero link, swipe, arrows, Home and End, expanding a long stack and the last card’s counter. Check that the floating jump control leaves the links clear.

## Marian Research Portal story

[Desktop](references/marian-desktop.jpg) · [Phone](references/marian-mobile.jpg) · [Light desktop](references/marian-light-desktop.jpg) · [Light phone](references/marian-light-mobile.jpg)

The MarianResearch preview and title open the live portal. The separate `storyUrl` link leads to the [project story](../../app/marian-college-kuttikkanam/page.tsx). [Its styles](../../app/marian-college-kuttikkanam/story.module.css) pair the text with a taped photograph on desktop and stack them on phones. The page uses the shared theme switch. Keep the quote sourced from the original recommendation.

[marian.ts](../../app/data/marian.ts) selects photos by filename from the public gallery. Edit descriptions in [highlights.ts](../../app/data/highlights.ts) so alt text, captions and structured data stay aligned. Only include photos with a verified connection to the story. Check the canonical link, sitemap, theme, images, live portal link and both return links after edits.
