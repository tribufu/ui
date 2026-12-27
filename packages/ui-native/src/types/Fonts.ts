// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { FontWeight } from "./FontWeight.js";

/** The family of each weight. Native apps load every weight of a font as a family of its own. */
export type Fonts = Record<FontWeight, string>;
