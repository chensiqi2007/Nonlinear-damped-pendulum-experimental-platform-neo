import { app, BrowserWindow } from 'electron/main';
console.log('Got app from electron/main:', Boolean(app));
if (app) {
  app.whenReady().then(() => {
    console.log('App ready from electron/main!');
    app.quit();
  });
}

