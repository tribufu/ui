// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { InputHTMLAttributes } from "react";
import { Form } from "react-bootstrap";
import { LuSearch } from "react-icons/lu";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange"> {
    value: string;
    onChange: (value: string) => void;
}

/** A search input with its icon. Every search of every app takes this one. */
export default function SearchField({ value, onChange, className, ...props }: SearchFieldProps) {
    return (
        <div className={["search-field position-relative", className].filter(Boolean).join(" ")}>
            <LuSearch className="search-field-icon" aria-hidden="true" />
            <Form.Control
                {...props}
                type="search"
                value={value}
                className="search-field-input"
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
