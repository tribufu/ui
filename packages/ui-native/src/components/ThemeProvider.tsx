// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { DEFAULT_DARK_THEME, DEFAULT_LIGHT_THEME, THEME_TOKENS, type Theme } from "@tribufu/tokens";
import { useMemo, useState, type ReactNode } from "react";
import { useColorScheme } from "react-native";
import { ThemeContext, type ThemeChoice } from "../contexts/ThemeContext.js";
import type { Fonts } from "../types/Fonts.js";
import { createTheme } from "../utils/createTheme.js";

export interface ThemeProviderProps {
    children?: ReactNode;
    /** The themes the app can take: the ones of `@tribufu/tokens` by default, or those of a package built with it. */
    themes?: Record<string, Theme>;
    /** The themes that `auto` resolves to. */
    lightTheme?: string;
    darkTheme?: string;
    /** The first theme, such as the stored choice; `auto` follows the system. */
    defaultTheme?: ThemeChoice;
    /** The family of each weight, once the app has loaded them. Without it the text takes the font of the system. */
    fonts?: Fonts;
    /** Called with each choice made, for the app to store it. */
    onThemeChange?: (theme: ThemeChoice) => void;
}

/** Gives the theme to the components under it. */
export default function ThemeProvider({
    children,
    themes = THEME_TOKENS,
    lightTheme = DEFAULT_LIGHT_THEME,
    darkTheme = DEFAULT_DARK_THEME,
    defaultTheme = "auto",
    fonts,
    onThemeChange,
}: ThemeProviderProps) {
    const colorScheme = useColorScheme();
    const available = useMemo(() => Object.values(themes).map(createTheme), [themes]);
    // A stored choice can name a theme that no longer exists.
    const [theme, setThemeState] = useState<ThemeChoice>(defaultTheme in themes ? defaultTheme : "auto");

    const resolvedTheme = theme === "auto" ? (colorScheme === "dark" ? darkTheme : lightTheme) : theme;
    const tokens = available.find((item) => item.id === resolvedTheme);
    if (!tokens) {
        throw new Error(`The theme ${resolvedTheme} is not in the themes of the ThemeProvider`);
    }

    const value = useMemo(
        () => ({
            theme,
            resolvedTheme,
            tokens,
            themes: available,
            lightTheme,
            darkTheme,
            fonts,
            setTheme: (next: ThemeChoice) => {
                setThemeState(next);
                onThemeChange?.(next);
            },
        }),
        [theme, resolvedTheme, tokens, available, lightTheme, darkTheme, fonts, onThemeChange],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
