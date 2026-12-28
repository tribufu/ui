// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState, type ReactNode } from "react";
import { Dropdown } from "react-bootstrap";
import { createPortal } from "react-dom";
import { LuEllipsisVertical } from "react-icons/lu";

export interface ItemActionsProps {
    /** Names the menu for screen readers: "Actions for web-prod-01". */
    label: string;
    /** `Dropdown.Item`s: open, edit, then a divider and delete. */
    children: ReactNode;
}

/** The menu of one item of a table or list, behind a square button with three dots. */
export default function ItemActions({ label, children }: ItemActionsProps) {
    const [open, setOpen] = useState(false);

    return (
        <Dropdown align="end" className="item-actions" show={open} onToggle={setOpen}>
            <Dropdown.Toggle variant="link" bsPrefix="btn" className="btn-icon" aria-label={label} title={label}>
                <LuEllipsisVertical size={20} aria-hidden="true" />
            </Dropdown.Toggle>
            {/* In the body, so neither the table nor its card, which clip what is in them, cut it. */}
            {open && createPortal(<Dropdown.Menu>{children}</Dropdown.Menu>, document.body)}
        </Dropdown>
    );
}
