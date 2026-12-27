// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import type { IconType } from "../types/IconType.js";
import type { Variant } from "../types/Variant.js";
import { mix } from "../utils/color.js";
import { stateLayer } from "../utils/stateLayer.js";
import { VARIANT_ROLES } from "../utils/variantRoles.js";
import Text from "./Text.js";

export interface BadgeProps {
    bg?: Variant;
    icon?: IconType;
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

/** The part of the color of the variant in the background of its badge. */
const TINT = 0.12;

export default function Badge({ bg = "primary", icon: Icon, children, style }: BadgeProps) {
    const tokens = useTokens();
    const { colors, shape, space } = tokens;
    const { color, onContainer } = VARIANT_ROLES[bg];
    const background =
        bg === "secondary" ? stateLayer(tokens, "pressed") : mix(colors.surface_container_low, colors[color], TINT);

    return (
        <View
            style={[
                {
                    flexDirection: "row",
                    alignItems: "center",
                    alignSelf: "flex-start",
                    gap: space.space_1,
                    paddingVertical: 2,
                    paddingHorizontal: space.space_2,
                    backgroundColor: background,
                    borderRadius: shape.corner_small,
                },
                style,
            ]}
        >
            {Icon && <Icon size={12} color={colors[onContainer]} />}
            {children !== undefined && (
                <Text variant="label_medium" color={colors[onContainer]}>
                    {children}
                </Text>
            )}
        </View>
    );
}
