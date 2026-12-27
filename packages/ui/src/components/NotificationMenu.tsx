// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Button, Dropdown } from "react-bootstrap";
import { LuBell } from "react-icons/lu";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface NotificationItem {
    key: string;
    icon?: ReactNode;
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
    /** Where View all leads; without it the footer is left out. */
    viewAllHref?: string;
}

/** The bell of the app bar, with the count of what is unread and the latest notifications under it. */
export default function NotificationMenu({
    notifications,
    onSelect,
    onMarkAllRead,
    viewAllHref,
}: NotificationMenuProps) {
    const { t } = useUiTranslation();
    const unreadCount = notifications.filter((notification) => notification.unread).length;
    const label = t("notifications");
    const toggleLabel = unreadCount > 0 ? `${label}, ${t("unread_count", { count: unreadCount })}` : label;

    return (
        <Dropdown align="end">
            <Dropdown.Toggle
                variant="link"
                bsPrefix="btn"
                className="app-bar-toggle"
                aria-label={toggleLabel}
                title={label}
            >
                <span className="position-relative d-inline-flex">
                    <LuBell size={22} aria-hidden="true" />
                    {unreadCount > 0 && (
                        <span
                            className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger"
                            aria-hidden="true"
                        >
                            {unreadCount}
                        </span>
                    )}
                </span>
            </Dropdown.Toggle>
            <Dropdown.Menu className="notification-menu p-0 overflow-hidden">
                <div className="d-flex align-items-center justify-content-between gap-2 px-3 py-2">
                    <span className="fw-semibold">{label}</span>
                    {onMarkAllRead && (
                        <Button
                            variant="link"
                            size="sm"
                            className="p-0"
                            disabled={unreadCount === 0}
                            onClick={onMarkAllRead}
                        >
                            {t("mark_all_as_read")}
                        </Button>
                    )}
                </div>
                {notifications.length > 0 ? (
                    <div className="notification-menu-list overflow-y-auto">
                        {notifications.map((notification) => (
                            <Dropdown.Item
                                key={notification.key}
                                as="button"
                                type="button"
                                className="d-flex align-items-start gap-2 text-wrap px-3 py-2"
                                onClick={() => onSelect?.(notification)}
                            >
                                {notification.icon && (
                                    <span
                                        className="notification-menu-icon d-inline-flex flex-shrink-0"
                                        aria-hidden="true"
                                    >
                                        {notification.icon}
                                    </span>
                                )}
                                <span className="notification-menu-text flex-grow-1">
                                    <span className="d-flex align-items-center gap-2">
                                        <span
                                            className={`notification-menu-text flex-grow-1${
                                                notification.unread ? " fw-semibold" : ""
                                            }`}
                                        >
                                            {notification.title}
                                        </span>
                                        {notification.unread && (
                                            <span className="notification-menu-dot flex-shrink-0 rounded-circle bg-primary" />
                                        )}
                                    </span>
                                    {notification.description && (
                                        <span className="d-block small text-body-secondary">
                                            {notification.description}
                                        </span>
                                    )}
                                    {notification.time && (
                                        <span className="d-block small text-body-secondary">{notification.time}</span>
                                    )}
                                </span>
                            </Dropdown.Item>
                        ))}
                    </div>
                ) : (
                    <div className="px-3 py-4 text-center text-body-secondary">{t("no_notifications")}</div>
                )}
                {viewAllHref && (
                    <div>
                        <Dropdown.Item href={viewAllHref} className="text-center">
                            {t("view_all")}
                        </Dropdown.Item>
                    </div>
                )}
            </Dropdown.Menu>
        </Dropdown>
    );
}
