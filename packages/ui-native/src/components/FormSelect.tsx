// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { ChevronDownIcon } from "lucide-react-native";
import { useState } from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { useTokens } from "../hooks/useTokens.js";
import Offcanvas from "./Offcanvas.js";
import OptionList, { type Option } from "./OptionList.js";
import Text from "./Text.js";

export interface FormSelectProps {
    value: string;
    options: Option[];
    onChange?: (value: string) => void;
    /** Names the field, and titles the panel of the options. */
    label: string;
    style?: StyleProp<ViewStyle>;
}

/** A field that opens its options in a panel from the bottom of the screen. */
export default function FormSelect({ value, options, onChange, label, style }: FormSelectProps) {
    const { colors, border, shape, size, space } = useTokens();
    const [show, setShow] = useState(false);
    const selected = options.find((option) => option.value === value);

    return (
        <>
            <Pressable
                accessibilityRole="combobox"
                accessibilityLabel={label}
                accessibilityState={{ expanded: show }}
                accessibilityValue={{ text: selected?.label }}
                onPress={() => setShow(true)}
                style={[
                    {
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: space.space_2,
                        minHeight: size.control,
                        paddingHorizontal: space.space_3,
                        backgroundColor: colors.surface,
                        borderWidth: border.width,
                        borderColor: show ? colors.primary : colors.outline_variant,
                        borderRadius: shape.corner_small,
                    },
                    style,
                ]}
            >
                <Text numberOfLines={1} style={{ flexShrink: 1 }}>
                    {selected?.label}
                </Text>
                <ChevronDownIcon size={18} color={colors.on_surface_variant} />
            </Pressable>
            <Offcanvas show={show} onHide={() => setShow(false)} placement="bottom" title={label} flush>
                <OptionList
                    options={options}
                    value={value}
                    onSelect={(next) => {
                        onChange?.(next);
                        setShow(false);
                    }}
                />
            </Offcanvas>
        </>
    );
}
