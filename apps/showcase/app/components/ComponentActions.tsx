// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState } from "react";
import {
    Button,
    ButtonGroup,
    ButtonToolbar,
    CloseButton,
    Dropdown,
    DropdownButton,
    SplitButton,
    ToggleButton,
    ToggleButtonGroup,
} from "react-bootstrap";
import { Link } from "react-router";
import { LuPlus } from "react-icons/lu";
import { Section } from "@tribufu/ui";
import { BOOTSTRAP_VARIANTS } from "./componentCategories";

export default function ComponentActions() {
    const [showNotice, setShowNotice] = useState(true);
    const [period, setPeriod] = useState("Day");
    const [action, setAction] = useState("");

    return (
        <>
            <Section title="Buttons">
                <div className="d-flex flex-wrap gap-2 mb-3">
                    {BOOTSTRAP_VARIANTS.map((variant) => (
                        <Button key={variant} variant={variant} className="text-capitalize">
                            {variant}
                        </Button>
                    ))}
                    <Link to="/components" className="btn btn-link">Component overview</Link>
                </div>
                <div className="d-flex flex-wrap gap-2 mb-3">
                    {BOOTSTRAP_VARIANTS.filter((variant) => variant !== "secondary").map((variant) => (
                        <Button key={variant} variant={`outline-${variant}`} className="text-capitalize">
                            {variant}
                        </Button>
                    ))}
                </div>
                <div className="d-flex flex-wrap gap-2">
                    <Link to="/components/data" className="btn btn-primary d-inline-flex align-items-center gap-2">
                        <LuPlus /> Create server
                    </Link>
                    <Button disabled>Disabled</Button>
                    <ButtonGroup aria-label="Reporting period">
                        {["Day", "Week", "Month"].map((option) => (
                            <Button
                                key={option}
                                variant="secondary"
                                active={period === option}
                                aria-pressed={period === option}
                                onClick={() => setPeriod(option)}
                            >
                                {option}
                            </Button>
                        ))}
                    </ButtonGroup>
                </div>
            </Section>
            <Section title="Dropdowns">
                <div className="d-flex flex-wrap gap-2">
                    <Dropdown onSelect={(key) => key && setAction(key)}>
                        <Dropdown.Toggle variant="secondary" id="example-server-menu">
                            Server
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Header>Workspace</Dropdown.Header>
                            <Dropdown.Item as="button" eventKey="Overview" active={action === "Overview"}>
                                Overview
                            </Dropdown.Item>
                            <Dropdown.Item as="button" eventKey="Console" active={action === "Console"}>
                                Console
                            </Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item as="button" disabled>Delete</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                    <DropdownButton
                        id="example-region-menu"
                        title="Region"
                        variant="secondary"
                        onSelect={(key) => key && setAction(key)}
                    >
                        <Dropdown.Item as="button" eventKey="São Paulo">São Paulo</Dropdown.Item>
                        <Dropdown.Item as="button" eventKey="Frankfurt">Frankfurt</Dropdown.Item>
                    </DropdownButton>
                    <SplitButton
                        id="example-backup-menu"
                        title="Run backup"
                        toggleLabel="Backup options"
                        variant="secondary"
                        onClick={() => setAction("Run backup")}
                        onSelect={(key) => key && setAction(key)}
                    >
                        <Dropdown.Item as="button" eventKey="Schedule backup">Schedule backup</Dropdown.Item>
                    </SplitButton>
                </div>
                <div className="text-body-secondary mt-2" aria-live="polite">
                    {action && `Selected: ${action}`}
                </div>
            </Section>
            <Section title="Button toolbar and toggle buttons">
                <ButtonToolbar aria-label="Server view and filters" className="gap-2">
                    <ToggleButtonGroup type="radio" name="example-view" defaultValue="grid">
                        <ToggleButton id="example-grid" value="grid" variant="outline-secondary">
                            Grid
                        </ToggleButton>
                        <ToggleButton id="example-list" value="list" variant="outline-secondary">
                            List
                        </ToggleButton>
                    </ToggleButtonGroup>
                    <ToggleButtonGroup type="checkbox" defaultValue={["online"]}>
                        <ToggleButton id="example-online" value="online" variant="outline-secondary">
                            Online only
                        </ToggleButton>
                    </ToggleButtonGroup>
                </ButtonToolbar>
            </Section>
            <Section title="Close button">
                {showNotice ? (
                    <div className="d-flex justify-content-between align-items-center gap-3">
                        <span>A server update is ready to install.</span>
                        <CloseButton aria-label="Dismiss update notice" onClick={() => setShowNotice(false)} />
                    </div>
                ) : (
                    <Button variant="secondary" onClick={() => setShowNotice(true)}>Show notice</Button>
                )}
            </Section>
        </>
    );
}
