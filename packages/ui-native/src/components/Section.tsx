// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { View } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Card from "./Card.js";
import CardBody from "./CardBody.js";
import Text from "./Text.js";

export interface SectionProps {
    title: string;
    description?: string;
    /** Actions in the header, at the end. */
    actions?: ReactNode;
    children?: ReactNode;
    /** Puts the children right under the header, for lists that draw their own rows. */
    flush?: boolean;
}

/** A titled card: a group of a form, of settings or of information. */
export default function Section({ title, description, actions, children, flush }: SectionProps) {
    const { size, space } = useTokens();

    return (
        <Card>
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: space.space_2,
                    minHeight: size.control,
                    paddingTop: space.space_2,
                    paddingHorizontal: space.space_3,
                }}
            >
                <Text variant="title_medium" accessibilityRole="header" style={{ flexShrink: 1 }}>
                    {title}
                </Text>
                {actions && <View style={{ flexDirection: "row", gap: space.space_1 }}>{actions}</View>}
            </View>
            {flush ? (
                children
            ) : (
                <CardBody style={{ paddingTop: space.space_2 }}>
                    {description && (
                        <Text variant="body_medium" muted>
                            {description}
                        </Text>
                    )}
                    {children}
                </CardBody>
            )}
        </Card>
    );
}
