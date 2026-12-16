const { app, BrowserWindow } = require('electron');
function createWindow() {
  const w = new BrowserWindow({
    width: 1280, height: 720, autoHideMenuBar: true, backgroundColor: '#0b0d12',
    webPreferences: { autoplayPolicy: 'no-user-gesture-required' }
  });
  w.loadFile('www/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
