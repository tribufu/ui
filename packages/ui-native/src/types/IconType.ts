// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ComponentType } from "react";

/** An icon component, as the ones of `lucide-react-native`. The component that takes it picks its size and color. */
export type IconType = ComponentType<{ size?: number; color?: string }>;
