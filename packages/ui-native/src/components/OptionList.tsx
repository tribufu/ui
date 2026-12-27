// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { CheckIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { useTokens } from "../hooks/useTokens.js";
import ListGroup from "./ListGroup.js";
import ListGroupItem from "./ListGroupItem.js";
import Text from "./Text.js";

export interface Option {
    value: string;
    label: string;
    /** Something before the label, such as a flag. */
    leading?: ReactNode;
}

export interface OptionListProps {
    options: Option[];
    value: string;
    onSelect: (value: string) => void;
}

/** The choices of a panel, with a check on the current one. */
export default function OptionList({ options, value, onSelect }: OptionListProps) {
    const { colors } = useTokens();

    return (
        <ListGroup>
            {options.map((option) => (
                <ListGroupItem
                    key={option.value}
                    active={option.value === value}
                    onPress={() => onSelect(option.value)}
                >
                    {option.leading}
                    <Text style={{ flex: 1 }} numberOfLines={1}>
                        {option.label}
                    </Text>
                    {option.value === value && <CheckIcon size={18} color={colors.primary} />}
                </ListGroupItem>
            ))}
        </ListGroup>
    );
}
