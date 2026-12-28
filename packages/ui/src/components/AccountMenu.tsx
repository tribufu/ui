// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Dropdown } from "react-bootstrap";
import { LuCircleUser, LuLogIn, LuLogOut, LuUser, LuUserCog, LuUserPlus } from "react-icons/lu";
import { Form, Link } from "react-router";
import Avatar from "./Avatar.js";
import LanguageSubmenu, { type Language } from "./LanguageSubmenu.js";
import ThemeSubmenu from "./ThemeSubmenu.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface AccountMenuUser {
    name: string;
    /** Shown as `@handle` at the top of the menu. */
    handle?: string | null;
    email?: string | null;
    picture?: string | null;
}

export interface AccountMenuProps {
    /** The person signed in; signed out, the menu offers to sign in. */
    user?: AccountMenuUser | null;
    /** The public profile of the person, on Community. */
    profileUrl?: string;
    /** Where the account is managed, on Account. */
    accountUrl?: string;
    /** The route where the account is managed, for an app that does it itself, instead of `accountUrl`. */
    accountTo?: string;
    /** Sign in and sign up. Without them the menu has neither, as when sign in is turned off. */
    signInUrl?: string;
    signUpUrl?: string;
    /** The route that signs out, posted to. Without it the menu has no sign out. */
    signOutAction?: string;
    /** Signs out without leaving the page, instead of `signOutAction`. */
    onSignOut?: () => void;
    /** The languages of the app, each in its own name. */
    languages: Language[];
    onLanguageChange?: (code: string) => void;
    /** Items of the app, after the links of the account and before the preferences. */
    children?: ReactNode;
}

const AVATAR_SIZE = 32;

/** The account at the end of the app bar: the links of the account, the theme, the language and signing out. */
export default function AccountMenu({
    user,
    profileUrl,
    accountUrl,
    accountTo,
    signInUrl,
    signUpUrl,
    signOutAction,
    onSignOut,
    languages,
    onLanguageChange,
    children,
}: AccountMenuProps) {
    const { t } = useUiTranslation();
    const signOutItem = (
        <Dropdown.Item
            as="button"
            type={onSignOut ? "button" : "submit"}
            className="d-flex align-items-center gap-2 text-danger"
            onClick={onSignOut}
        >
            <LuLogOut aria-hidden="true" />
            {t("logout")}
        </Dropdown.Item>
    );
    const label = user ? user.name : t("login");

    return (
        <Dropdown align="end">
            <Dropdown.Toggle
                variant="link"
                className="account-menu-toggle d-flex align-items-center gap-2"
                aria-label={t("account")}
                title={label}
            >
                {user ? (
                    <Avatar src={user.picture} name={user.name} size={AVATAR_SIZE} />
                ) : (
                    <LuCircleUser size={AVATAR_SIZE} aria-hidden="true" />
                )}
                <span className="d-none d-md-inline text-truncate">{label}</span>
            </Dropdown.Toggle>
            <Dropdown.Menu className="account-menu">
                {user && (
                    <>
                        <Dropdown.ItemText className="d-flex flex-column lh-sm">
                            <span className="fw-semibold text-truncate">{user.name}</span>
                            {user.handle && (
                                <span className="small text-body-secondary text-truncate">@{user.handle}</span>
                            )}
                            {user.email && (
                                <span className="small text-body-secondary text-truncate">{user.email}</span>
                            )}
                        </Dropdown.ItemText>
                        <Dropdown.Divider />
                        {profileUrl && (
                            <Dropdown.Item href={profileUrl} className="d-flex align-items-center gap-2">
                                <LuUser aria-hidden="true" />
                                {t("my_profile")}
                            </Dropdown.Item>
                        )}
                        {accountUrl && (
                            <Dropdown.Item href={accountUrl} className="d-flex align-items-center gap-2">
                                <LuUserCog aria-hidden="true" />
                                {t("manage_account")}
                            </Dropdown.Item>
                        )}
                        {accountTo && (
                            <Dropdown.Item as={Link} to={accountTo} className="d-flex align-items-center gap-2">
                                <LuUserCog aria-hidden="true" />
                                {t("manage_account")}
                            </Dropdown.Item>
                        )}
                        {(profileUrl || accountUrl || accountTo) && <Dropdown.Divider />}
                    </>
                )}
                {children}
                <ThemeSubmenu />
                <LanguageSubmenu languages={languages} onChange={onLanguageChange} />
                {user && (onSignOut || signOutAction) && (
                    <>
                        <Dropdown.Divider />
                        {onSignOut ? (
                            signOutItem
                        ) : (
                            <Form method="post" action={signOutAction} reloadDocument>
                                {signOutItem}
                            </Form>
                        )}
                    </>
                )}
                {!user && (signInUrl || signUpUrl) && (
                    <>
                        <Dropdown.Divider />
                        {signInUrl && (
                            <Dropdown.Item href={signInUrl} className="d-flex align-items-center gap-2">
                                <LuLogIn aria-hidden="true" />
                                {t("login")}
                            </Dropdown.Item>
                        )}
                        {signUpUrl && (
                            <Dropdown.Item href={signUpUrl} className="d-flex align-items-center gap-2">
                                <LuUserPlus aria-hidden="true" />
                                {t("register")}
                            </Dropdown.Item>
                        )}
                    </>
                )}
            </Dropdown.Menu>
        </Dropdown>
    );
}
