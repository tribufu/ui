// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { EmptyState, ThemeProvider } from "@tribufu/ui";
import tokensStyles from "@tribufu/tokens/tokens.css?url";
import uiStyles from "~/styles/index.scss?url";
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com", crossOrigin: "anonymous" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Fira+Code:wght@400;500&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
    },
    { rel: "stylesheet", href: tokensStyles },
    { rel: "stylesheet", href: uiStyles },
];

export function Layout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
                <title>Tribufu UI</title>
                <Meta />
                <Links />
            </head>
            <body>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <Outlet />
        </ThemeProvider>
    );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    const title = isRouteErrorResponse(error) ? `${error.status}` : "Error";
    const description = isRouteErrorResponse(error) ? error.statusText : String(error);

    return <EmptyState title={title} description={description} />;
}
