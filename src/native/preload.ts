import { contextBridge } from "electron";
import { enableSentryPreloadProcessSDK } from "@tools/sentry-app.tool";

enableSentryPreloadProcessSDK();

contextBridge.exposeInMainWorld("api", {
    // TODO: Expose secure, strongly-typed APIs for renderer process here using contextBridge.
    // Example: Implement IPC calls, app version, user preferences, etc.
    // Remember to keep surface minimal and do not expose sensitive Node.js capabilities.
});
