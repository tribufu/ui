// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface PageHeaderProps {
    title?: string | null;
    description?: string | null;
    /** A mark beside the title, such as the logo of a service. */
    icon?: ReactNode;
    /** The actions of the page, at its right end with the primary one last. */
    children?: ReactNode;
}

/** The title of a page with its actions. It stacks below `md`. */
export default function PageHeader({ title, description, icon, children }: PageHeaderProps) {
    return (
        <div className="page-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div className="d-flex align-items-center gap-3 min-w-0">
                {icon && <div className="page-header-icon flex-shrink-0">{icon}</div>}
                <div className="min-w-0">
                    {title && <h2 className="mb-1">{title}</h2>}
                    {description && <p className="text-body-secondary mb-0">{description}</p>}
                </div>
            </div>
            {children && <div className="d-flex flex-wrap justify-content-end gap-2">{children}</div>}
        </div>
    );
}
