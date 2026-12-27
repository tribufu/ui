// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface TitleBarProps {
    /** The menus of the app, at the start. */
    menus?: ReactNode;
    /** The window title, in the middle. */
    title?: ReactNode;
    /** Toggles and the window buttons, at the end. */
    end?: ReactNode;
}

/** The bar of a window that draws its own frame: menus, title and window buttons in one. */
export default function TitleBar({ menus, title, end }: TitleBarProps) {
    return (
        <header className="title-bar d-flex align-items-center flex-shrink-0 border-bottom">
            <div className="title-bar-side d-flex align-items-center">{menus}</div>
            <div className="title-bar-title text-truncate">{title}</div>
            <div className="title-bar-side d-flex align-items-center justify-content-end">{end}</div>
        </header>
    );
}
