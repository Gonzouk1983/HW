# Gonzo Porsche Garage

A static, responsive Hot Wheels Porsche GT3 collector's catalogue. No server, build tool, API key or database required.

## GitHub Pages
1. Create a GitHub repository (e.g. gonzo-porsche-garage).
2. Upload the extracted contents of this ZIP to the root of the repository, keeping the img folder intact.
3. In the repository, open Settings > Pages.
4. Choose Deploy from a branch, select main and /(root), and save.
5. Once published, GitHub displays the website URL on the Pages settings screen.

For local use, open index.html in a modern browser. Ownership and wanted selections are stored in localStorage on each browser and site origin, not synchronised across devices. Changing the hosting URL will not transfer existing selections. The Export checklist button exports a CSV.

## Updating the catalogue
The release records and photo-source links are in data.js, layout in index.html, styles in style.css, and interactions in app.js. Store new photographs in img/ and maintain unique stable IDs and matching image extensions when adding entries.

The initial catalogue contains 19 entries; further GT3 RS and GT3 Cup releases still need research. Images are third-party reference photographs, not original Gonzo Garage artwork. Sources are linked in the release details. Check permission to redistribute individual photographs before publishing publicly; attribution does not itself grant a reuse licence. Porsche and Hot Wheels are third-party marks; this project is unofficial.
