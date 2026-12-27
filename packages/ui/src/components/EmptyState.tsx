// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    /** One line of help: why it is empty, what to do. */
    description?: string;
    /** At most one action. */
    action?: ReactNode;
    compact?: boolean;
    /** Takes the whole space it is in and centers itself, for an empty panel or workspace. */
    fill?: boolean;
}

/** What a list, table, tree or panel shows when it has nothing, in place of a bare line of text. */
export default function EmptyState({ icon, title, description, action, compact, fill }: EmptyStateProps) {
    const classes = [
        "empty-state d-flex flex-column align-items-center text-center gap-2",
        compact ? "py-3" : "py-5",
        fill ? "flex-grow-1 justify-content-center px-3" : "",
    ].join(" ");

    return (
        <div className={classes}>
            {icon && <div className="empty-state-icon">{icon}</div>}
            <div className="fw-medium">{title}</div>
            {description && <div className="text-body-secondary small">{description}</div>}
            {action && <div className="mt-2">{action}</div>}
        </div>
    );
}
