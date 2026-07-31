import * as Sentry from "@sentry/electron/renderer";

export async function enableSentryAppProcessSDK() {
    Sentry.init({
        // Adds request headers and IP for users, for more info visit:
        // https://docs.sentry.io/platforms/javascript/guides/electron/configuration/options/#sendDefaultPii
        sendDefaultPii: true,
    });
}

export async function enableSentryPreloadProcessSDK() {
    Sentry.init({
        // Configuration for Sentry Preload SDK initialization.
        // Refer to Sentry Electron options documentation for additional settings:
        // https://docs.sentry.io/platforms/javascript/guides/electron/configuration/options/
    });
}
