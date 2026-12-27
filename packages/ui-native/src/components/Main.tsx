// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../hooks/useTokens.js";

export interface MainProps {
    /** The blocks of the page, one under the other with the same space between them. */
    children?: ReactNode;
    /** Lets the page reach the edges, for one that draws its own padding. */
    bleed?: boolean;
    /** Stays at the bottom of a page shorter than the screen. */
    footer?: ReactNode;
}

/** The scrolling content of a page, between the app bar and the tabs. */
export default function Main({ children, bleed, footer }: MainProps) {
    const { colors, space } = useTokens();
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: colors.surface }}
            contentContainerStyle={{ flexGrow: 1, paddingLeft: insets.left, paddingRight: insets.right }}
            keyboardShouldPersistTaps="handled"
        >
            <View style={[{ flexGrow: 1 }, !bleed && { gap: space.space_3, padding: space.space_3 }]}>
                {children}
            </View>
            {footer}
        </ScrollView>
    );
}
