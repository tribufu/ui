// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState } from "react";
import { TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
import { useTheme } from "../hooks/useTheme.js";
import type { IconType } from "../types/IconType.js";

export interface FormControlProps extends TextInputProps {
    /** An icon inside the field, at its start. */
    icon?: IconType;
    containerStyle?: StyleProp<ViewStyle>;
}

const ICON_SIZE = 18;

export default function FormControl({
    icon: Icon,
    containerStyle,
    style,
    onFocus,
    onBlur,
    ...props
}: FormControlProps) {
    const { tokens, fonts } = useTheme();
    const { colors, border, shape, size, space, typescale } = tokens;
    const [focused, setFocused] = useState(false);

    return (
        <View style={[{ justifyContent: "center" }, containerStyle]}>
            <TextInput
                placeholderTextColor={colors.on_surface_variant}
                selectionColor={colors.primary}
                {...props}
                onFocus={(event) => {
                    setFocused(true);
                    onFocus?.(event);
                }}
                onBlur={(event) => {
                    setFocused(false);
                    onBlur?.(event);
                }}
                style={[
                    {
                        minHeight: size.control,
                        // Android pads the field by default, which would move the text away from the middle.
                        paddingVertical: 0,
                        paddingLeft: Icon ? space.space_3 * 2 + ICON_SIZE : space.space_3,
                        paddingRight: space.space_3,
                        fontFamily: fonts?.regular,
                        // The line height is left out: iOS moves the text of a field that sets one.
                        fontSize: typescale.body_large.fontSize,
                        color: colors.on_surface,
                        backgroundColor: colors.surface,
                        borderWidth: border.width,
                        borderColor: focused ? colors.primary : colors.outline_variant,
                        borderRadius: shape.corner_small,
                        // Only the web draws one, over the border that already marks the focus.
                        outlineWidth: 0,
                    },
                    style,
                ]}
            />
            {Icon && (
                <View style={{ position: "absolute", left: space.space_3, pointerEvents: "none" }}>
                    <Icon size={ICON_SIZE} color={colors.on_surface_variant} />
                </View>
            )}
        </View>
    );
}
