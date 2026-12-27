// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Badge, Button, Col, Row } from "react-bootstrap";
import { THEMES, type ThemeInfo } from "@tribufu/tokens";
import { useTheme } from "@tribufu/ui";
import PageFrame from "~/components/PageFrame";

function ThemeCard({ theme }: { theme: ThemeInfo }) {
    const { theme: current, setTheme } = useTheme();
    const active = current === theme.id;

    return (
        <div data-tbf-theme={theme.id} data-bs-theme={theme.color_scheme} className="theme-preview h-100 p-3">
            <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                <div className="fw-medium text-truncate">{theme.name}</div>
                <div className="d-flex gap-1">
                    <Badge bg="secondary">{theme.color_scheme}</Badge>
                </div>
            </div>
            <div className="d-flex gap-1 mb-3">
                {["primary", "secondary", "tertiary", "surface-container-low", "outline-variant"].map((role) => (
                    <span
                        key={role}
                        className="theme-preview-chip"
                        style={{ backgroundColor: `var(--tbf-sys-color-${role})` }}
                    />
                ))}
            </div>
            <div className="card mb-3">
                <div className="card-header small">Card header</div>
                <div className="card-body small text-body-secondary py-2">Text on the surface of a card.</div>
            </div>
            <div className="d-flex gap-2">
                <Button size="sm" onClick={() => setTheme(theme.id)} disabled={active}>
                    {active ? "Applied" : "Apply"}
                </Button>
                <Button size="sm" variant="secondary">
                    Secondary
                </Button>
            </div>
        </div>
    );
}

function ThemeGrid({ themes }: { themes: ThemeInfo[] }) {
    return (
        <Row xs={1} sm={2} lg={3} xxl={4} className="g-3 mb-4">
            {themes.map((theme) => (
                <Col key={theme.id}>
                    <ThemeCard theme={theme} />
                </Col>
            ))}
        </Row>
    );
}

export default function Page() {
    const { theme, setTheme } = useTheme();
    const products = THEMES.filter((item) => item.kind === "product");
    const accessibility = THEMES.filter((item) => item.kind === "accessibility");

    return (
        <PageFrame
            title="Themes"
            description="A theme is a JSON file of tokens. Each preview below renders with its own theme."
            actions={
                <Button variant="secondary" onClick={() => setTheme("auto")} disabled={theme === "auto"}>
                    Follow the system
                </Button>
            }
        >
            <h5 className="mb-1">Products</h5>
            <p className="text-body-secondary">
                The look of an app. A project adds its own with the generator of the tokens.
            </p>
            <ThemeGrid themes={products} />
            <h5 className="mb-1">Accessibility</h5>
            <p className="text-body-secondary">Offered beside the look of the app.</p>
            <ThemeGrid themes={accessibility} />
        </PageFrame>
    );
}
