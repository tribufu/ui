// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import type { IconType } from "./IconType.js";

/** One section of an app, as the bottom tabs and the panels list it. */
export interface NavItem {
    key: string;
    label: string;
    icon?: IconType;
    active?: boolean;
    /** Something at the end of the item, such as a count. */
    trailing?: ReactNode;
    onPress?: () => void;
}
