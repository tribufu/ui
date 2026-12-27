// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router";
import { LuBlocks, LuPalette, LuSwatchBook, LuType } from "react-icons/lu";
import { THEMES } from "@tribufu/tokens";
import { SummaryCards } from "@tribufu/ui";
import PageFrame from "~/components/PageFrame";

const SECTIONS = [
    { to: "/colors", icon: <LuSwatchBook size={24} />, title: "Colors", text: "The Material 3 roles of every theme." },
    { to: "/typography", icon: <LuType size={24} />, title: "Typography", text: "Roboto and the M3 type scale." },
    { to: "/themes", icon: <LuPalette size={24} />, title: "Themes", text: "Light, dark and high contrast." },
    { to: "/components", icon: <LuBlocks size={24} />, title: "Components", text: "Bootstrap with the tokens." },
];

export default function Page() {
    return (
        <PageFrame
            title="Tribufu UI"
            description="React components, themes and a Bootstrap layer driven by one set of design tokens."
        >
            <SummaryCards
                widgets={[
                    { key: "themes", icon: <LuPalette />, label: "Themes", value: THEMES.length },
                    { key: "roles", icon: <LuSwatchBook />, label: "Color roles", value: 41 },
                    { key: "border", icon: <LuBlocks />, label: "Border", value: "1px" },
                ]}
            />
            <Row xs={1} md={2} xl={3} className="g-4 mb-4">
                {SECTIONS.map((section) => (
                    <Col key={section.to}>
                        <Card as={Link} to={section.to} className="h-100 text-reset text-decoration-none">
                            <Card.Body className="d-flex gap-3">
                                <div className="text-primary">{section.icon}</div>
                                <div>
                                    <div className="fw-medium">{section.title}</div>
                                    <div className="text-body-secondary small">{section.text}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </PageFrame>
    );
}
