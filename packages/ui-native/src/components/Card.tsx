// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { View, type ViewProps } from "react-native";
import { useTokens } from "../hooks/useTokens.js";

export default function Card({ style, ...props }: ViewProps) {
    const { colors, border, shape } = useTokens();

    return (
        <View
            {...props}
            style={[
                {
                    backgroundColor: colors.surface_container_low,
                    borderColor: colors.outline_variant,
                    borderWidth: border.width,
                    borderRadius: shape.corner_medium,
                    overflow: "hidden",
                },
                style,
            ]}
        />
    );
}
