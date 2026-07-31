import { createHashRouter } from "react-router-dom";
import RootLayout from "@app/components/layouts/root.layout";
import OverviewPage from "@app/pages/overview.page";

export const routing = createHashRouter([
    {
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <OverviewPage />,
            },
        ],
    },
]);
