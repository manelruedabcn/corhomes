// Copies the static files to /public so Vercel serves them from its CDN.
import {cpSync, rmSync, mkdirSync, existsSync} from 'node:fs';
rmSync('public', {recursive: true, force: true});
mkdirSync('public');
for (const dir of ['assets', 'css', 'js', 'fonts']) cpSync(`app/${dir}`, `public/${dir}`, {recursive: true});
console.log('Static files copied to public/');
