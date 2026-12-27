// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Dropdown } from "react-bootstrap";
import { LuCheck, LuMoon, LuSun, LuSunMoon } from "react-icons/lu";
import { useTheme } from "../hooks/useTheme.js";
import type { ThemeChoice } from "../contexts/ThemeContext.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface ThemeSubmenuProps {
    /** The themes offered beside Auto: the light and the dark theme of the provider by default. */
    themes?: string[];
}

function iconOf(choice: ThemeChoice, colorScheme: string | undefined) {
    if (choice === "auto") {
        return <LuSunMoon aria-hidden="true" />;
    }
    return colorScheme === "dark" ? <LuMoon aria-hidden="true" /> : <LuSun aria-hidden="true" />;
}

/**
 * The choice of theme as an item of an account menu: it shows the current choice and opens the others beside it, the
 * way the language does. On a phone there is no room beside the menu, so the choices are listed in it.
 */
export default function ThemeSubmenu({ themes }: ThemeSubmenuProps) {
    const { t } = useUiTranslation();
    const { theme, themes: available, lightTheme, darkTheme, setTheme } = useTheme();
    const names: Record<string, string> = {
        [lightTheme]: t("theme_light"),
        [darkTheme]: t("theme_dark"),
    };
    const choices = [
        { id: "auto" as ThemeChoice, name: t("theme_auto"), icon: iconOf("auto", undefined) },
        ...(themes ?? [lightTheme, darkTheme]).map((id) => {
            const item = available.find((entry) => entry.id === id);
            return { id: id as ThemeChoice, name: names[id] ?? item?.name ?? id, icon: iconOf(id, item?.color_scheme) };
        }),
    ];
    const current = choices.find((choice) => choice.id === theme) ?? choices[0];

    const items = choices.map((choice) => (
        <Dropdown.Item
            as="button"
            type="button"
            key={choice.id}
            active={choice.id === theme}
            className="d-flex align-items-center gap-2"
            onClick={() => setTheme(choice.id)}
        >
            {choice.icon}
            <span className="flex-grow-1 text-start">{choice.name}</span>
            {choice.id === theme && <LuCheck className="flex-shrink-0" aria-hidden="true" />}
        </Dropdown.Item>
    ));

    return (
        <>
            <Dropdown drop="start" className="d-none d-md-block">
                <Dropdown.Toggle
                    as="button"
                    type="button"
                    bsPrefix="dropdown-item"
                    className="d-flex align-items-center justify-content-between gap-2"
                >
                    <span className="d-flex align-items-center gap-2">
                        {current.icon}
                        {t("theme")}
                    </span>
                    <span className="text-body-secondary">{current.name}</span>
                </Dropdown.Toggle>
                <Dropdown.Menu className="theme-submenu">{items}</Dropdown.Menu>
            </Dropdown>
            <div className="d-md-none" role="group" aria-label={t("theme")}>
                <Dropdown.Header>{t("theme")}</Dropdown.Header>
                {items}
            </div>
        </>
    );
}
