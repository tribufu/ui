// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState } from "react";
import { Button, Col, Collapse, Container, Fade, Ratio, Row, Stack } from "react-bootstrap";
import { Section } from "@tribufu/ui";

export default function ComponentLayout() {
    const [expanded, setExpanded] = useState(false);
    const [visible, setVisible] = useState(false);

    return (
        <>
            <Section title="Grid">
                <Container fluid className="px-0">
                    <Row className="g-2">
                        <Col md={8}>
                            <div className="rounded bg-body-tertiary p-3">Main column</div>
                        </Col>
                        <Col md={4}>
                            <div className="rounded bg-body-tertiary p-3">Aside</div>
                        </Col>
                    </Row>
                </Container>
            </Section>
            <Section title="Stack">
                <Stack gap={2}>
                    <div className="rounded bg-body-tertiary p-2">Server</div>
                    <Stack direction="horizontal" gap={2}>
                        <div className="rounded bg-body-tertiary p-2">São Paulo</div>
                        <div className="rounded bg-body-tertiary p-2 ms-auto">Online</div>
                    </Stack>
                </Stack>
            </Section>
            <Section title="Aspect ratio">
                <div className="col-12 col-sm-6">
                    <Ratio aspectRatio="16x9">
                        <div className="d-flex align-items-center justify-content-center rounded bg-body-tertiary">
                            16:9
                        </div>
                    </Ratio>
                </div>
            </Section>
            <Section title="Collapse and fade">
                <div className="d-flex flex-wrap gap-2">
                    <Button
                        variant="secondary"
                        aria-controls="example-collapse"
                        aria-expanded={expanded}
                        onClick={() => setExpanded(!expanded)}
                    >
                        Toggle collapse
                    </Button>
                    <Button
                        variant="secondary"
                        aria-controls="example-fade"
                        aria-expanded={visible}
                        onClick={() => setVisible(!visible)}
                    >
                        Toggle fade
                    </Button>
                </div>
                <Collapse in={expanded}>
                    <div id="example-collapse">
                        <p className="mt-3 mb-0">The activity panel expands to fit its content.</p>
                    </div>
                </Collapse>
                <div id="example-fade">
                    <Fade in={visible} mountOnEnter unmountOnExit>
                        <p className="mt-3 mb-0">The status message fades into view.</p>
                    </Fade>
                </div>
            </Section>
        </>
    );
}
