// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import {
    CircleUserIcon,
    LanguagesIcon,
    LogInIcon,
    LogOutIcon,
    SunMoonIcon,
    UserCogIcon,
    UserIcon,
    UserPlusIcon,
} from "lucide-react-native";
import { useState, type ReactNode } from "react";
import { Platform, View } from "react-native";
import { useTheme } from "../hooks/useTheme.js";
import { useThemeOptions } from "../hooks/useThemeOptions.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
import type { Language } from "../types/Language.js";
import Avatar from "./Avatar.js";
import Button from "./Button.js";
import Dropdown from "./Dropdown.js";
import DropdownDivider from "./DropdownDivider.js";
import DropdownItem from "./DropdownItem.js";
import Offcanvas from "./Offcanvas.js";
import OptionList from "./OptionList.js";
import Text from "./Text.js";

export interface AccountMenuUser {
    name: string;
    /** Shown as `@handle` at the top of the menu. */
    handle?: string | null;
    picture?: string | null;
}

export interface AccountMenuProps {
    /** The person signed in; signed out, the menu offers to sign in. */
    user?: AccountMenuUser | null;
    /** Each item is in the menu only when the app says what it does. */
    onProfile?: () => void;
    onAccount?: () => void;
    onSignIn?: () => void;
    onSignUp?: () => void;
    onSignOut?: () => void;
    /** The languages of the app. */
    languages: Language[];
    onLanguageChange?: (code: string) => void;
    /** Items of the app, after the links of the account and before the preferences. */
    children?: ReactNode;
}

type Panel = "theme" | "language";

const AVATAR_SIZE = 32;

/** iOS shows one modal at a time, so a panel opened from the menu waits for the menu to fade out. */
const MENU_FADE = Platform.OS === "ios" ? 350 : 0;

/**
 * The account at the end of the app bar: its links, the theme, the language and signing out. The theme and the language
 * open in a panel, since a phone has no room beside the menu.
 */
export default function AccountMenu({
    user,
    onProfile,
    onAccount,
    onSignIn,
    onSignUp,
    onSignOut,
    languages,
    onLanguageChange,
    children,
}: AccountMenuProps) {
    const { t, language, changeLanguage } = useUiTranslation();
    const { theme, tokens, setTheme } = useTheme();
    const themeOptions = useThemeOptions();
    const [panel, setPanel] = useState<Panel | null>(null);
    const { colors, space } = tokens;
    const themeName =
        themeOptions.find((option) => option.value === theme)?.label ?? (theme === tokens.id ? tokens.name : theme);
    const languageName = languages.find((item) => item.code === language)?.name ?? language;

    function openPanel(next: Panel) {
        setTimeout(() => setPanel(next), MENU_FADE);
    }

    return (
        <>
            <Dropdown
                toggle={({ onPress }) => (
                    <Button
                        variant="nav"
                        onPress={onPress}
                        accessibilityLabel={user ? `${t("account")}, ${user.name}` : t("account")}
                        style={{ paddingHorizontal: 0 }}
                    >
                        {user ? (
                            <Avatar src={user.picture} name={user.name} size={AVATAR_SIZE} />
                        ) : (
                            <CircleUserIcon size={26} color={colors.on_surface_variant} />
                        )}
                    </Button>
                )}
            >
                {user && (
                    <>
                        <View style={{ paddingVertical: space.space_1, paddingHorizontal: space.space_3 }}>
                            <Text weight="semibold" numberOfLines={1}>
                                {user.name}
                            </Text>
                            {user.handle && (
                                <Text variant="body_medium" muted numberOfLines={1}>
                                    @{user.handle}
                                </Text>
                            )}
                        </View>
                        <DropdownDivider />
                        {onProfile && <DropdownItem icon={UserIcon} label={t("my_profile")} onPress={onProfile} />}
                        {onAccount && (
                            <DropdownItem icon={UserCogIcon} label={t("manage_account")} onPress={onAccount} />
                        )}
                        {(onProfile || onAccount) && <DropdownDivider />}
                    </>
                )}
                {children}
                <DropdownItem
                    icon={SunMoonIcon}
                    label={t("theme")}
                    trailing={<Text muted>{themeName}</Text>}
                    onPress={() => openPanel("theme")}
                />
                <DropdownItem
                    icon={LanguagesIcon}
                    label={t("language")}
                    trailing={<Text muted>{languageName}</Text>}
                    onPress={() => openPanel("language")}
                />
                {user && onSignOut && (
                    <>
                        <DropdownDivider />
                        <DropdownItem icon={LogOutIcon} label={t("logout")} danger onPress={onSignOut} />
                    </>
                )}
                {!user && (onSignIn || onSignUp) && (
                    <>
                        <DropdownDivider />
                        {onSignIn && <DropdownItem icon={LogInIcon} label={t("login")} onPress={onSignIn} />}
                        {onSignUp && <DropdownItem icon={UserPlusIcon} label={t("register")} onPress={onSignUp} />}
                    </>
                )}
            </Dropdown>
            <Offcanvas
                show={panel === "theme"}
                onHide={() => setPanel(null)}
                placement="bottom"
                title={t("theme")}
                flush
            >
                <OptionList
                    options={themeOptions}
                    value={theme}
                    onSelect={(next) => {
                        setTheme(next);
                        setPanel(null);
                    }}
                />
            </Offcanvas>
            <Offcanvas
                show={panel === "language"}
                onHide={() => setPanel(null)}
                placement="bottom"
                title={t("language")}
                flush
            >
                <OptionList
                    options={languages.map(({ code, name }) => ({ value: code, label: name }))}
                    value={language}
                    onSelect={(next) => {
                        (onLanguageChange ?? changeLanguage)(next);
                        setPanel(null);
                    }}
                />
            </Offcanvas>
        </>
    );
}
