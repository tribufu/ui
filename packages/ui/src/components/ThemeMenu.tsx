// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Fragment } from "react";
import { Dropdown } from "react-bootstrap";
import { LuPalette } from "react-icons/lu";
import type { ThemeKind } from "@tribufu/tokens";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import { useTheme } from "../hooks/useTheme.js";

export interface ThemeMenuProps {
    /** Lists the collectible themes too, as the profile of a player does. */
    collectible?: boolean;
}

/** Picks the theme of the page: Auto, the products, accessibility and, when asked, the collectible ones. */
export default function ThemeMenu({ collectible }: ThemeMenuProps) {
    const { t } = useUiTranslation();
    const { theme, themes, setTheme } = useTheme();
    const kinds = (["product", "accessibility", "collectible"] satisfies ThemeKind[]).filter(
        (kind) => (collectible || kind !== "collectible") && themes.some((item) => item.kind === kind),
    );

    return (
        <Dropdown align="end">
            <Dropdown.Toggle
                variant="link"
                className="d-flex align-items-center gap-2"
                aria-label={t("theme")}
                title={t("theme")}
            >
                <LuPalette size={22} />
            </Dropdown.Toggle>
            <Dropdown.Menu className="theme-menu">
                {kinds.map((kind, index) => (
                    <Fragment key={kind}>
                        {index > 0 && <Dropdown.Divider />}
                        <Dropdown.Header>{t(`theme_${kind}`)}</Dropdown.Header>
                        {kind === "product" && (
                            <Dropdown.Item active={theme === "auto"} onClick={() => setTheme("auto")}>
                                {t("theme_auto")}
                            </Dropdown.Item>
                        )}
                        {themes.filter((item) => item.kind === kind).map((item) => (
                            <Dropdown.Item key={item.id} active={theme === item.id} onClick={() => setTheme(item.id)}>
                                {item.name}
                            </Dropdown.Item>
                        ))}
                    </Fragment>
                ))}
            </Dropdown.Menu>
        </Dropdown>
    );
}
