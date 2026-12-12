# 11:11 Café — independent website proposal

Next.js App Router, React, responsive CSS and a static export. Run `npm install`, `npm run dev`, and `npm run build`. Build output: `out/`. Use the Next.js preset on Vercel. No backend or customer data collection.

The supplied café photography is used as proposal material. Confirm permission for its use before official publication. Menu names and prices are copied from the supplied draft; confirm with the owner. The directions button uses the Google Maps short link supplied by the project owner. The logo is a hand-reconstructed monochrome SVG based on the café's photographed signage; obtain the official source logo and approval before official publication. Exact address, hours, official ordering link and testimonials are deliberately not invented. The page is marked as an independent concept and uses noindex until approved. Remove concept notices and update metadata only after owner approval.

Proposed demo domain: eleven11.byraju.in. Do not imply official affiliation before approval.

## Additional photo pack

Extract the six optimized WebP files into `public/images/` (preserve names). The static build detects them automatically and uses the wide café photo for the experience section, ramen for the menu, and the other four for the gallery. Existing photos remain as fallbacks if the pack has not been uploaded. Confirm photo permissions before official publication.

Alternatively, upload the unchanged `eleven11-optimized-photos.zip` to the repository root. The development/build script extracts only the six known WebP entries into `public/images/`, validates their format, and the gallery picks them up automatically. No manual extraction is necessary.
