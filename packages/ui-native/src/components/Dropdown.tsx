// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useRef, useState, type ReactNode } from "react";
import { Modal, Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DropdownContext } from "../contexts/DropdownContext.js";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface DropdownToggleProps {
    open: boolean;
    onPress: () => void;
}

export interface DropdownProps {
    /** Draws the button that opens the menu. */
    toggle: (props: DropdownToggleProps) => ReactNode;
    children?: ReactNode;
    align?: "start" | "end";
    width?: number;
    /** Leaves the padding to the content. */
    flush?: boolean;
}

interface Anchor {
    x: number;
    y: number;
    width: number;
    height: number;
}

/** A menu under the button that opens it, kept inside the screen. */
export default function Dropdown({ toggle, children, align = "end", width = 280, flush }: DropdownProps) {
    const { t } = useUiTranslation();
    const { colors, border, elevation, shape, space } = useTokens();
    const insets = useSafeAreaInsets();
    const window = useWindowDimensions();
    const toggleRef = useRef<View>(null);
    const [anchor, setAnchor] = useState<Anchor | null>(null);
    const edge = space.space_2;

    function show() {
        toggleRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
    }

    function hide() {
        setAnchor(null);
    }

    const menuWidth = Math.min(width, window.width - edge * 2);
    const left = anchor ? (align === "start" ? anchor.x : anchor.x + anchor.width - menuWidth) : 0;
    const top = anchor ? anchor.y + anchor.height : 0;

    return (
        <>
            <View ref={toggleRef} collapsable={false}>
                {toggle({ open: anchor !== null, onPress: show })}
            </View>
            <Modal
                visible={anchor !== null}
                transparent
                animationType="fade"
                statusBarTranslucent
                navigationBarTranslucent
                onRequestClose={hide}
            >
                <Pressable style={{ flex: 1 }} onPress={hide} accessibilityLabel={t("close")} />
                <View
                    accessibilityViewIsModal
                    style={{
                        position: "absolute",
                        top,
                        left: Math.min(Math.max(left, edge), window.width - menuWidth - edge),
                        width: menuWidth,
                        maxHeight: window.height - top - insets.bottom - edge,
                        paddingVertical: flush ? 0 : space.space_2,
                        backgroundColor: colors.surface_container_high,
                        borderColor: colors.outline_variant,
                        borderWidth: border.width,
                        borderRadius: shape.corner_medium,
                        boxShadow: elevation.level_5,
                        overflow: "hidden",
                    }}
                >
                    <DropdownContext.Provider value={{ hide }}>
                        <ScrollView bounces={false} style={{ flexGrow: 0 }}>
                            {children}
                        </ScrollView>
                    </DropdownContext.Provider>
                </View>
            </Modal>
        </>
    );
}
