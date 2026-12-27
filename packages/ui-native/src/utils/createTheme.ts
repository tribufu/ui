// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { Theme } from "@tribufu/tokens";
import type { FontWeight } from "../types/FontWeight.js";
import type { NativeTheme, NativeTypeStyle } from "../types/NativeTheme.js";

/** The smallest side of something to press with a finger, from the guidelines of Apple. */
const TOUCH_TARGET = 44;

function toNumbers<T extends string>(values: Record<string, string>): Record<T, number> {
    return Object.fromEntries(Object.entries(values).map(([name, value]) => [name, parseFloat(value)])) as Record<
        T,
        number
    >;
}

function toWeight(weight: number): FontWeight {
    if (weight >= 700) {
        return "bold";
    }
    if (weight >= 600) {
        return "semibold";
    }
    return weight >= 500 ? "medium" : "regular";
}

/**
 * Reads a theme of the tokens for React Native. The controls grow to the size of a finger, and the families, the
 * easings, the blur and the translucency of the overlays stay out: they only apply to the web.
 */
export function createTheme(theme: Theme): NativeTheme {
    const size = toNumbers<keyof NativeTheme["size"]>(theme.size);

    return {
        id: theme.id,
        name: theme.name,
        description: theme.description,
        family: theme.family,
        color_scheme: theme.color_scheme,
        kind: theme.kind,
        colors: theme.colors,
        typescale: Object.fromEntries(
            Object.entries(theme.typescale).map(([role, style]): [string, NativeTypeStyle] => [
                role,
                {
                    fontSize: parseFloat(style.size),
                    lineHeight: parseFloat(style.line_height),
                    letterSpacing: parseFloat(style.tracking),
                    weight: toWeight(style.weight),
                },
            ]),
        ) as NativeTheme["typescale"],
        shape: toNumbers(theme.shape),
        space: toNumbers(theme.space),
        size: { ...size, control: Math.max(size.control, TOUCH_TARGET) },
        border: { width: parseFloat(theme.border.width) },
        scrim: theme.scrim,
        elevation: theme.elevation as NativeTheme["elevation"],
        state: theme.state as NativeTheme["state"],
        motion: toNumbers(
            Object.fromEntries(Object.entries(theme.motion).filter(([name]) => name.startsWith("duration_"))),
        ),
    };
}
