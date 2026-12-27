// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { createContext } from "react";
import type { Fonts } from "../types/Fonts.js";
import type { NativeTheme } from "../types/NativeTheme.js";

/** The id of a theme, or `auto` for the light or dark theme that the system asks for. */
export type ThemeChoice = string;

export interface ThemeContextValue {
    /** What was chosen, `auto` included. */
    theme: ThemeChoice;
    /** The theme on the screen, with `auto` resolved. */
    resolvedTheme: string;
    /** The values of the theme on the screen. */
    tokens: NativeTheme;
    /** Every theme the app can take. */
    themes: NativeTheme[];
    /** The themes that `auto` resolves to. */
    lightTheme: string;
    darkTheme: string;
    fonts?: Fonts;
    setTheme: (theme: ThemeChoice) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
