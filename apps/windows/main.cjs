// The game in a window of its own. It is served from app://minisaha, so saves
// stay in one place (%APPDATA%\Mini Saha) whichever folder the exe runs from.
const {app, BrowserWindow, Menu, powerSaveBlocker, protocol, shell} = require('electron');
const fs = require('node:fs/promises'), path = require('node:path');

const GAME = path.join(__dirname, 'game'), HOME = 'app://minisaha/index.html';
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8'};
protocol.registerSchemesAsPrivileged([{scheme: 'app', privileges: {standard: true, secure: true, supportFetchAPI: true, stream: true}}]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

let win = null;
function open() {
  win = new BrowserWindow({width: 1280, height: 760, minWidth: 480, minHeight: 360, show: false, title: 'Mini Saha', backgroundColor: '#11151b', icon: path.join(GAME, 'icons/icon-512.png'), webPreferences: {sandbox: true, contextIsolation: true, nodeIntegration: false}});
  // Shown once painted, or after a moment on a driver that never reports it.
  const show = () => { if (win && !win.isVisible()) { win.maximize(); win.show(); } };
  win.once('ready-to-show', show); setTimeout(show, 5000);
  win.webContents.on('before-input-event', (event, key) => {
    if (key.type !== 'keyDown') return;
    if (key.key === 'F11' || key.alt && key.key === 'Enter') { event.preventDefault(); win.setFullScreen(!win.isFullScreen()); }
  });
  // Source links open in the browser; the window itself only ever shows the game.
  win.webContents.setWindowOpenHandler(({url}) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return {action: 'deny'}; });
  win.webContents.on('will-navigate', (event, url) => { if (url.startsWith('app://minisaha/')) return; event.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); });
  win.on('closed', () => { win = null; });
  win.loadURL(HOME);
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('app', async request => {
      const file = path.normalize(path.join(GAME, decodeURIComponent(new URL(request.url).pathname))), type = TYPES[path.extname(file)];
      if (!type || !file.startsWith(GAME + path.sep)) return new Response('', {status: 404});
      return fs.readFile(file).then(data => new Response(data, {headers: {'content-type': type}}), () => new Response('', {status: 404}));
    });
    Menu.setApplicationMenu(null); powerSaveBlocker.start('prevent-display-sleep'); open();
  });
  app.on('window-all-closed', () => app.quit());
}
