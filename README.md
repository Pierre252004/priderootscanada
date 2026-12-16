# Pride Roots Canada Foundation — Complete bilingual website
Open index.html in a browser, or upload this folder's contents to GitHub Pages. No build step or dependencies. Seven hash-based pages, responsive navigation, keyboard focus, and local assets. The contact form uses FormSubmit; French pages and interactive Pride Atlas are included. Membership applications use a dedicated checkout and are submitted by email; no online payments are processed. Original imagery was extracted from Canva screenshots. Browser visual testing has not been performed.

## GitHub Pages
Extract this archive into the repository root, including hidden .github and .nojekyll files. Commit to main. In Settings > Pages choose GitHub Actions as the source. Run the workflow from Actions if needed.

## Interactive Pride Atlas
The Atlas uses Leaflet 1.9.4 and OpenStreetMap raster tiles; internet access is required for the map. The searchable directory works even when Leaflet fails to load. Edit `atlas.js` (`atlasLocations`) to maintain listings. The five initial public organizations are examples, with approximate city-level coordinates rather than verified building pins. Confirm locations, services, and publication approval before replacing these with precise locations. Listings do not imply affiliation. The suggestion link opens an email draft; no submission is saved to a server. No private addresses or visitor location are collected by the application. The tile and CDN providers receive ordinary network requests. Review OpenStreetMap tile usage policy before a high-traffic launch: https://operations.osmfoundation.org/policies/tiles/ .

## Bilingual edition
All 7 main pages and 5 profile pages have English and Canadian French versions. Hash routes work on GitHub Pages: `#team/dakota`, `#fr/team/dakota`, `#fr/pride-atlas`. The language switch retains the current page. `fr.js` stores French content, `app.js` handles routing and team profiles, `atlas.js` handles the bilingual directory. Profile biographies are pending; original English pronouns are retained rather than assuming French pronouns. French organization name and job titles are draft translations requiring approval. Map coordinates are approximate and map tiles need internet access. Contact uses FormSubmit.

## Contact form activation
Both language versions POST to https://formsubmit.co/info@priderootscanada.ca with the default CAPTCHA enabled. Deploy to GitHub Pages, submit a test message, open the activation email at info@priderootscanada.ca, then submit again and verify delivery. The provider processes contact details; review its privacy terms before launch. The visitor returns to a localized thank-you page after successful submission. Live delivery has not been tested.

## Membership checkout
English and French membership pages now offer class selection, sliding-scale CAD fees, applicant details, and an application summary. Applications are submitted through the existing FormSubmit recipient. Activate FormSubmit and test on the deployed site. No payments are processed, and the static site does not approve or persist memberships. Client validation is for convenience; staff must verify class and fee. To collect money, configure a hosted payment provider separately. Review FormSubmit privacy terms before launch.
