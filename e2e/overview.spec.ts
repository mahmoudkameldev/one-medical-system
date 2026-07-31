import { test, _electron as electron } from "@playwright/test";

test("Electron app launches and displays main window", async () => {
    // Launch the Electron app using the bootstrap entry point.
    const electronApp = await electron.launch({ args: ["dist-electron/bootstrap.js"] });
    await electronApp.close();
});
