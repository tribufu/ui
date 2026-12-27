// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface SplitLayoutProps {
    /** The mark and name of the product, above the content. */
    brand?: ReactNode;
    children?: ReactNode;
    /** The links at the foot: terms, privacy, cookie settings. */
    footer?: ReactNode;
    /** A picture for the other half, from `md` up. Without it the half is a solid block. */
    image?: string;
    imageAlt?: string;
    /**
     * Content for the other half in place of a picture, such as the details of an error. It scrolls on its own beside
     * the column and follows it on phones.
     */
    aside?: ReactNode;
}

/**
 * Login, register and error pages. The content sits in the middle of its column, with the same space on both sides;
 * the other half is a solid block, a picture or content of its own. On phones there is the column, centered, brand
 * and footer included, then the content of the other half if there is one.
 */
export default function SplitLayout({ brand, children, footer, image, imageAlt = "", aside }: SplitLayoutProps) {
    return (
        <main className="split-layout">
            <div className="split-layout-side">
                <div className="split-layout-content">
                    {brand && <div className="split-layout-brand">{brand}</div>}
                    <div className="split-layout-body">{children}</div>
                    {footer && <footer className="split-layout-footer">{footer}</footer>}
                </div>
            </div>
            {aside ? (
                <div className="split-layout-aside">{aside}</div>
            ) : (
                <div className="split-layout-art" aria-hidden={image ? undefined : true}>
                    {image && <img src={image} alt={imageAlt} loading="lazy" decoding="async" />}
                </div>
            )}
        </main>
    );
}
