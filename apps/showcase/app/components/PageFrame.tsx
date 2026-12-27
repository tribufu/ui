// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Breadcrumb, PageHeader, type BreadcrumbItem } from "@tribufu/ui";

export interface PageFrameProps {
    title: string;
    description?: string;
    /** Between Home and the page. */
    trail?: BreadcrumbItem[];
    actions?: ReactNode;
    breadcrumbAction?: ReactNode;
    children?: ReactNode;
}

/** The regions every page opens and closes with: the breadcrumb, the header, then the breadcrumb again. */
export default function PageFrame({
    title,
    description,
    trail = [],
    actions,
    breadcrumbAction,
    children,
}: PageFrameProps) {
    const items = [{ label: "Home", to: "/" }, ...trail, { label: title }];

    return (
        <>
            <div className="d-flex flex-wrap align-items-center justify-content-between column-gap-3">
                <Breadcrumb items={items} />
                {breadcrumbAction}
            </div>
            <PageHeader title={title} description={description}>
                {actions}
            </PageHeader>
            {children}
            <Breadcrumb items={items} />
        </>
    );
}
