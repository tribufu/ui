// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useEffect, useRef, useState } from "react";
import { Animated, Platform, Pressable } from "react-native";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useTokens } from "../hooks/useTokens.js";

export interface FormSwitchProps {
    value?: boolean;
    /** The first value of a switch that keeps its own. */
    defaultValue?: boolean;
    onChange?: (value: boolean) => void;
    label: string;
    disabled?: boolean;
}

const WIDTH = 44;
const HEIGHT = 24;
const KNOB_SIZE = 16;
const PADDING = 3;

export default function FormSwitch({ value, defaultValue = false, onChange, label, disabled }: FormSwitchProps) {
    const { colors, border, motion, size, state } = useTokens();
    const reducedMotion = useReducedMotion();
    const [ownValue, setOwnValue] = useState(defaultValue);
    const checked = value ?? ownValue;
    const position = useRef(new Animated.Value(checked ? 1 : 0)).current;
    const travel = WIDTH - KNOB_SIZE - (PADDING + border.width) * 2;

    useEffect(() => {
        const animation = Animated.timing(position, {
            toValue: checked ? 1 : 0,
            duration: reducedMotion ? 0 : motion.duration_short,
            useNativeDriver: Platform.OS !== "web",
        });
        animation.start();
        return () => animation.stop();
    }, [checked, position, reducedMotion, motion.duration_short]);

    return (
        <Pressable
            accessibilityRole="switch"
            accessibilityLabel={label}
            accessibilityState={{ checked, disabled }}
            disabled={disabled}
            onPress={() => {
                setOwnValue(!checked);
                onChange?.(!checked);
            }}
            hitSlop={(size.control - HEIGHT) / 2}
            style={{
                justifyContent: "center",
                width: WIDTH,
                height: HEIGHT,
                paddingHorizontal: PADDING,
                backgroundColor: checked ? colors.primary : colors.surface,
                borderWidth: border.width,
                borderColor: checked ? colors.primary : colors.outline,
                borderRadius: HEIGHT / 2,
                opacity: disabled ? state.disabled_content : 1,
            }}
        >
            <Animated.View
                style={{
                    width: KNOB_SIZE,
                    height: KNOB_SIZE,
                    borderRadius: KNOB_SIZE / 2,
                    backgroundColor: checked ? colors.on_primary : colors.outline,
                    transform: [{ translateX: position.interpolate({ inputRange: [0, 1], outputRange: [0, travel] }) }],
                }}
            />
        </Pressable>
    );
}
