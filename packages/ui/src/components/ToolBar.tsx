// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Container, Navbar } from "react-bootstrap";

export interface ToolBarProps {
    /** The icon of the context, on the axis of the brand mark above it. */
    icon?: ReactNode;
    /** The name of the context, in line with the name of the brand above it. */
    title?: ReactNode;
    children?: ReactNode;
    /** The other end of the bar, such as the menus of a `ToolBarMenu`. */
    end?: ReactNode;
    fluid?: boolean;
}

/** The bar under the top bar: the context of the page (a service, an organization) or the tools of a workspace. */
export default function ToolBar({ icon, title, children, end, fluid }: ToolBarProps) {
    return (
        <Navbar className="tool-bar border-bottom flex-shrink-0">
            <Container className="d-flex align-items-center gap-2" fluid={fluid}>
                <div className="d-flex align-items-center gap-2 flex-grow-1 min-w-0">
                    {icon && (
                        <span className="tool-bar-icon" aria-hidden="true">
                            {icon}
                        </span>
                    )}
                    {title && <span className="tool-bar-title">{title}</span>}
                    {children}
                </div>
                {end && <div className="tool-bar-end">{end}</div>}
            </Container>
        </Navbar>
    );
}
