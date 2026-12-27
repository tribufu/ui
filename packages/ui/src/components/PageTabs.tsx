// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Badge, Dropdown, Nav } from "react-bootstrap";
import { Link } from "react-router";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface PageTab {
    key: string;
    label: string;
    icon?: ReactNode;
    count?: number;
    /** A tab that is its own page; without it the tab is a key of the page, usually kept in `?tab=`. */
    to?: string;
}

export interface PageTabsProps {
    tabs: PageTab[];
    activeKey: string;
    onSelect?: (key: string) => void;
    /** Names the tabs for screen readers. */
    label?: string;
    /** The space below the tabs, `mb-4` by default; `mb-0` in a stack that spaces its blocks with a gap. */
    className?: string;
}

function TabContent({ tab }: { tab: PageTab }) {
    return (
        <>
            {tab.icon}
            <span className="text-truncate">{tab.label}</span>
            {tab.count !== undefined && (
                <Badge bg="secondary" className="page-tabs-count">
                    {tab.count.toLocaleString()}
                </Badge>
            )}
        </>
    );
}

/**
 * The sections of a page. From `md` up they are underlined tabs. On phones, where a row of tabs would wrap
 * or hide behind a scroll nobody sees, they become one menu that names the open section.
 */
export default function PageTabs({ tabs, activeKey, onSelect, label, className = "mb-4" }: PageTabsProps) {
    const { t } = useUiTranslation();
    label ??= t("sections");
    const active = tabs.find((tab) => tab.key === activeKey) ?? tabs[0];

    return (
        <div className={`page-tabs ${className}`}>
            <Nav
                as="nav"
                variant="underline"
                className="d-none d-md-flex"
                aria-label={label}
                activeKey={activeKey}
                onSelect={(key) => key && onSelect?.(key)}
            >
                {tabs.map((tab) => (
                    <Nav.Item key={tab.key}>
                        {tab.to ? (
                            <Nav.Link
                                as={Link}
                                to={tab.to}
                                eventKey={tab.key}
                                aria-current={tab.key === activeKey ? "page" : undefined}
                                className="page-tabs-link"
                            >
                                <TabContent tab={tab} />
                            </Nav.Link>
                        ) : (
                            <Nav.Link
                                as="button"
                                type="button"
                                eventKey={tab.key}
                                aria-pressed={tab.key === activeKey}
                                className="page-tabs-link"
                            >
                                <TabContent tab={tab} />
                            </Nav.Link>
                        )}
                    </Nav.Item>
                ))}
            </Nav>
            <Dropdown className="d-md-none" onSelect={(key) => key && onSelect?.(key)}>
                <Dropdown.Toggle variant="secondary" className="page-tabs-toggle" aria-label={label}>
                    {active && <TabContent tab={active} />}
                </Dropdown.Toggle>
                <Dropdown.Menu className="w-100">
                    {tabs.map((tab) =>
                        tab.to ? (
                            <Dropdown.Item
                                key={tab.key}
                                as={Link}
                                to={tab.to}
                                active={tab.key === activeKey}
                                className="page-tabs-link"
                            >
                                <TabContent tab={tab} />
                            </Dropdown.Item>
                        ) : (
                            <Dropdown.Item
                                key={tab.key}
                                eventKey={tab.key}
                                active={tab.key === activeKey}
                                className="page-tabs-link"
                            >
                                <TabContent tab={tab} />
                            </Dropdown.Item>
                        ),
                    )}
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
}
