// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState } from "react";
import { Breadcrumb, Container, Nav, Navbar, NavDropdown, Pagination, Tab, Tabs } from "react-bootstrap";
import { Link } from "react-router";
import { Accordion, Section } from "@tribufu/ui";

export default function ComponentNavigation() {
    const [destination, setDestination] = useState("overview");
    const [page, setPage] = useState(1);

    return (
        <>
            <Section title="Accordion" flush>
                <Accordion
                    flush
                    defaultActiveKey="access"
                    items={[
                        {
                            key: "access",
                            title: "Who can join the server?",
                            children: "Anyone on the allowlist can join with their account.",
                        },
                        {
                            key: "invitations",
                            title: "Where can I invite players?",
                            children: "Use the Invite players action on the server’s Members page.",
                        },
                    ]}
                />
            </Section>
            <Section title="Breadcrumb">
                <Breadcrumb>
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Home</Breadcrumb.Item>
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/components" }}>Components</Breadcrumb.Item>
                    <Breadcrumb.Item active>Navigation</Breadcrumb.Item>
                </Breadcrumb>
            </Section>
            <Section title="Navbar and navs">
                <Navbar expand="md" className="rounded bg-body-tertiary" aria-label="Server preview">
                    <Container fluid>
                        <Navbar.Brand as="span">Example Network</Navbar.Brand>
                        <Navbar.Toggle aria-controls="example-navbar" />
                        <Navbar.Collapse id="example-navbar">
                            <Nav activeKey={destination} onSelect={(key) => key && setDestination(key)}>
                                <Nav.Link as="button" eventKey="overview">Overview</Nav.Link>
                                <Nav.Link as="button" eventKey="players">Players</Nav.Link>
                                <NavDropdown title="Settings" id="example-navbar-settings">
                                    <NavDropdown.Item as="button" eventKey="backups">Backups</NavDropdown.Item>
                                    <NavDropdown.Item as="button" eventKey="access">Access</NavDropdown.Item>
                                </NavDropdown>
                            </Nav>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>
                <p className="mb-0 mt-2 text-body-secondary text-capitalize" aria-live="polite">{destination}</p>
            </Section>
            <Section title="Tabs">
                <Tabs id="example-tabs" defaultActiveKey="activity" className="mb-3">
                    <Tab eventKey="activity" title="Activity">Three players joined today.</Tab>
                    <Tab eventKey="backups" title="Backups">Last backup completed at 08:30.</Tab>
                    <Tab eventKey="billing" title="Billing" disabled />
                </Tabs>
            </Section>
            <Section title="Pagination">
                <nav aria-label="Server pages">
                    <Pagination className="mb-0">
                        <Pagination.Prev disabled={page === 1} onClick={() => setPage(page - 1)} />
                        {[1, 2, 3].map((number) => (
                            <Pagination.Item key={number} active={page === number} onClick={() => setPage(number)}>
                                {number}
                            </Pagination.Item>
                        ))}
                        <Pagination.Next disabled={page === 3} onClick={() => setPage(page + 1)} />
                    </Pagination>
                </nav>
            </Section>
        </>
    );
}
