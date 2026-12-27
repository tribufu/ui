// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Col, Row } from "react-bootstrap";
import { THEME_TOKENS } from "@tribufu/tokens";
import { Section, useTheme } from "@tribufu/ui";
import PageFrame from "~/components/PageFrame";

const GROUPS: { title: string; roles: string[] }[] = [
    {
        title: "Primary, secondary and tertiary",
        roles: [
            "primary",
            "on_primary",
            "primary_container",
            "on_primary_container",
            "secondary",
            "on_secondary",
            "secondary_container",
            "on_secondary_container",
            "tertiary",
            "on_tertiary",
            "tertiary_container",
            "on_tertiary_container",
        ],
    },
    {
        title: "Error, success and warning",
        roles: [
            "error",
            "on_error",
            "error_container",
            "on_error_container",
            "success",
            "on_success",
            "success_container",
            "on_success_container",
            "warning",
            "on_warning",
            "warning_container",
            "on_warning_container",
        ],
    },
    {
        title: "Surfaces, from the page up",
        roles: [
            "surface",
            "surface_container_lowest",
            "surface_container_low",
            "surface_container",
            "surface_container_high",
            "surface_container_highest",
            "surface_dim",
            "surface_bright",
        ],
    },
    {
        title: "Text, borders and inverse",
        roles: [
            "on_surface",
            "on_surface_variant",
            "outline",
            "outline_variant",
            "inverse_surface",
            "inverse_on_surface",
            "inverse_primary",
            "scrim",
        ],
    },
];

export default function Page() {
    const { resolvedTheme } = useTheme();
    const colors = THEME_TOKENS[resolvedTheme].colors as Record<string, string>;

    return (
        <PageFrame
            title="Colors"
            description={`The roles of ${THEME_TOKENS[resolvedTheme].name}. Change the theme in the bar to see them change.`}
        >
            <div className="d-flex flex-column gap-4 mb-4">
                {GROUPS.map((group) => (
                    <Section key={group.title} title={group.title}>
                        <Row xs={2} md={4} xl={6} className="g-3">
                            {group.roles.map((role) => (
                                <Col key={role}>
                                    <div
                                        className="swatch mb-2"
                                        style={{ backgroundColor: `var(--tbf-sys-color-${role.replaceAll("_", "-")})` }}
                                    />
                                    <div className="small fw-medium text-break">{role.replaceAll("_", "-")}</div>
                                    <code className="small">{colors[role]}</code>
                                </Col>
                            ))}
                        </Row>
                    </Section>
                ))}
            </div>
        </PageFrame>
    );
}
