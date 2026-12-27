// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import AppShellBody from "./AppShellBody.js";

export interface AppShellProps {
    children?: ReactNode;
    className?: string;
}

/**
 * The frame of an app: the bars it is written with, top to bottom, around one `AppShellBody`. A bar that is left out
 * is not drawn, so a shell never turns its parts off with flags.
 */
function AppShell({ children, className }: AppShellProps) {
    return (
        <div className={["app-shell d-flex flex-column vh-100 overflow-hidden", className].filter(Boolean).join(" ")}>
            {children}
        </div>
    );
}

AppShell.Body = AppShellBody;

export default AppShell;
