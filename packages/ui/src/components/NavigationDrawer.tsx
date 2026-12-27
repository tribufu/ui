// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useId, type ReactNode } from "react";
import { Offcanvas } from "react-bootstrap";
import SideBar, { type SideBarProps } from "./SideBar.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface NavigationDrawerProps extends Pick<SideBarProps, "items" | "endItems" | "label"> {
    title: ReactNode;
    show: boolean;
    onHide: () => void;
    placement?: "start" | "bottom";
}

/** The expanded sidebar in an offcanvas below `xl`, closed by selecting a destination. */
export default function NavigationDrawer({
    title,
    show,
    onHide,
    placement = "start",
    items,
    endItems,
    label,
}: NavigationDrawerProps) {
    const { t } = useUiTranslation();
    const titleId = useId();

    return (
        <Offcanvas
            show={show}
            onHide={onHide}
            placement={placement}
            className={`navigation-drawer d-xl-none${placement === "bottom" ? " h-auto" : ""}`}
            aria-labelledby={titleId}
        >
            <Offcanvas.Header closeButton closeLabel={t("close")}>
                <Offcanvas.Title id={titleId}>{title}</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <SideBar items={items} endItems={endItems} inDrawer label={label} onNavigate={onHide} />
            </Offcanvas.Body>
        </Offcanvas>
    );
}
