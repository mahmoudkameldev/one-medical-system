import { BrowserWindow } from "electron";
import { handleCreateWindow } from "./app-create-window.handle";

export function handleAppOnActivate() {
    if (BrowserWindow.getAllWindows().length === 0) {
        handleCreateWindow();
    }
}
