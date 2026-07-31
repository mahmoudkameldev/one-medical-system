import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

let mainWindow: BrowserWindow | null = null;

function window() {
    const dirname = path.dirname(fileURLToPath(import.meta.url));

    if (!mainWindow || mainWindow.isDestroyed()) {
        mainWindow = new BrowserWindow({
            minHeight: 700,
            minWidth: 1200,
            icon: path.join(dirname, "./public/images/globals/icon.ico"),
            webPreferences: {
                preload: path.join(dirname, "preload.js"),
                contextIsolation: true,
                sandbox: true,
                nodeIntegration: false,
                webSecurity: true,
                devTools: !app.isPackaged,
                spellcheck: false,
                backgroundThrottling: true,
            },
        });

        mainWindow.on("closed", () => {
            mainWindow = null;
        });
    }

    return mainWindow;
}

export { window };
