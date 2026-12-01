// After `vite build`: serve the app shell as Vercel's 404 page, so unknown URLs
// show the site's own "not found" screen but with a real 404 status (not a
// soft 404). Real routes are listed in vercel.json.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html written');
