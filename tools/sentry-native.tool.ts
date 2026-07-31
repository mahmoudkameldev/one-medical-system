import * as Sentry from "@sentry/electron/main";
import "dotenv/config";

export async function enableSentryMainProcessSDK() {
    Sentry.init({
        // Set the Sentry DSN from the environment variable.
        // The DSN identifies your project and routes errors to your Sentry dashboard.
        dsn: process.env["SENTRY_DSN"]!,
    });
}
