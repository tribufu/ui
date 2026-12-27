// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Card, Col, Row } from "react-bootstrap";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface SummaryWidget {
    key: string;
    icon: ReactNode;
    label: string;
    /** A date is written in the language of the interface. */
    value: ReactNode | Date;
    description?: string;
}

export interface SummaryCardsProps {
    widgets: SummaryWidget[];
}

/** The figures of a page: two in a row on phones, an odd last one across the row, all in one row from `xl`. */
export default function SummaryCards({ widgets }: SummaryCardsProps) {
    const { language } = useUiTranslation();

    function format(value: SummaryWidget["value"]) {
        if (value instanceof Date) {
            return value.toLocaleDateString(language, { year: "numeric", month: "short", day: "numeric" });
        }
        return value ?? "—";
    }

    return (
        <Row className="g-4 mb-4">
            {widgets.map((widget, index) => (
                <Col key={widget.key} xs={index === widgets.length - 1 && widgets.length % 2 === 1 ? 12 : 6} xl>
                    <Card className="h-100">
                        <Card.Body className="d-flex flex-column">
                            <div className="d-flex align-items-center gap-2 mb-2">
                                {widget.icon}
                                <span className="fw-medium">{widget.label}</span>
                            </div>
                            <div className="summary-value mt-auto">{format(widget.value)}</div>
                            {widget.description && (
                                <div className="small text-body-secondary mt-1">{widget.description}</div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
