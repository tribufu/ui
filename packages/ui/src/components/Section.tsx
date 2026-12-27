// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Card } from "react-bootstrap";

export interface SectionProps {
    title: string;
    description?: string;
    /** Actions in the header, at the end. */
    actions?: ReactNode;
    children?: ReactNode;
    /** Puts the children right under the header, for lists and tables that draw their own rows. */
    flush?: boolean;
    className?: string;
}

/** A titled card: a group of a form, of settings or of information. */
export default function Section({ title, description, actions, children, flush, className }: SectionProps) {
    return (
        <Card className={className}>
            <Card.Header className="d-flex align-items-center justify-content-between gap-2">
                <span>{title}</span>
                {actions && <div className="d-flex gap-1">{actions}</div>}
            </Card.Header>
            {flush ? (
                children
            ) : (
                <Card.Body>
                    {description && <p className="text-body-secondary">{description}</p>}
                    {children}
                </Card.Body>
            )}
        </Card>
    );
}
