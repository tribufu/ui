// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Text from "./Text.js";

export interface BrandProps {
    name: string;
    /** The mark before the name. */
    mark?: ReactNode;
    /** Makes the brand a link, usually to the first page. */
    onPress?: () => void;
}

/** The name and the mark of an app, for its bar and its panels. */
export default function Brand({ name, mark, onPress }: BrandProps) {
    const { space } = useTokens();
    const content = (
        <View style={{ flexDirection: "row", alignItems: "center", gap: space.space_2 }}>
            {mark}
            <Text variant="title_large" weight="bold" style={{ letterSpacing: -0.4 }} numberOfLines={1}>
                {name}
            </Text>
        </View>
    );

    return onPress ? (
        <Pressable onPress={onPress} accessibilityRole="link" accessibilityLabel={name}>
            {content}
        </Pressable>
    ) : (
        content
    );
}
