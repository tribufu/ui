// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Text from "./Text.js";

export interface Property {
    label: string;
    /** Text, or something to draw in its place. */
    value: ReactNode;
}

export interface PropertyListProps {
    properties: Property[];
}

/** Names and values, one per row. */
export default function PropertyList({ properties }: PropertyListProps) {
    const { colors, border, space } = useTokens();

    return (
        <View>
            {properties.map(({ label, value }, index) => (
                <View
                    key={label}
                    style={{
                        flexDirection: "row",
                        gap: space.space_3,
                        paddingVertical: space.space_2,
                        borderBottomWidth: index < properties.length - 1 ? border.width : 0,
                        borderBottomColor: colors.outline_variant,
                    }}
                >
                    <Text muted style={{ width: "40%" }}>
                        {label}
                    </Text>
                    <View style={{ flex: 1 }}>
                        {typeof value === "string" || typeof value === "number" ? <Text>{value}</Text> : value}
                    </View>
                </View>
            ))}
        </View>
    );
}
