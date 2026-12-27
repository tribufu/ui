// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactElement } from "react";

/** One section of an app, as the side bar, the bottom tabs and the menus list it. */
export interface NavItem {
    label: string;
    /** An icon of `react-icons`, sized by the bar that draws it. */
    icon: ReactElement<{ size?: number }>;
    /** Where it leads. Without it the item is a button: it switches a workspace or opens a panel. */
    to?: string;
    /** Active only on its own path, not on the paths under it. */
    end?: boolean;
    /** For a button: what it does. */
    onClick?: () => void;
    /** For a button: whether it is the one on. A link is active by its path. */
    active?: boolean;
    /** Starts a new group, under a short rule. */
    separated?: boolean;
    /** Labels the section starting with this item in the sidebar or navigation drawer. */
    sectionLabel?: string;
}

/** A sidebar destination that can disclose a list of links and actions. */
export type SideBarItem = NavItem & ({ children?: never } | { to: string; children: NavItem[] });
