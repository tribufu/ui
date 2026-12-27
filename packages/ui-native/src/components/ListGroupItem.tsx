// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import { stateLayer } from "../utils/stateLayer.js";

export interface ListGroupItemProps {
    children?: ReactNode;
    active?: boolean;
    /** Makes the row a button. */
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
}

/** A row of a list, its children side by side. */
export default function ListGroupItem({ children, active, onPress, style }: ListGroupItemProps) {
    const tokens = useTokens();
    const { size, space } = tokens;
    const baseStyle: ViewStyle = {
        flexDirection: "row",
        alignItems: "center",
        gap: space.space_3,
        minHeight: size.control,
        paddingVertical: 12,
        paddingHorizontal: space.space_3,
    };
    const activeStyle: ViewStyle = { backgroundColor: stateLayer(tokens, "pressed") };

    if (!onPress) {
        return <View style={[baseStyle, active && activeStyle, style]}>{children}</View>;
    }

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={({ pressed }) => [baseStyle, (active || pressed) && activeStyle, style]}
        >
            {children}
        </Pressable>
    );
}
