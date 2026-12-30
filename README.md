# Rent Gear

Pre-launch website for Rent Gear, a private peer-to-peer rental marketplace for adult gear, for people worldwide, launching first in Scandinavia.

- `index.html`: the full site in English and Norwegian, with Danish and Swedish through Google Translate. It includes a booking cart, a checkout preview (collection or delivery, a separate price breakdown, locked contact details and optional insurance), contact and newsletter forms, and an admin preview.
- `images/slides/`: the five hero slideshow photos (iStock).
- `images/`: hero stills (detailed and simple).
- `docs/RentGear-build-prompt.md`: the build prompt with layout, colours, fonts and all copy.
- `docs/email-setup.md`: the company email addresses, GoDaddy setup and how to connect the forms.

The site is static. Any host that serves `index.html` from the repository root works, including Vercel with no build settings.

Before launch, replace the highlighted placeholders on the page: launch month, company name and org number, billing name and service fee. Also confirm the email addresses in `RG_CONFIG`, and keep insurance switched off in the admin until a provider and coverage are confirmed.
