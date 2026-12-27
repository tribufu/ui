// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface AppShellBodyProps {
    children?: ReactNode;
}

/** The row between the bars: the side bar, then the main area. */
export default function AppShellBody({ children }: AppShellBodyProps) {
    return <div className="app-shell-body d-flex flex-grow-1 overflow-hidden">{children}</div>;
}
