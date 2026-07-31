import { StrictMode, type ReactNode } from "react";

export default function RootProvider({ children }: { children: ReactNode }) {
    return <StrictMode>{children}</StrictMode>;
}
