// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { DEFAULT_DARK_THEME, DEFAULT_LIGHT_THEME, THEMES } from "@tribufu/tokens";
import type { ThemeProviderProps } from "./ThemeProvider.js";

export type ThemeScriptProps = Pick<
    ThemeProviderProps,
    "themes" | "lightTheme" | "darkTheme" | "defaultTheme" | "storageKey"
>;

/** Runs in the browser from its own source, so it can use nothing from outside of it. */
const SCRIPT = `(({ schemes, light, dark, initial, key }) => {
    let theme = null;
    try { theme = key ? localStorage.getItem(key) : null; } catch {}
    if (theme !== "auto" && !Object.hasOwn(schemes, theme)) theme = initial;
    if (theme === "auto") theme = matchMedia("(prefers-color-scheme: dark)").matches ? dark : light;
    document.documentElement.setAttribute("data-tbf-theme", theme);
    document.documentElement.setAttribute("data-bs-theme", schemes[theme] ?? "light");
})`;

/**
 * Sets the theme before anything is drawn, so a page written by a server never flashes in another one. It goes in the
 * `head`, with the same props as the `ThemeProvider`, and the `html` needs `suppressHydrationWarning`.
 */
export default function ThemeScript({
    themes = THEMES,
    lightTheme = DEFAULT_LIGHT_THEME,
    darkTheme = DEFAULT_DARK_THEME,
    defaultTheme = "auto",
    storageKey = "tbf-theme",
}: ThemeScriptProps) {
    const options = JSON.stringify({
        schemes: Object.fromEntries(themes.map((theme) => [theme.id, theme.color_scheme])),
        light: lightTheme,
        dark: darkTheme,
        initial: defaultTheme,
        key: storageKey,
    }).replaceAll("<", "\\u003c");

    return <script dangerouslySetInnerHTML={{ __html: `${SCRIPT}(${options})` }} />;
}
