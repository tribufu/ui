// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Breadcrumb as BootstrapBreadcrumb } from "react-bootstrap";
import { LuHouse, LuLayoutGrid } from "react-icons/lu";
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface BreadcrumbItem {
    label: string;
    /** The last item is the page itself and takes no link. */
    to?: string;
}

export interface BreadcrumbProps {
    /** The trail. Without it the trail is the path of the page, each segment translated by its name. */
    items?: BreadcrumbItem[];
    /** The start of the trail: Home on a site, Dashboard on a console. */
    root?: "home" | "dashboard";
    /** The name of the page, the last item of a trail made from the path. */
    title?: string | null;
    /**
     * The prefix every page of the app is published under, such as the language (`/pt-BR`): left out of a trail made
     * from the path, and kept in its links.
     */
    basePath?: string;
}

/** Path segments are kebab-case, while translation keys are snake_case. */
function getTranslationKey(segment: string) {
    return segment.toLowerCase().replace(/-/g, "_");
}

/** The path to the page. It opens the page and is repeated at its end. */
export default function Breadcrumb({ items, root = "home", title, basePath = "" }: BreadcrumbProps) {
    const { t } = useUiTranslation();
    const { t: tApp } = useTranslation();
    const { pathname } = useLocation();
    const trail = items ?? fromPath();

    function fromPath(): BreadcrumbItem[] {
        const base = basePath.replace(/\/+$/, "");
        const path =
            base && (pathname === base || pathname.startsWith(`${base}/`)) ? pathname.slice(base.length) : pathname;
        const segments = path.replace(/\/+$/, "").split("/").filter(Boolean);
        const result: BreadcrumbItem[] = [{ label: t(root), to: segments.length > 0 ? base || "/" : undefined }];
        segments.forEach((segment, index) => {
            const label = tApp(getTranslationKey(segment), { defaultValue: segment });
            if (index === segments.length - 1) {
                result.push({ label: title ?? label });
            } else if (isNaN(parseInt(segment))) {
                result.push({ label, to: `${base}/${segments.slice(0, index + 1).join("/")}` });
            }
        });
        return result;
    }

    const icon = root === "dashboard" ? <LuLayoutGrid aria-hidden="true" /> : <LuHouse aria-hidden="true" />;

    return (
        <BootstrapBreadcrumb className="page-breadcrumb mb-4" label={t("breadcrumb")}>
            {trail.map((item, index) => {
                const last = index === trail.length - 1;
                const content = (
                    <span className="d-inline-flex align-items-center gap-2">
                        {index === 0 && icon}
                        {item.label}
                    </span>
                );
                return (
                    <BootstrapBreadcrumb.Item
                        key={`${item.label}-${index}`}
                        active={last}
                        linkAs={item.to && !last ? Link : undefined}
                        linkProps={item.to && !last ? { to: item.to } : undefined}
                    >
                        {content}
                    </BootstrapBreadcrumb.Item>
                );
            })}
        </BootstrapBreadcrumb>
    );
}
