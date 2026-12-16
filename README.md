# Pride Roots Canada — corrected static website

Upload ALL files and folders in this archive directly to the repository root on main, including .github/workflows/static.yml and .nojekyll. In Settings > Pages select GitHub Actions. Wait for the deployment to finish, then open the published URL and hard refresh (Ctrl+F5).

24 actual HTML pages (12 English and 12 French) replace the previous hash-based app. The language switch and individual team links are ordinary hyperlinks. Old shared hash routes are redirected by site.js. CSS and JS use version 7 cache-busting URLs. Update HTML files directly to edit text. Membership and Atlas use membership.js and atlas.js respectively.

Contact and membership forms POST to https://formsubmit.co/info@priderootscanada.ca. FormSubmit activation is required: submit a test from the published HTTPS site, open the activation email in info@priderootscanada.ca (check spam), confirm, and submit again. This is not a payment or membership approval system. FormSubmit is a third-party processor; review its privacy terms. Do not submit sensitive information. Live delivery cannot be verified here. If it fails, email info@priderootscanada.ca directly.

The map uses Leaflet and OpenStreetMap, requires internet access, and shows approximate city locations. Searchable directory remains available if map library fails; external map link is provided. No actual online payment processing or personal team biographies are included.
