"use strict";

const path = require("node:path");
const { app, BrowserWindow, shell } = require("electron");

const APP_TITLE = "Brawlhalla Combo Box";

function createWindow() {
  const window = new BrowserWindow({
    title: APP_TITLE,
    width: 1280,
    height: 720,
    minWidth: 360,
    minHeight: 640,
    backgroundColor: "#0d1020",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });

  window.once("ready-to-show", () => window.show());
  void window.loadFile(path.join(__dirname, "index.html"));
}

const hasLock = app.requestSingleInstanceLock();

if (!hasLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const window = BrowserWindow.getAllWindows()[0];
    if (window) {
      if (window.isMinimized()) window.restore();
      window.focus();
    }
  });

  app.whenReady().then(() => {
    createWindow();
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
