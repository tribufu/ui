// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useContext, type ReactNode } from "react";
import { Pressable } from "react-native";
import { DropdownContext } from "../contexts/DropdownContext.js";
import { useTokens } from "../hooks/useTokens.js";
import type { IconType } from "../types/IconType.js";
import { stateLayer } from "../utils/stateLayer.js";
import Text from "./Text.js";

export interface DropdownItemProps {
    label?: string;
    icon?: IconType;
    /** Draws the item as something that destroys or leaves. */
    danger?: boolean;
    /** Something at the end of the item, such as the current choice. */
    trailing?: ReactNode;
    /** Takes the place of the icon, the label and the end. */
    children?: ReactNode;
    /** Keeps the menu open after the press. */
    keepOpen?: boolean;
    onPress?: () => void;
}

export default function DropdownItem({
    label,
    icon: Icon,
    danger,
    trailing,
    children,
    keepOpen,
    onPress,
}: DropdownItemProps) {
    const tokens = useTokens();
    const { colors, size, space } = tokens;
    const { hide } = useContext(DropdownContext);
    const color = danger ? colors.error : colors.on_surface;

    return (
        <Pressable
            accessibilityRole="menuitem"
            onPress={() => {
                if (!keepOpen) {
                    hide();
                }
                onPress?.();
            }}
            style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: space.space_2,
                minHeight: size.control,
                paddingHorizontal: space.space_3,
                backgroundColor: pressed ? stateLayer(tokens, "pressed") : "transparent",
            })}
        >
            {children ?? (
                <>
                    {Icon && <Icon size={18} color={color} />}
                    <Text color={color} style={{ flex: 1 }} numberOfLines={1}>
                        {label}
                    </Text>
                    {trailing}
                </>
            )}
        </Pressable>
    );
}
