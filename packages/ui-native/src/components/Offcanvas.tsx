// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { XIcon } from "lucide-react-native";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Animated, Easing, Modal, Platform, Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import Button from "./Button.js";
import Text from "./Text.js";

export interface OffcanvasProps {
    show: boolean;
    onHide: () => void;
    placement?: "start" | "bottom";
    title?: ReactNode;
    children?: ReactNode;
    /** Leaves the padding to the content, for lists that draw their own rows. */
    flush?: boolean;
}

const START_WIDTH = 320;
/** The part of the screen a panel from the bottom takes at most, so the page stays in sight above it. */
const BOTTOM_HEIGHT = 0.8;

/** A panel that slides over the page, from the side or from the bottom. */
export default function Offcanvas({ show, onHide, placement = "start", title, children, flush }: OffcanvasProps) {
    const { t } = useUiTranslation();
    const { colors, border, motion, scrim, shape, size, space } = useTokens();
    const insets = useSafeAreaInsets();
    const window = useWindowDimensions();
    const reducedMotion = useReducedMotion();
    const progress = useRef(new Animated.Value(0)).current;
    const [mounted, setMounted] = useState(show);

    // The modal stays mounted while the panel slides out, so hiding it is animated too.
    useEffect(() => {
        if (show) {
            setMounted(true);
        }
        const animation = Animated.timing(progress, {
            toValue: show ? 1 : 0,
            duration: reducedMotion ? 0 : motion.duration_medium,
            easing: show ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
        });
        animation.start(({ finished }) => {
            if (finished && !show) {
                setMounted(false);
            }
        });
        return () => animation.stop();
    }, [show, progress, reducedMotion, motion.duration_medium]);

    const start = placement === "start";
    const width = Math.min(START_WIDTH, window.width - size.control);
    const translate = progress.interpolate({
        inputRange: [0, 1],
        outputRange: [start ? -width : window.height * BOTTOM_HEIGHT, 0],
    });

    return (
        <Modal
            visible={mounted}
            transparent
            animationType="none"
            statusBarTranslucent
            navigationBarTranslucent
            onRequestClose={onHide}
        >
            <Animated.View
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: colors.scrim,
                    opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0, scrim.opacity] }),
                }}
            >
                <Pressable style={{ flex: 1 }} onPress={onHide} accessibilityLabel={t("close")} />
            </Animated.View>
            <Animated.View
                accessibilityViewIsModal
                style={[
                    {
                        position: "absolute",
                        left: 0,
                        bottom: 0,
                        paddingBottom: insets.bottom,
                        backgroundColor: colors.surface_container_high,
                        borderColor: colors.outline_variant,
                        overflow: "hidden",
                        transform: [start ? { translateX: translate } : { translateY: translate }],
                    },
                    start
                        ? { top: 0, width, paddingTop: insets.top, borderRightWidth: border.width }
                        : {
                              right: 0,
                              maxHeight: window.height * BOTTOM_HEIGHT,
                              borderTopWidth: border.width,
                              borderTopLeftRadius: shape.corner_large,
                              borderTopRightRadius: shape.corner_large,
                          },
                ]}
            >
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: space.space_2,
                        minHeight: size.app_bar,
                        paddingLeft: space.space_3,
                        paddingRight: space.space_1,
                    }}
                >
                    <View style={{ flexShrink: 1 }}>
                        {typeof title === "string" ? (
                            <Text variant="title_large" accessibilityRole="header" numberOfLines={1}>
                                {title}
                            </Text>
                        ) : (
                            title
                        )}
                    </View>
                    <Button variant="nav" icon={XIcon} iconSize={22} accessibilityLabel={t("close")} onPress={onHide} />
                </View>
                <ScrollView
                    style={start ? { flex: 1 } : { flexGrow: 0, flexShrink: 1 }}
                    contentContainerStyle={
                        flush
                            ? undefined
                            : {
                                  gap: space.space_1,
                                  paddingHorizontal: space.space_2,
                                  paddingBottom: space.space_2,
                              }
                    }
                >
                    {children}
                </ScrollView>
            </Animated.View>
        </Modal>
    );
}
