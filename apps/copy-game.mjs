// Copies public/ for an app and marks it as the offline edition.
// node copy-game.mjs <target folder>
import fs from 'node:fs';
import path from 'node:path';
const from = fs.realpathSync(path.join(import.meta.dirname, '../public')), to = path.resolve(process.argv[2]);
fs.rmSync(to, {recursive: true, force: true}); // the real folder, never a link back to it
 fs.cpSync(from, to, {recursive: true}); fs.rmSync(path.join(to, 'sw.js'));
const page = path.join(to, 'index.html'), html = fs.readFileSync(page, 'utf8'), marked = html.replace('<html lang="tr">', '<html lang="tr" data-minisaha-offline>');
if (marked === html) throw new Error('index.html: <html lang="tr"> not found');
fs.writeFileSync(page, marked); console.log('game copied to ' + to);
