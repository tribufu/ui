// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { NativeTheme, State } from "../types/NativeTheme.js";
import { alpha, mix } from "./color.js";

/** The part of the primary color in the layer, the same as in the Bootstrap layer of `@tribufu/ui`. */
const PRIMARY_AMOUNT = 0.55;

/** The translucent layer that a row takes while it is pressed or selected. */
export function stateLayer(tokens: NativeTheme, state: State): string {
    return alpha(mix(tokens.colors.on_surface, tokens.colors.primary, PRIMARY_AMOUNT), tokens.state[state]);
}
