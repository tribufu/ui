// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ColorRole } from "@tribufu/tokens";
import type { Variant } from "../types/Variant.js";

export interface VariantRoles {
    color: ColorRole;
    onColor: ColorRole;
    onContainer: ColorRole;
}

/** The roles behind each variant, the same ones that the Bootstrap layer of `@tribufu/ui` gives them. */
export const VARIANT_ROLES: Record<Variant, VariantRoles> = {
    primary: { color: "primary", onColor: "on_primary", onContainer: "on_primary_container" },
    secondary: { color: "on_surface_variant", onColor: "surface", onContainer: "on_surface" },
    success: { color: "success", onColor: "on_success", onContainer: "on_success_container" },
    info: { color: "tertiary", onColor: "on_tertiary", onContainer: "on_tertiary_container" },
    warning: { color: "warning", onColor: "on_warning", onContainer: "on_warning_container" },
    danger: { color: "error", onColor: "on_error", onContainer: "on_error_container" },
};
