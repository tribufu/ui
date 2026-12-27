// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface StatusBarProps {
    /** The state of the work and the last message. */
    children?: ReactNode;
    /** Counters, versions and notifications at the other end. */
    end?: ReactNode;
}

/** A thin bar at the bottom of an editor: what is going on, never an action that matters. */
export default function StatusBar({ children, end }: StatusBarProps) {
    return (
        <footer className="status-bar d-flex align-items-center gap-3 flex-shrink-0 border-top px-3">
            <div className="d-flex align-items-center gap-3 flex-grow-1 min-w-0 text-truncate">{children}</div>
            {end && <div className="d-flex align-items-center gap-3">{end}</div>}
        </footer>
    );
}
