// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";

export interface ProgressBarProps {
    /** From 0 to 100. */
    now: number;
    label?: string;
}

const HEIGHT = 8;

export default function ProgressBar({ now, label }: ProgressBarProps) {
    const { colors } = useTokens();
    const value = Math.min(Math.max(now, 0), 100);

    return (
        <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={label}
            accessibilityValue={{ min: 0, max: 100, now: Math.round(value) }}
            style={{
                height: HEIGHT,
                backgroundColor: colors.surface_container_highest,
                borderRadius: HEIGHT / 2,
                overflow: "hidden",
            }}
        >
            <View style={{ width: `${value}%`, height: "100%", backgroundColor: colors.primary }} />
        </View>
    );
}
