// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Col, Row } from "react-bootstrap";
import { THEME_TOKENS } from "@tribufu/tokens";
import { PropertyList, Section, useTheme } from "@tribufu/ui";
import PageFrame from "~/components/PageFrame";

export default function Page() {
    const { resolvedTheme } = useTheme();
    const theme = THEME_TOKENS[resolvedTheme];

    return (
        <PageFrame title="Shape and space" description="Corners, spacing, borders, elevation and translucency.">
            <Row className="g-4 mb-4">
                <Col xl={6}>
                    <Section title="Corners">
                        <div className="d-flex flex-wrap gap-3">
                            {Object.entries(theme.shape).map(([name, value]) => (
                                <div key={name} className="text-center">
                                    <div
                                        className="bg-primary-subtle border border-primary mb-2"
                                        style={{ width: 72, height: 72, borderRadius: value }}
                                    />
                                    <div className="small">{name.replace("corner_", "").replaceAll("_", "-")}</div>
                                    <code className="small">{value}</code>
                                </div>
                            ))}
                        </div>
                    </Section>
                </Col>
                <Col xl={6}>
                    <Section title="Spacing">
                        {Object.entries(theme.space).map(([name, value]) => (
                            <div key={name} className="d-flex align-items-center gap-3 mb-2">
                                <code className="small" style={{ width: 64 }}>
                                    {name.replace("_", "-")}
                                </code>
                                <div className="bg-primary rounded-1" style={{ width: value, height: 16 }} />
                                <span className="small text-body-secondary">{value}</span>
                            </div>
                        ))}
                    </Section>
                </Col>
                <Col xl={6}>
                    <Section title="Borders and elevation">
                        <PropertyList
                            properties={[
                                { label: "Border width", value: theme.border.width },
                                { label: "Border color", value: <code>outline-variant</code> },
                                { label: "Elevation 4", value: <code>{theme.elevation.level_4}</code> },
                                { label: "Elevation 5", value: <code>{theme.elevation.level_5}</code> },
                                { label: "Surface opacity", value: theme.surface.opacity },
                                { label: "Surface blur", value: theme.surface.blur },
                            ]}
                        />
                    </Section>
                </Col>
                <Col xl={6}>
                    <Section title="Overlay">
                        <p className="text-body-secondary">
                            Dropdowns, modals, offcanvas, popovers and toasts float over a blurred page at{" "}
                            {Math.round(theme.overlay.opacity * 100)}% with a blur of {theme.overlay.blur}.
                        </p>
                        <div className="overlay-stage">
                            <div className="overlay-sample">
                                <div className="fw-medium mb-1">A floating panel</div>
                                <div className="small text-body-secondary">
                                    The page shows through, blurred and saturated.
                                </div>
                            </div>
                        </div>
                    </Section>
                </Col>
            </Row>
        </PageFrame>
    );
}
