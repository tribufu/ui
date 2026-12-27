// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useId, useState, type ReactNode } from "react";
import { Collapse, Nav } from "react-bootstrap";
import { LuChevronDown } from "react-icons/lu";
import type { NavItem } from "../types/NavItem.js";

interface SideBarGroupProps {
    label: string;
    icon: NavItem["icon"];
    activePath?: string;
    railLink?: ReactNode;
    children: ReactNode;
}

export default function SideBarGroup({ label, icon, activePath, railLink, children }: SideBarGroupProps) {
    const id = useId();
    const [previousActivePath, setPreviousActivePath] = useState(activePath);
    const [expanded, setExpanded] = useState(activePath !== undefined);

    if (previousActivePath !== activePath) {
        setPreviousActivePath(activePath);
        if (activePath !== undefined) {
            setExpanded(true);
        }
    }

    if (railLink) {
        return railLink;
    }

    return (
        <div>
            <Nav.Link
                as="button"
                type="button"
                active={activePath !== undefined}
                aria-expanded={expanded}
                aria-controls={id}
                onClick={() => setExpanded((value) => !value)}
            >
                {icon}
                <span className="text-truncate">{label}</span>
                <LuChevronDown className="side-bar-chevron" aria-hidden="true" />
            </Nav.Link>
            <Collapse in={expanded}>
                <div id={id} className="side-bar-panel" inert={!expanded}>
                    <div className="side-bar-children d-flex flex-column gap-1">{children}</div>
                </div>
            </Collapse>
        </div>
    );
}
