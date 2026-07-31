import { scan } from "react-scan";

/**
 * Enables the React Scan developer tool for inspecting the React component tree.
 *
 * @param {boolean} [shouldEnable=true] - Whether to enable React Scan. Defaults to true.
 */
export function enableReactScan(shouldEnable = true) {
    scan({ enabled: shouldEnable });
}
