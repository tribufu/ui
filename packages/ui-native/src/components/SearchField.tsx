// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { SearchIcon } from "lucide-react-native";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import FormControl, { type FormControlProps } from "./FormControl.js";

export interface SearchFieldProps extends Omit<FormControlProps, "icon" | "value" | "onChange" | "onChangeText"> {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchField({ value, onChange, placeholder, ...props }: SearchFieldProps) {
    const { t } = useUiTranslation();

    return (
        <FormControl
            accessibilityLabel={placeholder ?? t("search")}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            {...props}
            icon={SearchIcon}
            placeholder={placeholder ?? t("search")}
            value={value}
            onChangeText={onChange}
        />
    );
}
