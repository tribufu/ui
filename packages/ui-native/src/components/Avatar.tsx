// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useEffect, useState } from "react";
import { Image, View, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Text from "./Text.js";

export interface AvatarProps {
    src?: string | null;
    name?: string | null;
    size?: number;
    /** A circle; a rounded square when false, as groups and organizations are. */
    round?: boolean;
}

/** The colors that `@tribufu/ui` picks from a name, so a person has the same avatar in every app. */
const COLORS = ["#A62A21", "#7e3794", "#0B51C1", "#3A6024", "#A81563", "#B3003C"];

function initials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]!.toUpperCase())
        .join("");
}

function colorOf(name: string) {
    let sum = 0;
    for (const character of name) {
        sum += character.charCodeAt(0);
    }
    return COLORS[sum % COLORS.length];
}

/** The photo of a person or group, or up to two initials on a color picked from the name, also when the photo fails. */
export default function Avatar({ src, name, size = 40, round = true }: AvatarProps) {
    const { shape } = useTokens();
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [src]);

    const base = { width: size, height: size, borderRadius: round ? size / 2 : shape.corner_small };

    if (src && !failed) {
        return (
            <Image
                source={{ uri: src }}
                accessibilityLabel={name ?? undefined}
                onError={() => setFailed(true)}
                style={base}
            />
        );
    }

    const initialsStyle: ViewStyle = {
        ...base,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colorOf(name ?? "?"),
    };

    return (
        <View accessible accessibilityRole="image" accessibilityLabel={name ?? undefined} style={initialsStyle}>
            <Text
                color="#ffffff"
                allowFontScaling={false}
                style={{ fontSize: size * 0.4, lineHeight: size * 0.5, letterSpacing: 0 }}
            >
                {initials(name ?? "?")}
            </Text>
        </View>
    );
}
