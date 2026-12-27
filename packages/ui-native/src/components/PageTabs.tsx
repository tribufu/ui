// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Pressable, ScrollView, View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import type { IconType } from "../types/IconType.js";
import Badge from "./Badge.js";
import Text from "./Text.js";

export interface PageTab<T extends string = string> {
    key: T;
    label: string;
    icon?: IconType;
    count?: number;
}

export interface PageTabsProps<T extends string = string> {
    tabs: PageTab<T>[];
    activeKey: T;
    onSelect: (key: T) => void;
    /** Names the tabs to a screen reader. */
    label?: string;
}

/** The sections of a page, underlined. They scroll sideways when the labels do not fit. */
export default function PageTabs<T extends string>({ tabs, activeKey, onSelect, label }: PageTabsProps<T>) {
    const { colors, border, size, space } = useTokens();

    return (
        <View
            accessibilityRole="tablist"
            accessibilityLabel={label}
            style={{ borderBottomWidth: border.width, borderBottomColor: colors.outline_variant }}
        >
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: space.space_4 }}
            >
                {tabs.map(({ key, label, icon: Icon, count }) => {
                    const active = key === activeKey;

                    return (
                        <Pressable
                            key={key}
                            onPress={() => onSelect(key)}
                            accessibilityRole="tab"
                            accessibilityState={{ selected: active }}
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: space.space_2,
                                minHeight: size.control,
                                borderBottomWidth: 2,
                                borderBottomColor: active ? colors.on_surface : "transparent",
                            }}
                        >
                            {({ pressed }) => {
                                const color = active || pressed ? colors.on_surface : colors.on_surface_variant;

                                return (
                                    <>
                                        {Icon && <Icon size={18} color={color} />}
                                        <Text weight="medium" color={color}>
                                            {label}
                                        </Text>
                                        {count !== undefined && (
                                            <Badge bg="secondary" style={{ alignSelf: "center" }}>
                                                {count}
                                            </Badge>
                                        )}
                                    </>
                                );
                            }}
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
}
