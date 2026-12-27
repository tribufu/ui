// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import type { IconType } from "../types/IconType.js";
import Text from "./Text.js";

export interface EmptyStateProps {
    icon?: IconType;
    title: string;
    /** One line of help: why it is empty, what to do. */
    description?: string;
    /** At most one action. */
    action?: ReactNode;
    compact?: boolean;
    /** Takes the whole space it is in and centers itself, for an empty page. */
    fill?: boolean;
}

/** What a list or a page shows when it has nothing, in place of a bare line of text. */
export default function EmptyState({ icon: Icon, title, description, action, compact, fill }: EmptyStateProps) {
    const { colors, border, shape, space } = useTokens();

    return (
        <View
            style={{
                flexGrow: fill ? 1 : 0,
                alignItems: "center",
                justifyContent: "center",
                gap: space.space_2,
                paddingVertical: compact ? space.space_3 : space.space_5,
                paddingHorizontal: space.space_3,
            }}
        >
            {Icon && (
                <View
                    style={{
                        padding: space.space_3,
                        backgroundColor: colors.surface,
                        borderWidth: border.width,
                        borderColor: colors.outline_variant,
                        borderRadius: shape.corner_medium,
                    }}
                >
                    <Icon size={24} color={colors.on_surface_variant} />
                </View>
            )}
            <Text weight="medium" align="center">
                {title}
            </Text>
            {description && (
                <Text variant="body_medium" muted align="center">
                    {description}
                </Text>
            )}
            {action && <View style={{ marginTop: space.space_2 }}>{action}</View>}
        </View>
    );
}
