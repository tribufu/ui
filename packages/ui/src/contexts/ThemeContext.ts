// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { createContext } from "react";
import type { ThemeOption } from "../types/ThemeOption.js";

/** The id of a theme, or `auto` for the light or dark theme that the system asks for. */
export type ThemeChoice = string;

export interface ThemeContextValue {
    /** What was chosen, `auto` included. */
    theme: ThemeChoice;
    /** The theme on the page, with `auto` resolved. */
    resolvedTheme: string;
    /** Every theme the page can take. */
    themes: ThemeOption[];
    /** The themes that `auto` resolves to. */
    lightTheme: string;
    darkTheme: string;
    setTheme: (theme: ThemeChoice) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
