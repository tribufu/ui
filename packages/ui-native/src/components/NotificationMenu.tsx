// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { BellIcon } from "lucide-react-native";
import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import type { IconType } from "../types/IconType.js";
import Button from "./Button.js";
import Dropdown from "./Dropdown.js";
import DropdownItem from "./DropdownItem.js";
import Text from "./Text.js";

export interface NotificationItem {
    key: string;
    icon?: IconType;
    title: string;
    description?: string;
    /** When it happened, already formatted. */
    time?: string;
    unread?: boolean;
}

export interface NotificationMenuProps {
    notifications: NotificationItem[];
    onSelect?: (notification: NotificationItem) => void;
    /** Shows Mark all as read in the header. */
    onMarkAllRead?: () => void;
    /** Shows View all at the end. */
    onViewAll?: () => void;
}

const BADGE_SIZE = 18;
const DOT_SIZE = 8;

/** The bell of the app bar, with the count of what is unread and the latest notifications under it. */
export default function NotificationMenu({
    notifications,
    onSelect,
    onMarkAllRead,
    onViewAll,
}: NotificationMenuProps) {
    const { t } = useUiTranslation();
    const { colors, space } = useTokens();
    const unreadCount = notifications.filter((notification) => notification.unread).length;
    const label = t("notifications");

    return (
        <Dropdown
            width={360}
            flush
            toggle={({ onPress }) => (
                <Button
                    variant="nav"
                    onPress={onPress}
                    accessibilityLabel={
                        unreadCount > 0 ? `${label}, ${t("unread_count", { count: unreadCount })}` : label
                    }
                    style={{ paddingHorizontal: 0 }}
                >
                    <View>
                        <BellIcon size={22} color={colors.on_surface_variant} />
                        {unreadCount > 0 && (
                            <View
                                style={{
                                    position: "absolute",
                                    top: -BADGE_SIZE / 2 + 1,
                                    left: BADGE_SIZE / 2 + 2,
                                    minWidth: BADGE_SIZE,
                                    height: BADGE_SIZE,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    paddingHorizontal: space.space_1,
                                    backgroundColor: colors.error,
                                    borderRadius: BADGE_SIZE / 2,
                                }}
                            >
                                <Text
                                    variant="label_small"
                                    weight="bold"
                                    color={colors.on_error}
                                    allowFontScaling={false}
                                    style={{ letterSpacing: 0 }}
                                >
                                    {unreadCount}
                                </Text>
                            </View>
                        )}
                    </View>
                </Button>
            )}
        >
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: space.space_2,
                    paddingVertical: space.space_1,
                    paddingLeft: space.space_3,
                    paddingRight: space.space_1,
                }}
            >
                <Text variant="title_medium" accessibilityRole="header">
                    {label}
                </Text>
                {onMarkAllRead && (
                    <Button variant="link" size="sm" disabled={unreadCount === 0} onPress={onMarkAllRead}>
                        {t("mark_all_as_read")}
                    </Button>
                )}
            </View>
            {notifications.map((notification) => {
                const { key, icon: Icon, title, description, time, unread } = notification;

                return (
                    <DropdownItem key={key} keepOpen onPress={() => onSelect?.(notification)}>
                        <View
                            style={{
                                flex: 1,
                                flexDirection: "row",
                                alignItems: "flex-start",
                                gap: 12,
                                paddingVertical: space.space_2,
                            }}
                        >
                            {Icon && (
                                <View style={{ marginTop: 2 }}>
                                    <Icon size={20} color={colors.on_surface_variant} />
                                </View>
                            )}
                            <View style={{ flex: 1 }}>
                                <Text weight={unread ? "semibold" : "regular"}>{title}</Text>
                                {description && (
                                    <Text variant="body_medium" muted>
                                        {description}
                                    </Text>
                                )}
                                {time && (
                                    <Text variant="body_medium" muted>
                                        {time}
                                    </Text>
                                )}
                            </View>
                            {unread && (
                                <View
                                    style={{
                                        width: DOT_SIZE,
                                        height: DOT_SIZE,
                                        marginTop: DOT_SIZE,
                                        borderRadius: DOT_SIZE / 2,
                                        backgroundColor: colors.primary,
                                    }}
                                />
                            )}
                        </View>
                    </DropdownItem>
                );
            })}
            {notifications.length === 0 && (
                <View style={{ paddingVertical: space.space_4, paddingHorizontal: space.space_3 }}>
                    <Text muted align="center">
                        {t("no_notifications")}
                    </Text>
                </View>
            )}
            {onViewAll && (
                <DropdownItem onPress={onViewAll}>
                    <Text align="center" color={colors.primary} style={{ flex: 1 }}>
                        {t("view_all")}
                    </Text>
                </DropdownItem>
            )}
        </Dropdown>
    );
}
