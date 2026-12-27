// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { View, type ViewProps } from "react-native";
import { useTokens } from "../hooks/useTokens.js";

export default function CardBody({ style, ...props }: ViewProps) {
    const { space } = useTokens();
    return <View {...props} style={[{ padding: space.space_3, gap: space.space_3 }, style]} />;
}
