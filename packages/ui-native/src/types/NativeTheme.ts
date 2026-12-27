// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ColorRole, ThemeInfo } from "@tribufu/tokens";
import type { FontWeight } from "./FontWeight.js";

export type TypeRole =
    | "display_large"
    | "display_medium"
    | "display_small"
    | "headline_large"
    | "headline_medium"
    | "headline_small"
    | "title_large"
    | "title_medium"
    | "title_small"
    | "body_large"
    | "body_medium"
    | "body_small"
    | "label_large"
    | "label_medium"
    | "label_small";

export type Corner =
    | "corner_none"
    | "corner_extra_small"
    | "corner_small"
    | "corner_medium"
    | "corner_large"
    | "corner_extra_large"
    | "corner_full";

export type Space = "space_1" | "space_2" | "space_3" | "space_4" | "space_5";
export type Size = "app_bar" | "mobile_tabs" | "control";
export type Elevation = "level_4" | "level_5";
export type State = "hover" | "focus" | "pressed" | "dragged" | "disabled_content" | "disabled_container";
export type Duration = "duration_short" | "duration_medium" | "duration_long";

export interface NativeTypeStyle {
    fontSize: number;
    lineHeight: number;
    letterSpacing: number;
    weight: FontWeight;
}

/** A theme of the tokens under the same names, with its lengths and times as the numbers that React Native takes. */
export interface NativeTheme extends Omit<ThemeInfo, "id"> {
    id: string;
    colors: Record<ColorRole, string>;
    typescale: Record<TypeRole, NativeTypeStyle>;
    shape: Record<Corner, number>;
    space: Record<Space, number>;
    size: Record<Size, number>;
    border: { width: number };
    scrim: { opacity: number };
    /** Values of `boxShadow`. */
    elevation: Record<Elevation, string>;
    state: Record<State, number>;
    motion: Record<Duration, number>;
}
