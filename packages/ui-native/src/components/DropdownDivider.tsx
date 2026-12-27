// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";

export default function DropdownDivider() {
    const { colors, border, space } = useTokens();
    return (
        <View
            style={{ height: border.width, marginVertical: space.space_2, backgroundColor: colors.outline_variant }}
        />
    );
}
