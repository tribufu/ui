// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";

export interface ListGroupProps {
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

/** Rows with a rule between them, on the surface of the card or the panel around them. */
export default function ListGroup({ children, style }: ListGroupProps) {
    const { colors, border } = useTokens();
    const items = Children.toArray(children).filter(isValidElement);

    return (
        <View style={style}>
            {items.map((item, index) => (
                <Fragment key={item.key}>
                    {index > 0 && <View style={{ height: border.width, backgroundColor: colors.outline_variant }} />}
                    {item}
                </Fragment>
            ))}
        </View>
    );
}
