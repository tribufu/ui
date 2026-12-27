// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import {
    LuBellRing,
    LuClipboardList,
    LuCompass,
    LuDatabase,
    LuGrid2X2,
    LuImages,
    LuLayers,
    LuMousePointer2,
} from "react-icons/lu";

export const COMPONENT_CATEGORIES = [
    {
        key: "actions",
        label: "Actions",
        icon: LuMousePointer2,
        sectionLabel: "Controls and data",
        examples: "Buttons, button groups, toolbars, dropdowns and close buttons",
    },
    {
        key: "forms",
        label: "Forms",
        icon: LuClipboardList,
        examples: "Controls, checks, switches, range, input groups and validation",
    },
    {
        key: "data",
        label: "Data",
        icon: LuDatabase,
        examples: "Cards, tables, lists, summary cards and property lists",
    },
    {
        key: "feedback",
        label: "Feedback",
        icon: LuBellRing,
        sectionLabel: "Interface patterns",
        examples: "Alerts, badges, placeholders, progress, spinners and toasts",
    },
    { key: "overlays", label: "Overlays", icon: LuLayers, examples: "Modals, offcanvas, popovers and tooltips" },
    {
        key: "navigation",
        label: "Navigation",
        icon: LuCompass,
        examples: "Accordions, breadcrumbs, navbars, navs, tabs and pagination",
    },
    { key: "media", label: "Media", icon: LuImages, examples: "Avatars, carousels, figures and images" },
    {
        key: "layout",
        label: "Layout and utilities",
        icon: LuGrid2X2,
        examples: "Grid, stack, aspect ratio, collapse and fade",
    },
] as const;

export const BOOTSTRAP_VARIANTS = ["primary", "secondary", "success", "danger", "warning", "info"] as const;
