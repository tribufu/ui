// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState, type SubmitEvent } from "react";
import { Alert, Button, Col, FloatingLabel, Form, InputGroup, Row } from "react-bootstrap";
import { SearchField, Section } from "@tribufu/ui";

export default function ComponentForms() {
    const [search, setSearch] = useState("");
    const [validated, setValidated] = useState(false);
    const [saved, setSaved] = useState(false);
    const [slots, setSlots] = useState(32);

    function save(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const valid = form.checkValidity();
        setValidated(true);
        setSaved(valid);
        if (!valid) {
            form.querySelector<HTMLInputElement>("input:invalid")?.focus();
        }
    }

    return (
        <>
            <Section title="Form controls and help text">
                <Row className="g-3">
                    <Form.Group as={Col} md={6} controlId="demo-email">
                        <Form.Label>Contact email</Form.Label>
                        <Form.Control type="email" placeholder="admin@example.com" aria-describedby="demo-email-help" />
                        <Form.Text id="demo-email-help">Receives notices about server uptime.</Form.Text>
                    </Form.Group>
                    <Form.Group as={Col} md={6} controlId="demo-game">
                        <Form.Label>Game</Form.Label>
                        <Form.Select defaultValue="minecraft">
                            <option value="minecraft">Minecraft</option>
                            <option value="ark">ARK</option>
                            <option value="palworld">Palworld</option>
                        </Form.Select>
                    </Form.Group>
                    <Form.Group as={Col} md={6} controlId="demo-description">
                        <Form.Label>Description</Form.Label>
                        <Form.Control as="textarea" rows={3} />
                    </Form.Group>
                    <Form.Group as={Col} md={6} controlId="demo-icon">
                        <Form.Label>Server icon</Form.Label>
                        <Form.Control type="file" accept="image/*" />
                    </Form.Group>
                    <Form.Group as={Col} md={6} controlId="demo-color">
                        <Form.Label>Server color</Form.Label>
                        <Form.Control type="color" defaultValue="#3f51b5" />
                    </Form.Group>
                    <Form.Group as={Col} md={6} controlId="demo-region">
                        <Form.Label>Assigned region</Form.Label>
                        <Form.Control plaintext readOnly defaultValue="São Paulo" />
                    </Form.Group>
                    <Col md={6}>
                        <Form.Label htmlFor="demo-search">Search</Form.Label>
                        <SearchField
                            id="demo-search"
                            value={search}
                            onChange={setSearch}
                            placeholder="Search servers"
                        />
                    </Col>
                </Row>
            </Section>
            <Section title="Checks, radios, switches and range">
                <Row className="g-3">
                    <Col md={6}>
                        <fieldset>
                            <legend className="fs-6">Access</legend>
                            <Form.Check id="demo-whitelist" label="Whitelist" defaultChecked />
                            <Form.Switch id="demo-public" label="Listed in Community" />
                        </fieldset>
                    </Col>
                    <Col md={6}>
                        <fieldset>
                            <legend className="fs-6">Region</legend>
                            <Form.Check
                                type="radio"
                                name="demo-location"
                                id="demo-sp"
                                label="São Paulo"
                                defaultChecked
                            />
                            <Form.Check type="radio" name="demo-location" id="demo-fra" label="Frankfurt" />
                        </fieldset>
                    </Col>
                    <Form.Group as={Col} md={6} controlId="demo-slots">
                        <Form.Label>Player slots ({slots})</Form.Label>
                        <Form.Range
                            min={8}
                            max={64}
                            step={8}
                            value={slots}
                            onChange={(event) => setSlots(Number(event.target.value))}
                        />
                    </Form.Group>
                </Row>
            </Section>
            <Section title="Input groups and floating labels">
                <Row className="g-3">
                    <Form.Group as={Col} md={6} controlId="demo-subdomain">
                        <Form.Label>Subdomain</Form.Label>
                        <InputGroup>
                            <Form.Control aria-describedby="demo-domain" placeholder="example" />
                            <InputGroup.Text id="demo-domain">.example.com</InputGroup.Text>
                        </InputGroup>
                    </Form.Group>
                    <Col md={6}>
                        <FloatingLabel controlId="demo-floating-name" label="Server name">
                            <Form.Control placeholder="Server name" />
                        </FloatingLabel>
                    </Col>
                </Row>
            </Section>
            <Section title="Form layout and validation">
                <Form noValidate validated={validated} onSubmit={save} onChange={() => setSaved(false)}>
                    <Row className="g-3 mb-3">
                        <Form.Group as={Col} md={6} controlId="demo-server">
                            <Form.Label>Server name</Form.Label>
                            <Form.Control required aria-describedby="demo-server-feedback" />
                            <Form.Control.Feedback id="demo-server-feedback" type="invalid">
                                Enter a server name.
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} md={6} controlId="demo-contact">
                            <Form.Label>Contact email</Form.Label>
                            <Form.Control type="email" required aria-describedby="demo-contact-feedback" />
                            <Form.Control.Feedback id="demo-contact-feedback" type="invalid">
                                Enter a valid email address.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>
                    <Button type="submit">Save</Button>
                    {saved && <Alert variant="success" className="mt-3 mb-0">Settings accepted.</Alert>}
                </Form>
            </Section>
            <Section title="Disabled controls">
                <fieldset disabled>
                    <Row className="g-3">
                        <Form.Group as={Col} md={6} controlId="demo-unavailable">
                            <Form.Label>Version</Form.Label>
                            <Form.Control defaultValue="Managed by provider" />
                        </Form.Group>
                        <Col md={6} className="align-self-end">
                            <Form.Check id="demo-auto-updates" label="Automatic updates" defaultChecked />
                        </Col>
                    </Row>
                </fieldset>
            </Section>
        </>
    );
}
