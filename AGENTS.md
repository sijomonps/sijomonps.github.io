# Editing the portfolio

For a public UI change, open [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) first. Read the relevant section guide and inspect its linked source. For spacing, type or animation changes, also read the [shared design rules](docs/ui/design-system.md). The linked desktop and phone screenshots show the intended composition.

- Make the smallest edit that meets the request. Preserve existing copy, imagery, responsive behavior, focus states and motion elsewhere.
- For a data change, edit the source record first. Keep stable IDs. Use only supplied or verified client details and quotes.
- Check the affected section at phone and desktop widths, test its controls and reduced motion, then run the checks in the guide.
- When appearance or behavior changes intentionally, update the affected guide and relevant reference images. Keep historical files in `docs/archive/` out of current design decisions.

The public portfolio is `app/page.tsx`. The separate `/f` route is outside these public UI guidelines.
