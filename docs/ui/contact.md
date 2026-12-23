# Let’s connect · #contact

[Section map](../../PROJECT_CONTEXT.md) · [Desktop](references/contact-desktop.jpg) · [Mobile](references/contact-mobile.jpg) · [Shared styles](design-system.md) · [Light desktop](references/contact-light-desktop.jpg) · [Light mobile](references/contact-light-mobile.jpg)

[Contact.tsx](../../app/components/sections/Contact.tsx) holds the heading, closing paragraph and `contactItems`. [Contact.module.css](../../app/components/sections/Contact.module.css) places a matching dark or cream gradient over a lazy [BackwaterImage](../../app/components/common/BackwaterImage.tsx). The portrait crop applies through 700px. The scene fills the viewport below the fixed header, with the horizon below the actions.

- Edit a phone, location or social destination in `contactItems`. Each item has a readable `label`, `href` and `Icon`. Keep `tel:` for the phone and preserve the external link `rel` handling. Check the corresponding links in [Hero](../../app/components/sections/Hero.tsx), [FixedSocialRail](../../app/components/common/FixedSocialRail.tsx), [profile data](../../app/page.tsx) and [README](../../README.md) when a profile changes.
- [EmailButton.tsx](../../app/components/common/EmailButton.tsx) owns the shared email destination, which is decoded with `atob`. If changing it, encode the new address once and verify the resolved `mailto:`. Preserve the optional `contact_email_click` event. Email must work with analytics disabled.
- The heading uses the shared title reveal. The email action leads the cascade and social icons follow. Browsers supporting view timelines animate the background scale and opacity on entry. Keep the theme gradient behind the text.
- At 700px and below the art switches to the portrait version. The email button takes the first row and the 44px icons wrap inside 285px. Leave the bottom clear for navigation.

The [canoe](avatar-art.md#in-section-artwork) glides slightly past its destination, then rocks three times above a separate moving reflection. Its phone width scales from 132px to 180px. Keep the bottom padding in sync with the boat size. Check clearance from the links and fixed guide at the end of the page, especially with a bottom safe area.

**Check** keyboard focus, phone and map destinations, email, social profiles and the jump back to Home. At the bottom, the header should indicate Contact. Verify legibility with animation disabled.
