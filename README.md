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
- `npm run dev` and `npm run build` generate responsive WebP assets in `public/optimized/`
- Deployment triggers automatically on every push to `main` branch via `.github/workflows/deploy.yml`

### GitHub Repository Setup (One-time):
1. Go to repository Settings > Pages on GitHub.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.

## Google Analytics

Set the public GA4 web stream's Measurement ID as the `NEXT_PUBLIC_GA_MEASUREMENT_ID` repository variable in **Settings > Secrets and variables > Actions > Variables**. Run the Pages deployment workflow again after saving it. The portfolio reports page views and the `contact_email_click` event. Mark that event as a key event in GA4 if you want to count email clicks as conversions.

## Contact

- Email: sijomon700@gmail.com
- GitHub: https://github.com/sijomonps
- LinkedIn: https://www.linkedin.com/in/sijomonps/
