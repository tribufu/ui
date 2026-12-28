// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { DEFAULT_DARK_THEME, DEFAULT_LIGHT_THEME, THEMES } from "@tribufu/tokens";
import { ThemeContext, type ThemeChoice } from "../contexts/ThemeContext.js";
import type { ThemeOption } from "../types/ThemeOption.js";

export interface ThemeProviderProps {
    children?: ReactNode;
    /** The themes the page can take: the ones of `@tribufu/tokens` by default, or the list of a package built with it. */
    themes?: ThemeOption[];
    /** The themes that `auto` resolves to. */
    lightTheme?: string;
    darkTheme?: string;
    /** The theme before anything is stored; `auto` follows the system. */
    defaultTheme?: ThemeChoice;
    /** Where the choice is kept in `localStorage`; nothing is stored when empty. */
    storageKey?: string;
    /** Called with each choice made, for an app that keeps it somewhere else, such as a cookie. */
    onThemeChange?: (theme: ThemeChoice) => void;
}

const subscribeToNothing = () => () => {};
const DARK_QUERY = "(prefers-color-scheme: dark)";

function isThemeChoice(themes: ThemeOption[], value: string | null): value is ThemeChoice {
    return value === "auto" || themes.some((theme) => theme.id === value);
}

function readStored(themes: ThemeOption[], storageKey: string | undefined): ThemeChoice | null {
    if (!storageKey || typeof window === "undefined") {
        return null;
    }
    try {
        const value = window.localStorage.getItem(storageKey);
        return isThemeChoice(themes, value) ? value : null;
    } catch {
        return null;
    }
}

/**
 * Sets the theme on the root element: `data-tbf-theme` selects the tokens and `data-bs-theme` the color mode of
 * Bootstrap, which still draws a few parts (the close button, select arrows) by color mode. It does so once React runs:
 * a page written by a server also needs `ThemeScript`, or it is first drawn without its theme.
 */
export default function ThemeProvider({
    children,
    themes = THEMES,
    lightTheme = DEFAULT_LIGHT_THEME,
    darkTheme = DEFAULT_DARK_THEME,
    defaultTheme = "auto",
    storageKey = "tbf-theme",
    onThemeChange,
}: ThemeProviderProps) {
    const [theme, setThemeState] = useState<ThemeChoice>(() => readStored(themes, storageKey) ?? defaultTheme);
    const [systemDark, setSystemDark] = useState(
        () => typeof window !== "undefined" && window.matchMedia(DARK_QUERY).matches,
    );

    // A choice made in another tab or frame of the same app reaches this one too.
    useEffect(() => {
        const update = (event: StorageEvent) => {
            if (event.key === storageKey && isThemeChoice(themes, event.newValue)) {
                setThemeState(event.newValue);
            }
        };
        window.addEventListener("storage", update);
        return () => window.removeEventListener("storage", update);
    }, [themes, storageKey]);

    useEffect(() => {
        const media = window.matchMedia(DARK_QUERY);
        const update = () => setSystemDark(media.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    const resolvedTheme = theme === "auto" ? (systemDark ? darkTheme : lightTheme) : theme;
    const colorScheme = themes.find((item) => item.id === resolvedTheme)?.color_scheme ?? "light";

    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute("data-tbf-theme", resolvedTheme);
        root.setAttribute("data-bs-theme", colorScheme);
    }, [resolvedTheme, colorScheme]);

    // A server knows neither the choice nor the system, so what is drawn from them has to start as it wrote it.
    const hydrated = useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    );
    const shownTheme = hydrated ? theme : defaultTheme;
    const shownResolvedTheme = hydrated ? resolvedTheme : defaultTheme === "auto" ? lightTheme : defaultTheme;

    const value = useMemo(
        () => ({
            theme: shownTheme,
            resolvedTheme: shownResolvedTheme,
            themes,
            lightTheme,
            darkTheme,
            setTheme: (next: ThemeChoice) => {
                setThemeState(next);
                onThemeChange?.(next);
                if (storageKey) {
                    try {
                        window.localStorage.setItem(storageKey, next);
                    } catch {
                        // The choice still applies to this visit when storage is blocked.
                    }
                }
            },
        }),
        [shownTheme, shownResolvedTheme, themes, lightTheme, darkTheme, storageKey, onThemeChange],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
