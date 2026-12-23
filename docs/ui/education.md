# Education · #education

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/education-desktop.jpg) · [Mobile](references/education-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/education-light-desktop.jpg) · [Light mobile](references/education-light-mobile.jpg)

[CourseTimeline.tsx](../../app/components/education/CourseTimeline.tsx) contains the chronological `education` array and SVG flight path. [CourseTimeline.module.css](../../app/components/education/CourseTimeline.module.css) positions the markers, plane, accented years and text.

For a wording change, edit `period`, `title`, optional `subject` or `institution` only. Keep each period unique because it is the React key. The current route has four stops, oldest first.

## Changing the number of stops

1. Update the array and the desktop `repeat(4, 1fr)` column count together.
2. In the 1000 × 130 SVG coordinate system each marker sits at `x = 1000 × (index + 0.5) / count`. The current x positions are 125, 375, 625 and 875. The corresponding y values are 103, 49, 88 and 28.
3. Align the path’s stop coordinates and each list item’s CSS `--point` offset. Keep the `education-route` ID, normalized `pathLength` and shared shape for the line and paper plane. Leave room above the line for the years.
4. At 850px or below the timeline plane hides and the ordered list becomes a vertical line. Its segments come from pseudo-elements. Check wrapping and the last connector.

The stationary route observer starts a 1.9s trace and flight. Markers and copy follow in 380ms steps based on `--i`. Adjust both the plane and trace if changing duration. Reduced motion leaves every milestone readable.

The [graduate on a paper plane](avatar-art.md#in-section-artwork) flies beside the heading on both layouts. The flight follows scroll position where supported and takes 1.5s elsewhere. The inner layer banks twice independently of that path. Below 521px the dotted trail narrows to clear the cap icon. It is independent of the small gold marker on the desktop timeline.

**Check** 851px and 850px widths, wide desktop and narrow mobile. Scroll down and back up. Each marker should meet its route and the institution names should remain clear.
