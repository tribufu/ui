// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { createContext } from "react";

export interface DropdownContextValue {
    hide: () => void;
}

export const DropdownContext = createContext<DropdownContextValue>({ hide: () => {} });
