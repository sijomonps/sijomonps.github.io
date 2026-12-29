# Sijomon P S Portfolio

This repository contains my personal portfolio website built with Next.js and Tailwind CSS. It highlights my profile, skills, education, certifications, projects, and contact information.

## Editing the portfolio

Start with the [section map](PROJECT_CONTEXT.md). Each guide includes a desktop and mobile screenshot, the files to edit, and checks for that section. See the [design system](docs/ui/design-system.md) for fonts, spacing, motion and assets.

## Live Site

https://sijomonps.github.io/

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- CSS Modules, Framer Motion and React Icons

## Local Development

Use Node.js 20.9 or newer.

1. Install dependencies
	npm ci

2. Run development server
	npm run dev

3. Build project
	npm run build

## GitHub Pages Deployment

This project uses **GitHub Actions** for automated static deployment to GitHub Pages:

- `output: "export"` enabled in `next.config.ts`
- `npm run dev` and `npm run build` generate responsive WebP and AVIF assets in `public/optimized/images/`
- Deployment triggers automatically on every push to `main` branch via `.github/workflows/deploy.yml`

### GitHub Repository Setup (One-time):
1. Go to repository Settings > Pages on GitHub.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.

## Images and search

- [Image preparation](scripts/prepare-portfolio-images.mjs) creates size variants and an ignored manifest before dev and build. Use the original path in components. A source or encoding change gets a new URL. Bump the recipe version if you change the encoder settings outside the hash.
- The production [image worker](public/portfolio-images.js) caches up to 120 recently stored, versioned images on supported browsers. Regular browser caching covers first loads and browsers without worker support. HTML, APIs and unrelated files bypass the worker.
- Edit [site details](app/data/site.ts) for the title, description, canonical host and sharing image. [The homepage](app/page.tsx) links the developer profile to each [project](app/data/project.ts). Keep IDs stable. The [sitemap](app/sitemap.ts) includes the homepage with its portrait, project previews and all [gallery photos](app/data/highlights.ts), plus the [Marian College project story](app/marian-college-kuttikkanam/page.tsx) with its five photos. Exclude private routes. The largest responsive WebP for each gallery photo is shared by the sitemap and the gallery structured data. The portrait remains the sole social preview.
- Edit [the icon](public/sijo.svg), then run `node scripts/render-icons.mjs` to refresh the ICO and PNG sizes. The [link preview](public/sijomon-ps.jpg) is a direct 960 × 1280 portrait JPEG.
- After a build, check the canonical URL, social image and JSON-LD in `out/index.html`, confirm the sitemap image URLs exist, and verify that `out/f/index.html` retains `noindex`. After deployment, use Google Search Console to inspect the homepage and submit `https://sijomonps.github.io/sitemap.xml` if needed.

## Google Analytics

Set the public GA4 web stream's Measurement ID as the `NEXT_PUBLIC_GA_MEASUREMENT_ID` repository variable in **Settings > Secrets and variables > Actions > Variables**. Run the Pages deployment workflow again after saving it. The portfolio reports page views and the `contact_email_click` event. Mark that event as a key event in GA4 if you want to count email clicks as conversions.

## Contact

- Email: sijomon700@gmail.com
- GitHub: https://github.com/sijomonps
- LinkedIn: https://www.linkedin.com/in/sijomonps/
