// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { SearchIcon, SearchXIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { Modal, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import EmptyState from "./EmptyState.js";
import ListGroupItem from "./ListGroupItem.js";
import SearchField from "./SearchField.js";
import Text from "./Text.js";

export interface SearchResult {
    key: string;
    label: string;
    description?: string;
    icon?: ReactNode;
    onPress: () => void;
}

export interface SearchModalProps {
    show: boolean;
    search: string;
    onSearchChange: (search: string) => void;
    onHide: () => void;
    results: SearchResult[];
    placeholder?: string;
}

const RESULTS_HEIGHT = 370;

/** The search of the app, with its results, over the page. */
export default function SearchModal({
    show,
    search,
    onSearchChange,
    onHide,
    results,
    placeholder,
}: SearchModalProps) {
    const { t } = useUiTranslation();
    const { colors, border, elevation, scrim, shape, space } = useTokens();
    const insets = useSafeAreaInsets();
    const hasTerm = search.trim() !== "";

    function open(result: SearchResult) {
        onHide();
        result.onPress();
    }

    return (
        <Modal
            visible={show}
            transparent
            animationType="fade"
            statusBarTranslucent
            navigationBarTranslucent
            onRequestClose={onHide}
        >
            <Pressable
                style={{ position: "absolute", inset: 0, backgroundColor: colors.scrim, opacity: scrim.opacity }}
                onPress={onHide}
                accessibilityLabel={t("close")}
            />
            <View
                accessibilityViewIsModal
                style={{
                    marginTop: insets.top + space.space_2,
                    marginHorizontal: space.space_2,
                    backgroundColor: colors.surface_container_high,
                    borderWidth: border.width,
                    borderColor: colors.outline_variant,
                    borderRadius: shape.corner_medium,
                    boxShadow: elevation.level_5,
                    overflow: "hidden",
                }}
            >
                <SearchField
                    autoFocus
                    value={search}
                    onChange={onSearchChange}
                    placeholder={placeholder}
                    onSubmitEditing={() => results[0] && open(results[0])}
                    style={{ minHeight: 56, backgroundColor: "transparent", borderWidth: 0 }}
                />
                <ScrollView
                    style={{
                        flexGrow: 0,
                        maxHeight: RESULTS_HEIGHT,
                        borderTopWidth: border.width,
                        borderTopColor: colors.outline_variant,
                    }}
                    keyboardShouldPersistTaps="handled"
                >
                    {results.map((result) => (
                        <ListGroupItem key={result.key} onPress={() => open(result)}>
                            {result.icon}
                            <View style={{ flex: 1 }}>
                                <Text numberOfLines={1}>{result.label}</Text>
                                {result.description && (
                                    <Text variant="body_medium" muted numberOfLines={1}>
                                        {result.description}
                                    </Text>
                                )}
                            </View>
                        </ListGroupItem>
                    ))}
                    {results.length === 0 && (
                        <EmptyState
                            icon={hasTerm ? SearchXIcon : SearchIcon}
                            title={hasTerm ? t("no_results") : t("type_to_search")}
                        />
                    )}
                </ScrollView>
            </View>
        </Modal>
    );
}
