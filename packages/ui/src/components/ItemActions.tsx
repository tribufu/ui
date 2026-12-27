// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Dropdown } from "react-bootstrap";
import { LuEllipsisVertical } from "react-icons/lu";

export interface ItemActionsProps {
    /** Names the menu for screen readers: "Actions for web-prod-01". */
    label: string;
    /** `Dropdown.Item`s: open, edit, then a divider and delete. */
    children: ReactNode;
}

/** The menu of one item of a table or list, behind a square button with three dots. */
export default function ItemActions({ label, children }: ItemActionsProps) {
    return (
        <Dropdown align="end" className="item-actions">
            <Dropdown.Toggle variant="link" bsPrefix="btn" className="btn-icon" aria-label={label} title={label}>
                <LuEllipsisVertical size={20} aria-hidden="true" />
            </Dropdown.Toggle>
            <Dropdown.Menu>{children}</Dropdown.Menu>
        </Dropdown>
    );
}
