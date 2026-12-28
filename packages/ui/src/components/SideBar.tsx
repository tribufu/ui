// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { cloneElement, Fragment, type MouseEvent } from "react";
import { Nav } from "react-bootstrap";
import { LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import { Link, useLocation } from "react-router";
import type { NavItem, SideBarItem } from "../types/NavItem.js";
import SideBarGroup from "./SideBarGroup.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface SideBarProps {
    items: SideBarItem[];
    id?: string;
    /** At the foot of the bar, below the collapse button: settings, help, an assistant. */
    endItems?: SideBarItem[];
    /** Shows an icon rail with tooltips for the labels. */
    collapsed?: boolean;
    onToggleCollapsed?: () => void;
    /** Uses the available width and shows the expanded navigation inside an offcanvas. */
    inDrawer?: boolean;
    onNavigate?: () => void;
    /** Names the bar for screen readers. */
    label?: string;
}

/** Icons keep the size of the bars in both states, so a rail only takes the labels away. */
const ICON_SIZE = 20;

export function isActivePath(pathname: string, item: SideBarItem): boolean {
    if (item.children?.some((child) => isActivePath(pathname, child))) {
        return true;
    }
    if (!item.to) {
        return !!item.active;
    }
    return item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);
}

/**
 * The sections of an app in a desktop sidebar, icon rail, or navigation drawer.
 */
export default function SideBar({
    items,
    id,
    endItems = [],
    collapsed: collapseRequested,
    onToggleCollapsed,
    inDrawer = false,
    onNavigate,
    label,
}: SideBarProps) {
    const { t } = useUiTranslation();
    const { pathname } = useLocation();
    const collapsed = !inDrawer && collapseRequested;
    const canToggle = !inDrawer && Boolean(onToggleCollapsed);
    const toggle = collapsed ? t("expand_sidebar") : t("collapse_sidebar");
    const Container = inDrawer ? "div" : "aside";
    const layoutClass = inDrawer
        ? "side-bar-drawer d-flex"
        : // Below `xl` the page needs the room: the bar is hidden and the menu button of the app bar opens it in the
          // navigation drawer, with every destination.
          "d-none d-xl-flex flex-shrink-0 border-end overflow-hidden";

    function navigate(event: MouseEvent<HTMLElement>) {
        if (
            !event.defaultPrevented &&
            event.button === 0 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey
        ) {
            onNavigate?.();
        }
    }

    function renderDestination(item: NavItem) {
        const active = isActivePath(pathname, item);
        const content = (
            <>
                {cloneElement(item.icon, { size: ICON_SIZE })}
                {!collapsed && <span className="text-truncate">{item.label}</span>}
            </>
        );
        const common = {
            active,
            title: collapsed ? item.label : undefined,
            "aria-label": collapsed ? item.label : undefined,
        };

        return item.to ? (
            <Nav.Link
                as={Link}
                to={item.to}
                aria-current={active ? (pathname === item.to ? "page" : "location") : undefined}
                onClick={navigate}
                {...common}
            >
                {content}
            </Nav.Link>
        ) : (
            <Nav.Link
                as="button"
                type="button"
                aria-pressed={active}
                onClick={() => {
                    item.onClick?.();
                    onNavigate?.();
                }}
                {...common}
            >
                {content}
            </Nav.Link>
        );
    }

    function renderItem(item: SideBarItem, index: number) {
        const sectionLabel = collapsed ? undefined : item.sectionLabel;
        // A separator only parts an item from the one above it, so the first of a list has none, even in the rail.
        const showSeparator = index > 0 && (item.separated || (collapsed && Boolean(item.sectionLabel)));

        return (
            <Fragment key={item.to ?? item.label}>
                {sectionLabel ? (
                    <div className="side-bar-section-title" role="heading" aria-level={2}>
                        {sectionLabel}
                    </div>
                ) : (
                    showSeparator && <div className="side-bar-separator" role="separator" />
                )}
                {item.children?.length ? (
                    <SideBarGroup
                        label={item.label}
                        icon={cloneElement(item.icon, { size: ICON_SIZE })}
                        activePath={isActivePath(pathname, item) ? pathname : undefined}
                        railLink={collapsed ? renderDestination(item) : undefined}
                    >
                        {item.children.map((child, i) => renderItem(child, i))}
                    </SideBarGroup>
                ) : (
                    renderDestination(item)
                )}
            </Fragment>
        );
    }

    return (
        <Container id={id} className={`side-bar${collapsed ? " side-bar-collapsed" : ""} flex-column ${layoutClass}`}>
            <Nav
                as="nav"
                aria-label={label ?? t("sections")}
                variant="pills"
                className="side-bar-content d-flex flex-column flex-nowrap flex-grow-1"
            >
                <div className="side-bar-nav side-bar-scroll d-flex flex-column flex-grow-1 gap-1">
                    {items.map((item, i) => renderItem(item, i))}
                </div>
                {(endItems.length > 0 || canToggle) && (
                    <div className="side-bar-nav side-bar-footer d-flex flex-column flex-shrink-0 gap-1">
                        {canToggle && (
                            <Nav.Link
                                as="button"
                                type="button"
                                aria-controls={id}
                                aria-expanded={!collapsed}
                                aria-label={toggle}
                                title={toggle}
                                onClick={onToggleCollapsed}
                            >
                                {collapsed ? (
                                    <LuPanelLeftOpen size={ICON_SIZE} />
                                ) : (
                                    <LuPanelLeftClose size={ICON_SIZE} />
                                )}
                                {!collapsed && <span className="text-truncate">{toggle}</span>}
                            </Nav.Link>
                        )}
                        {endItems.map((item, i) => renderItem(item, i))}
                    </div>
                )}
            </Nav>
        </Container>
    );
}
