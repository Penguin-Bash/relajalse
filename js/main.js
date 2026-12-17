const { app, BrowserWindow } = require('electron');
const path = require('node:path');

const createWindow = () => {
  const win = new BrowserWindow({
    width: 820,
    height: 900,
    title: "RelajAlse",
    maximizable: false
  })

  win.loadFile(path.join(__dirname,  '..', 'index.html'));
}

app.whenReady().then(() => {
  createWindow()
})