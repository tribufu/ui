// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { cloneElement, useState } from "react";
import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router";
import { LuEllipsis } from "react-icons/lu";
import NavigationDrawer from "./NavigationDrawer.js";
import { isActivePath } from "./SideBar.js";
import type { SideBarItem } from "../types/NavItem.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface MobileTabsProps {
    items: SideBarItem[];
}

/** Four tabs fit a phone; past five, the rest go behind More. */
const MAX_TABS = 4;
const ICON_SIZE = 20;

/** The sections of the side bar, at the bottom of the screen below `md`. */
export default function MobileTabs({ items }: MobileTabsProps) {
    const { t } = useUiTranslation();
    const moreLabel = t("more");
    const { pathname } = useLocation();
    const [showMore, setShowMore] = useState(false);
    const overflow = items.length > MAX_TABS + 1;
    const tabs = overflow ? items.slice(0, MAX_TABS) : items;
    const rest = overflow ? items.slice(MAX_TABS) : [];

    return (
        <nav className="mobile-tabs d-md-none flex-shrink-0 border-top" aria-label={t("sections")}>
            <Nav variant="pills" className="flex-nowrap">
                {tabs.map((item) => {
                    const props = {
                        active: isActivePath(pathname, item),
                        className: "mobile-tab d-flex flex-column align-items-center gap-1",
                    };
                    const content = (
                        <>
                            {cloneElement(item.icon, { size: ICON_SIZE })}
                            <span className="mobile-tab-label">{item.label}</span>
                        </>
                    );
                    return item.to ? (
                        <Nav.Link
                            as={Link}
                            to={item.to}
                            key={item.to}
                            aria-current={props.active ? (pathname === item.to ? "page" : "location") : undefined}
                            {...props}
                        >
                            {content}
                        </Nav.Link>
                    ) : (
                        <Nav.Link as="button" type="button" key={item.label} onClick={item.onClick} {...props}>
                            {content}
                        </Nav.Link>
                    );
                })}
                {overflow && (
                    <Nav.Link
                        as="button"
                        type="button"
                        aria-haspopup="dialog"
                        aria-expanded={showMore}
                        active={rest.some((item) => isActivePath(pathname, item))}
                        className="mobile-tab d-flex flex-column align-items-center gap-1"
                        onClick={() => setShowMore(true)}
                    >
                        <LuEllipsis size={ICON_SIZE} />
                        <span className="mobile-tab-label">{moreLabel}</span>
                    </Nav.Link>
                )}
            </Nav>
            <NavigationDrawer
                title={moreLabel}
                show={showMore}
                onHide={() => setShowMore(false)}
                placement="bottom"
                items={rest}
                label={moreLabel}
            />
        </nav>
    );
}
