import path from "path";
import { fileURLToPath } from "url";
import { window } from "@native/modules";

export async function handleCreateWindow() {
    const dirname = path.dirname(fileURLToPath(import.meta.url));

    if (process.env["VITE_DEV_SERVER_URL"]) {
        window().loadURL(process.env["VITE_DEV_SERVER_URL"]);
    } else {
        window().loadFile(path.join(dirname, "../dist/index.html"));
    }

    window().webContents.openDevTools();
}
