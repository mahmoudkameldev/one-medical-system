import { app } from "electron";
import { autoUpdater } from "electron-updater";
import {
    handleAppWhenReady,
    handleAppOnActivate,
    handleUpdateWhenChecking,
    handleUpdateWhenAvailable,
    handleUpdateWhenDownloading,
    handleUpdateWhenDownloadedDone,
    handleUpdateWhenError,
} from "@native/handlers";
import { enableSentryMainProcessSDK } from "@tools/sentry-native.tool";

async function bootstrap() {
    await enableSentryMainProcessSDK();
    app.whenReady().then(handleAppWhenReady);
    app.on("activate", handleAppOnActivate);

    // Configure and initialize application auto-update lifecycle event handlers.
    // Purpose: Automatically download updates when they become available.
    autoUpdater.autoDownload = true;
    autoUpdater.on("checking-for-update", handleUpdateWhenChecking);
    autoUpdater.on("update-available", handleUpdateWhenAvailable);
    autoUpdater.on("download-progress", handleUpdateWhenDownloading);
    autoUpdater.on("update-downloaded", handleUpdateWhenDownloadedDone);
    autoUpdater.on("error", handleUpdateWhenError);
}

bootstrap();
