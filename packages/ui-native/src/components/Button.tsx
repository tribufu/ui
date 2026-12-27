// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import type { IconType } from "../types/IconType.js";
import type { Variant } from "../types/Variant.js";
import { mix } from "../utils/color.js";
import { VARIANT_ROLES } from "../utils/variantRoles.js";
import Text from "./Text.js";

/** `link` has only its text, and `nav` is the quiet button of a bar. */
export type ButtonVariant = Variant | "link" | "nav";

export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
    variant?: ButtonVariant;
    size?: "sm" | "md";
    icon?: IconType;
    iconSize?: number;
    /** Text, or the content of the button. A button with only an icon needs an `accessibilityLabel`. */
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

const SMALL_HEIGHT = 32;

export default function Button({
    variant = "primary",
    size = "md",
    icon: Icon,
    iconSize,
    disabled,
    children,
    style,
    ...props
}: ButtonProps) {
    const { colors, border, shape, size: sizes, space, state } = useTokens();
    const small = size === "sm";
    const height = small ? SMALL_HEIGHT : sizes.control;

    function getColors(pressed: boolean) {
        switch (variant) {
            case "link":
                return { background: "transparent", border: "transparent", text: colors.primary };
            case "nav":
                return {
                    background: "transparent",
                    border: "transparent",
                    text: pressed ? colors.on_surface : colors.on_surface_variant,
                };
            case "secondary":
                return {
                    background: pressed
                        ? mix(colors.surface_container_high, colors.on_surface, state.pressed)
                        : colors.surface,
                    border: colors.outline_variant,
                    text: colors.on_surface,
                };
            default: {
                const { color, onColor } = VARIANT_ROLES[variant];
                const background = pressed ? mix(colors[color], colors[onColor], state.pressed) : colors[color];
                return { background, border: background, text: colors[onColor] };
            }
        }
    }

    return (
        <Pressable
            accessibilityRole="button"
            hitSlop={(sizes.control - height) / 2}
            {...props}
            disabled={disabled}
            style={({ pressed }) => {
                const { background, border: borderColor } = getColors(pressed);

                return [
                    {
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: space.space_2,
                        minWidth: height,
                        minHeight: height,
                        paddingHorizontal: children === undefined ? 0 : small ? 12 : space.space_3,
                        backgroundColor: background,
                        borderColor,
                        borderWidth: border.width,
                        borderRadius: small ? shape.corner_extra_small : shape.corner_small,
                        opacity: disabled ? state.disabled_content : variant === "link" && pressed ? 0.7 : 1,
                    },
                    style,
                ];
            }}
        >
            {({ pressed }) => {
                const { text } = getColors(pressed);

                return (
                    <>
                        {Icon && <Icon size={iconSize ?? (small ? 16 : 18)} color={text} />}
                        {typeof children === "string" || typeof children === "number" ? (
                            <Text
                                variant={small ? "body_medium" : "body_large"}
                                weight="medium"
                                color={text}
                                numberOfLines={1}
                                style={{ flexShrink: 1 }}
                            >
                                {children}
                            </Text>
                        ) : (
                            children
                        )}
                    </>
                );
            }}
        </Pressable>
    );
}
