import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { enableAppI18n } from "@i18n/app";
import { enableReactScan } from "@tools/react-scan.tool";
import { enableSentryAppProcessSDK } from "@tools/sentry-app.tool";
import RootProvider from "./components/providers/root.provider";
import { routing } from "./config/routing.config";
import "./styles/globals.style.css";

// Enable React Scan for development QA and visual inspection of the React component tree.
// This must be called before the application renders.
enableReactScan();

// Initialize Sentry error tracking for the app process.
// Call this after rendering to ensure errors are captured during runtime.
enableSentryAppProcessSDK();

createRoot(document.getElementById("root")!).render(
    <RootProvider>
        <RouterProvider router={routing} />
    </RootProvider>,
);
document.getElementById("loading")?.remove();

// Initialize internationalization features before rendering the app.
// This sets up language resources and translation handling.
enableAppI18n();
