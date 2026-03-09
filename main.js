const { app, BrowserWindow, shell } = require("electron");

const CHATGPT_URL = "https://chatgpt.com/";
const IN_APP_ORIGINS = [
  "https://chatgpt.com",
  "https://auth.openai.com",
  "https://accounts.google.com",
  "https://oauthaccountmanager.googleapis.com"
];

let mainWindow;

if (process.env.ELECTRON_DISABLE_SANDBOX === "1") {
  app.commandLine.appendSwitch("no-sandbox");
}

app.setName("ChatGPT");

function isAllowedInApp(urlString) {
  try {
    const { origin } = new URL(urlString);
    return IN_APP_ORIGINS.includes(origin);
  } catch {
    return false;
  }
}

function createWebPreferences() {
  return {
    contextIsolation: true,
    nodeIntegration: false,
    devTools: true,
    sandbox: process.env.ELECTRON_DISABLE_SANDBOX !== "1"
  };
}

function configureNavigation(win) {
  win.webContents.session.setPermissionRequestHandler((_, __, callback) => {
    callback(false);
  });

  win.webContents.session.setPermissionCheckHandler(() => false);

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedInApp(url)) {
      return {
        action: "allow",
        overrideBrowserWindowOptions: {
          autoHideMenuBar: true,
          title: "Sign in to ChatGPT",
          width: 520,
          height: 720,
          modal: false,
          webPreferences: createWebPreferences()
        }
      };
    }

    shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (!isAllowedInApp(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  win.webContents.on("will-redirect", (event, url) => {
    if (!isAllowedInApp(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

function createMainWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    autoHideMenuBar: true,
    title: "ChatGPT",
    show: false,
    webPreferences: createWebPreferences()
  });

  configureNavigation(win);
  win.loadURL(CHATGPT_URL);
  win.once("ready-to-show", () => {
    win.show();
  });
  win.on("closed", () => {
    mainWindow = null;
  });

  return win;
}

app.whenReady().then(() => {
  mainWindow = createMainWindow();

  app.on("activate", () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      mainWindow = createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
