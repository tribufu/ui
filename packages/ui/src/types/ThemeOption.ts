// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ColorScheme, ThemeKind } from "@tribufu/tokens";

/** A theme the page can take, as the `THEMES` list of the tokens describes it. */
export interface ThemeOption {
    id: string;
    name: string;
    color_scheme: ColorScheme;
    kind: ThemeKind;
}
