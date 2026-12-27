// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Container } from "react-bootstrap";

export interface MainProps {
    children?: ReactNode;
    /** Takes the whole width instead of the container of Bootstrap. */
    fluid?: boolean;
    /** Draws the children edge to edge, without a container: maps, viewports, banners. */
    bleed?: boolean;
    /** Sits at the end of the scrolling area, under the page. */
    footer?: ReactNode;
}

/** The area that scrolls, on its own, between the bars of the shell. */
export default function Main({ children, fluid, bleed, footer }: MainProps) {
    return (
        <main className="app-main d-flex flex-column flex-grow-1 overflow-hidden">
            <div className="d-flex flex-column flex-grow-1 overflow-auto">
                {bleed ? (
                    <div className="d-flex flex-column flex-grow-1">{children}</div>
                ) : (
                    <Container fluid={fluid} className="app-main-content flex-grow-1">
                        {children}
                    </Container>
                )}
                {footer}
            </div>
        </main>
    );
}
