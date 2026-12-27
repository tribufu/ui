// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Text from "./Text.js";

export interface PageHeaderProps {
    title?: string | null;
    description?: string | null;
    /** A mark beside the title, such as the logo of a service. */
    icon?: ReactNode;
    /** The actions of the page, with the primary one last. */
    children?: ReactNode;
}

/** The title of a page with its actions under it. */
export default function PageHeader({ title, description, icon, children }: PageHeaderProps) {
    const { space } = useTokens();

    return (
        <View style={{ gap: space.space_3 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.space_3 }}>
                {icon}
                <View style={{ flex: 1, gap: space.space_1 }}>
                    {title && (
                        <Text variant="headline_small" accessibilityRole="header">
                            {title}
                        </Text>
                    )}
                    {description && <Text muted>{description}</Text>}
                </View>
            </View>
            {children && (
                <View
                    style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "flex-end",
                        gap: space.space_2,
                    }}
                >
                    {children}
                </View>
            )}
        </View>
    );
}
