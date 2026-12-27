// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { NativeTheme } from "../types/NativeTheme.js";
import { useTheme } from "./useTheme.js";

/** The values of the theme on the screen. */
export function useTokens(): NativeTheme {
    return useTheme().tokens;
}
