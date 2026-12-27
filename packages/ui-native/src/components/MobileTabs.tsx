// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { EllipsisIcon } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import type { NavItem } from "../types/NavItem.js";
import NavPill from "./NavPill.js";
import Offcanvas from "./Offcanvas.js";

export interface MobileTabsProps {
    items: NavItem[];
}

const MAX_TABS = 5;

/** The sections of the app at the bottom of the screen. Past five, the last tab opens the others in a panel. */
export default function MobileTabs({ items }: MobileTabsProps) {
    const { t } = useUiTranslation();
    const { colors, border, size, space } = useTokens();
    const insets = useSafeAreaInsets();
    const [showMore, setShowMore] = useState(false);

    const overflow = items.length > MAX_TABS;
    const tabs = overflow ? items.slice(0, MAX_TABS - 1) : items;
    const others = overflow ? items.slice(MAX_TABS - 1) : [];

    return (
        <>
            <View
                accessibilityRole="tablist"
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.space_2,
                    minHeight: size.mobile_tabs + insets.bottom,
                    paddingBottom: insets.bottom,
                    paddingLeft: insets.left + space.space_2,
                    paddingRight: insets.right + space.space_2,
                    backgroundColor: colors.surface_container_high,
                    borderTopWidth: border.width,
                    borderTopColor: colors.outline_variant,
                }}
            >
                {tabs.map(({ key, ...item }) => (
                    <NavPill key={key} {...item} stacked style={{ flex: 1 }} />
                ))}
                {overflow && (
                    <NavPill
                        label={t("more")}
                        icon={EllipsisIcon}
                        active={others.some((item) => item.active)}
                        stacked
                        onPress={() => setShowMore(true)}
                        style={{ flex: 1 }}
                    />
                )}
            </View>
            {overflow && (
                <Offcanvas show={showMore} onHide={() => setShowMore(false)} placement="bottom" title={t("more")}>
                    {others.map(({ key, onPress, ...item }) => (
                        <NavPill
                            key={key}
                            {...item}
                            onPress={() => {
                                setShowMore(false);
                                onPress?.();
                            }}
                        />
                    ))}
                </Offcanvas>
            )}
        </>
    );
}
