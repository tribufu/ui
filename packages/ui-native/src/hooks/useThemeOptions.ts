// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useTheme } from "./useTheme.js";
import { useUiTranslation } from "./useUiTranslation.js";

export interface ThemeSelectOption {
    value: string;
    label: string;
}

/** The choices of theme for a list or a select: Auto, light and dark, then the ids asked for. */
export function useThemeOptions(others: string[] = []): ThemeSelectOption[] {
    const { t } = useUiTranslation();
    const { themes, lightTheme, darkTheme } = useTheme();

    return [
        { value: "auto", label: t("theme_auto") },
        { value: lightTheme, label: t("theme_light") },
        { value: darkTheme, label: t("theme_dark") },
        ...themes.filter(({ id }) => others.includes(id)).map(({ id, name }) => ({ value: id, label: name })),
    ];
}
