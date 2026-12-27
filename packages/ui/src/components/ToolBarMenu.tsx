// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Dropdown } from "react-bootstrap";

export interface ToolBarMenuOption {
    key: string;
    label: string;
}

export interface ToolBarMenuProps {
    /** What is chosen, such as "Organization": the header of the menu and the name of the toggle. */
    label: string;
    /** Stands for the value on phones, where the value hides. */
    icon?: ReactNode;
    options: ToolBarMenuOption[];
    value: string;
    onChange?: (key: string) => void;
}

/** A choice of the context in the tool bar (an organization, a project): a borderless toggle with its value. */
export default function ToolBarMenu({ label, icon, options, value, onChange }: ToolBarMenuProps) {
    const current = options.find((option) => option.key === value)?.label ?? value;

    return (
        <Dropdown align="end" onSelect={(key) => key && key !== value && onChange?.(key)}>
            <Dropdown.Toggle
                variant="link"
                className={icon ? "tool-bar-menu tool-bar-menu-with-icon" : "tool-bar-menu"}
                title={label}
                aria-label={`${label}: ${current}`}
            >
                {icon && (
                    <span className="tool-bar-menu-icon" aria-hidden="true">
                        {icon}
                    </span>
                )}
                <span className="tool-bar-menu-value">{current}</span>
            </Dropdown.Toggle>
            <Dropdown.Menu>
                <Dropdown.Header>{label}</Dropdown.Header>
                {options.map((option) => (
                    <Dropdown.Item key={option.key} eventKey={option.key} active={option.key === value}>
                        {option.label}
                    </Dropdown.Item>
                ))}
            </Dropdown.Menu>
        </Dropdown>
    );
}
