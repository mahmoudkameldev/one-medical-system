import { dialog } from "electron";
import { autoUpdater, type ProgressInfo, type UpdateInfo } from "electron-updater";
import { window } from "@native/modules";

/**
 * IPC handler.
 * Sends a message indicating that the update check process has started.
 *
 * @ipc
 * Handles auto-update "checking" state event.
 *
 * @channel
 * update:checking
 *
 * @permission
 * No special validation or authorization required. Forwards update status to renderer.
 *
 * @dependency
 * Electron main window module.
 */
export async function handleUpdateWhenChecking() {
    window().webContents.send("update:checking");
}

/**
 * IPC handler.
 * Sends update availability details to the renderer process when an update is found.
 *
 * @ipc
 * Handles auto-update "available" event.
 *
 * @channel
 * updater:available
 *
 * @permission
 * No special validation or authorization required. Forwards update info to renderer.
 *
 * @param info {UpdateInfo} The update information provided by electron-updater.
 *
 * @dependency
 * Electron main window module, electron-updater's UpdateInfo.
 */
export async function handleUpdateWhenAvailable(info: UpdateInfo) {
    window().webContents.send("updater:available", info);
}

/**
 * IPC handler.
 * Notifies the renderer process that no update is currently available.
 *
 * @ipc
 * Handles auto-update "not available" event.
 *
 * @channel
 * updater:not-available
 *
 * @permission
 * No special validation or authorization required. Forwards update status to renderer.
 *
 * @dependency
 * Electron main window module.
 */
export async function handleUpdateWhenNotAvailable() {
    window().webContents.send("updater:not-available");
}

/**
 * IPC handler.
 * Sends update download progress to the renderer process.
 *
 * @ipc
 * Handles auto-update "progress" event.
 *
 * @channel
 * updater:progress
 *
 * @permission
 * No special validation or authorization required. Forwards progress percent to renderer.
 *
 * @param progress {ProgressInfo} The current update download progress.
 *
 * @dependency
 * Electron main window module, electron-updater's ProgressInfo.
 */
export async function handleUpdateWhenDownloading(progress: ProgressInfo) {
    window().webContents.send("updater:progress", progress.percent);
}

/**
 * IPC handler.
 * Notifies the user that the update download is complete and prompts to restart.
 * If the user confirms, initiates app restart and installation.
 *
 * @ipc
 * Handles auto-update "downloaded" event.
 *
 * @channel
 * [No direct channel, interacts with system dialog and calls quitAndInstall]
 *
 * @permission
 * Presents a user prompt in the main process before performing restart. No renderer input required.
 *
 * @dependency
 * Electron dialog, main window module, electron-updater.
 */
export async function handleUpdateWhenDownloadedDone() {
    const result = await dialog.showMessageBox(window(), {
        type: "info",
        title: "You're Up to Date!",
        message:
            "We've just downloaded the latest improvements for you. Would you like to restart now to enjoy the new features, or do it later?",
        buttons: ["Restart", "Later"],
    });

    if (result.response === 0) {
        autoUpdater.quitAndInstall();
    }
}

/**
 * IPC handler.
 * Forwards update-related errors to the renderer process.
 *
 * @ipc
 * Handles auto-update "error" event.
 *
 * @channel
 * updater:error
 *
 * @permission
 * No special validation or authorization required. Forwards error message to renderer.
 *
 * @param error {Error} The error object provided from the update process.
 *
 * @dependency
 * Electron main window module.
 */
export async function handleUpdateWhenError(error: Error) {
    window().webContents.send("updater:error", error.message);
}
