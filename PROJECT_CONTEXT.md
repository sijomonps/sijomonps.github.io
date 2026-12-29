# Portfolio UI map

The portfolio has a scrolling homepage and a [Marian Research Portal story](docs/ui/works.md#marian-research-portal-story). Start with the row that matches the request. Each guide links to the component, styles, data and desktop and phone references for both themes. A text or URL change usually needs just one source file.

| Section in page order | Guide | First place to edit |
| --- | --- | --- |
| Light and dark modes | [Theme rules](docs/ui/design-system.md#themes) | [ThemeToggle.tsx](app/components/common/ThemeToggle.tsx) |
| Header, mobile menu, Next and avatar | [Navigation](docs/ui/navigation.md) | [sections.ts](app/data/sections.ts) |
| Hero · `#home` | [Backwaters, name, lanterns, kites and avatar](docs/ui/hero.md) | [Hero.tsx](app/components/sections/Hero.tsx) |
| My Works · `#works` | [Project cards and swipe rail](docs/ui/works.md) | [project.ts](app/data/project.ts) |
| About me · `#about` | [Story and photos](docs/ui/about.md) | [About.tsx](app/components/sections/About.tsx) |
| Gallery · `#highlights` | [Photo wall and viewer](docs/ui/gallery.md) | [highlights.ts](app/data/highlights.ts) |
| What people say · `#recommendations` | [Quotes, portraits and reader](docs/ui/recommendations.md) | [recommendations.ts](app/data/recommendations.ts) |
| Technical skills · `#skills` | [Filters and icon grid](docs/ui/skills.md) | [MySkills.tsx](app/components/sections/MySkills.tsx) |
| Education · `#education` | [Timeline and plane](docs/ui/education.md) | [CourseTimeline.tsx](app/components/education/CourseTimeline.tsx) |
| Let’s connect · `#contact` | [Contact links and closing scene](docs/ui/contact.md) | [Contact.tsx](app/components/sections/Contact.tsx) |

## For a small change

1. Identify the exact string, data entry, CSS selector or timing in the section guide. Check the [shared design rules](docs/ui/design-system.md) for cross-section changes.
2. Compare the current screen to its reference. Preserve everything outside the requested change. If the screenshot and code disagree, verify in the browser before editing.
3. Test the behavior described under **Check** in that guide. Update the guide if the design changes.

For example, to change only Axess’s destination, find `id: 'axess'` in the project data and edit `liveUrl`. Both the title and screenshot read it. Keep the card number, tint and layout.

## Page boundaries

[app/page.tsx](app/page.tsx) composes the sections, analytics and profile JSON-LD. [app/layout.tsx](app/layout.tsx) loads fonts and reads [shared metadata](app/data/site.ts). See [images and search](README.md#images-and-search) for the favicon, link artwork and cache. Keep identity and social changes consistent across these files. The private `/f` area has its own UI. See [README](README.md) for setup and publishing.

The [previous architecture notes](docs/archive/PROJECT_CONTEXT-legacy.md), [Telemetry experiment](telemetry-state-DESIGN.md) and [dated audit](AUDIT_REPORT.md) are historical references. The section guides describe the current public design.
