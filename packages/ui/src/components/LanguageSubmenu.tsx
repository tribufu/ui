// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useState } from "react";
import { Dropdown, ListGroup, Modal } from "react-bootstrap";
import { LuCheck, LuLanguages } from "react-icons/lu";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface Language {
    /** The locale, with its region: `pt-BR`. */
    code: string;
    /** The name of the language in itself: Português, English. */
    name: string;
}

export interface LanguageSubmenuProps {
    languages: Language[];
    /** Changes the language. By default it changes the one of i18next and keeps it in the `TBF_LANGUAGE` cookie. */
    onChange?: (code: string) => void;
}

export const LANGUAGE_COOKIE = "TBF_LANGUAGE";
const LANGUAGE_MAX_AGE = 31536000;
const FLAGS_URL = "https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/4x3";

/** The flag of a language is the flag of the region of its locale, so a language needs one: `pt-BR`. */
function Flag({ code }: { code: string }) {
    const region = code.split("-")[1]?.toLowerCase();
    if (!region) {
        return null;
    }
    return <img src={`${FLAGS_URL}/${region}.svg`} alt="" className="language-flag flex-shrink-0" />;
}

/**
 * The language as an item of an account menu. From `md` the languages open beside the menu, as `ThemeSubmenu` does;
 * on a phone there is no room beside it, so they take a panel of their own that scrolls.
 */
export default function LanguageSubmenu({ languages, onChange }: LanguageSubmenuProps) {
    const { t, language: active, changeLanguage } = useUiTranslation();
    const [show, setShow] = useState(false);
    const value = languages.some((language) => language.code === active) ? active : languages[0]?.code;
    const current = languages.find((language) => language.code === value);

    function select(code: string) {
        setShow(false);
        if (code === value) {
            return;
        }
        if (onChange) {
            onChange(code);
        } else {
            document.cookie = `${LANGUAGE_COOKIE}=${code}; Path=/; Max-Age=${LANGUAGE_MAX_AGE}; SameSite=Lax`;
            changeLanguage(code);
        }
    }

    const toggleContent = (
        <>
            <span className="d-flex align-items-center gap-2">
                <LuLanguages aria-hidden="true" />
                {t("language")}
            </span>
            <span className="d-flex align-items-center gap-2 text-body-secondary">
                {current?.name ?? value}
                {value && <Flag code={value} />}
            </span>
        </>
    );

    function renderName(language: Language) {
        return (
            <>
                <Flag code={language.code} />
                <span className="flex-grow-1 text-start" lang={language.code}>
                    {language.name}
                </span>
                {language.code === value && <LuCheck className="flex-shrink-0" aria-hidden="true" />}
            </>
        );
    }

    return (
        <>
            <Dropdown drop="start" className="d-none d-md-block">
                <Dropdown.Toggle
                    as="button"
                    type="button"
                    bsPrefix="dropdown-item"
                    className="d-flex align-items-center justify-content-between gap-2"
                >
                    {toggleContent}
                </Dropdown.Toggle>
                <Dropdown.Menu className="language-submenu p-0 overflow-hidden">
                    <div className="language-submenu-list overflow-y-auto py-2">
                        {languages.map((language) => (
                            <Dropdown.Item
                                as="button"
                                type="button"
                                key={language.code}
                                active={language.code === value}
                                className="d-flex align-items-center gap-2"
                                onClick={() => select(language.code)}
                            >
                                {renderName(language)}
                            </Dropdown.Item>
                        ))}
                    </div>
                </Dropdown.Menu>
            </Dropdown>
            <Dropdown.Item
                as="button"
                type="button"
                className="d-md-none d-flex align-items-center justify-content-between gap-2"
                onClick={() => setShow(true)}
            >
                {toggleContent}
            </Dropdown.Item>
            <Modal
                show={show}
                onHide={() => setShow(false)}
                scrollable
                dialogClassName="language-modal"
                backdropClassName="language-modal-backdrop"
                aria-label={t("language")}
            >
                <Modal.Header closeButton closeLabel={t("close")}>
                    <Modal.Title as="h2" className="h6 d-flex align-items-center gap-2">
                        <LuLanguages aria-hidden="true" />
                        {t("language")}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-0">
                    <ListGroup variant="flush">
                        {languages.map((language) => (
                            <ListGroup.Item
                                action
                                as="button"
                                type="button"
                                key={language.code}
                                active={language.code === value}
                                aria-current={language.code === value ? "true" : undefined}
                                className="d-flex align-items-center gap-3 py-3"
                                onClick={() => select(language.code)}
                            >
                                {renderName(language)}
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </Modal.Body>
            </Modal>
        </>
    );
}
