// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { MenuIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import Button from "./Button.js";

export interface AppBarProps {
    brand?: ReactNode;
    /** After the brand. */
    start?: ReactNode;
    /** The middle of the bar, such as a search field. */
    children?: ReactNode;
    /** The search, the notifications and the account. */
    end?: ReactNode;
    /** Shows the button that opens the menu. */
    onMenu?: () => void;
}

/** The bar at the top of the app, under the status bar of the system. */
export default function AppBar({ brand, start, children, end, onMenu }: AppBarProps) {
    const { t } = useUiTranslation();
    const { colors, border, size, space } = useTokens();
    const insets = useSafeAreaInsets();

    return (
        <View
            style={{
                paddingTop: insets.top,
                paddingLeft: insets.left + space.space_3,
                paddingRight: insets.right + space.space_3,
                backgroundColor: colors.surface_container_low,
                borderBottomWidth: border.width,
                borderBottomColor: colors.outline_variant,
            }}
        >
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.space_2,
                    minHeight: size.app_bar,
                }}
            >
                {onMenu && (
                    <Button
                        variant="nav"
                        icon={MenuIcon}
                        iconSize={22}
                        accessibilityLabel={t("menu")}
                        onPress={onMenu}
                    />
                )}
                {brand}
                {start}
                <View style={{ flex: 1 }}>{children}</View>
                {end && <View style={{ flexDirection: "row", alignItems: "center" }}>{end}</View>}
            </View>
        </View>
    );
}
