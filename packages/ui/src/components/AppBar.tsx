// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Button, Container, Navbar } from "react-bootstrap";
import { LuMenu } from "react-icons/lu";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface AppBarProps {
    /** The mark and name of the product. */
    brand?: ReactNode;
    /** Beside the brand: the sections of a site shell, a service menu. */
    start?: ReactNode;
    /** The middle of the bar, usually the search field. */
    children?: ReactNode;
    /** The other end: notifications, the account. */
    end?: ReactNode;
    fluid?: boolean;
    /** Shows the menu button below `xl`, which opens the sections in an Offcanvas; the side bar shows from `xl`. */
    onMenu?: () => void;
}

/**
 * The top bar of every shell. The mark of the brand sits centered over the rail of a side bar, so it lines up with the
 * icons under it. Both sides take the same share, so the middle stays centered.
 */
export default function AppBar({ brand, start, children, end, fluid, onMenu }: AppBarProps) {
    const { t } = useUiTranslation();
    const menuLabel = t("menu");
    return (
        <Navbar className="app-bar border-bottom flex-shrink-0">
            <Container className="d-flex align-items-center gap-2" fluid={fluid}>
                <div className="app-bar-side d-flex align-items-center gap-2">
                    {onMenu && (
                        <Button
                            variant="link"
                            className="app-bar-toggle d-xl-none"
                            aria-label={menuLabel}
                            title={menuLabel}
                            onClick={onMenu}
                        >
                            <LuMenu size={22} />
                        </Button>
                    )}
                    {brand}
                    {start}
                </div>
                {children && <div className="app-bar-center d-none d-md-block">{children}</div>}
                <div className="app-bar-side d-flex align-items-center justify-content-end gap-2">{end}</div>
            </Container>
        </Navbar>
    );
}
