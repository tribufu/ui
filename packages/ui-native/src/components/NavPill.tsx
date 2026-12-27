// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import type { NavItem } from "../types/NavItem.js";
import { stateLayer } from "../utils/stateLayer.js";
import Text from "./Text.js";

export interface NavPillProps extends Omit<NavItem, "key"> {
    iconSize?: number;
    /** Stacks the icon over a small label, as the bottom tabs do. */
    stacked?: boolean;
    style?: StyleProp<ViewStyle>;
}

export default function NavPill({
    label,
    icon: Icon,
    iconSize = 22,
    active,
    stacked,
    trailing,
    onPress,
    style,
}: NavPillProps) {
    const tokens = useTokens();
    const { colors, shape, size, space } = tokens;
    const color = active ? colors.on_secondary_container : colors.on_surface_variant;

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole={stacked ? "tab" : "button"}
            accessibilityState={{ selected: active }}
            accessibilityLabel={label}
            style={({ pressed }) => [
                {
                    flexDirection: stacked ? "column" : "row",
                    alignItems: "center",
                    justifyContent: stacked ? "center" : "flex-start",
                    gap: stacked ? 2 : space.space_2,
                    minWidth: 0,
                    minHeight: size.control,
                    paddingVertical: stacked ? space.space_1 : 0,
                    paddingHorizontal: stacked ? space.space_1 : space.space_3,
                    borderRadius: shape.corner_small,
                    backgroundColor: active
                        ? colors.secondary_container
                        : pressed
                          ? stateLayer(tokens, "pressed")
                          : "transparent",
                },
                style,
            ]}
        >
            {Icon && <Icon size={iconSize} color={color} />}
            <Text
                variant={stacked ? "label_medium" : "body_large"}
                weight="medium"
                color={color}
                numberOfLines={1}
                style={stacked ? { maxWidth: "100%", letterSpacing: 0 } : { flexShrink: 1 }}
            >
                {label}
            </Text>
            {trailing}
        </Pressable>
    );
}
