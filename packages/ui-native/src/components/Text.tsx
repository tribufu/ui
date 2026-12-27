// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Text as NativeText, type TextProps as NativeTextProps, type TextStyle } from "react-native";
import { useTheme } from "../hooks/useTheme.js";
import type { FontWeight } from "../types/FontWeight.js";
import type { TypeRole } from "../types/NativeTheme.js";

export interface TextProps extends NativeTextProps {
    /** The role of the type scale. */
    variant?: TypeRole;
    /** Replaces the weight of the role. */
    weight?: FontWeight;
    /** The quieter color of secondary text. */
    muted?: boolean;
    color?: string;
    align?: TextStyle["textAlign"];
}

const WEIGHTS = { regular: "400", medium: "500", semibold: "600", bold: "700" } as const;

export default function Text({ variant = "body_large", weight, muted, color, align, style, ...props }: TextProps) {
    const { tokens, fonts } = useTheme();
    const { weight: roleWeight, ...type } = tokens.typescale[variant];
    const fontWeight = weight ?? roleWeight;

    return (
        <NativeText
            {...props}
            style={[
                type,
                // A family that holds one weight must not be asked for another, or the system fakes it.
                fonts ? { fontFamily: fonts[fontWeight] } : { fontWeight: WEIGHTS[fontWeight] },
                { color: color ?? (muted ? tokens.colors.on_surface_variant : tokens.colors.on_surface) },
                align && { textAlign: align },
                style,
            ]}
        />
    );
}
