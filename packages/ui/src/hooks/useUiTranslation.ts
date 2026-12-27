// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { createInstance, type i18n as I18n } from "i18next";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import en from "../locales/en.json" with { type: "json" };
import pt from "../locales/pt.json" with { type: "json" };

/** The namespace of the app whose texts win over the ones of the package. */
const NAMESPACE = "common";
const DEFAULT_LANGUAGE = "en";

const embedded = createInstance();
void embedded.init({
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    initAsync: false,
    interpolation: { escapeValue: false },
    resources: { en: { translation: en }, pt: { translation: pt } },
});

export interface UiTranslation {
    t: (key: string, options?: Record<string, unknown>) => string;
    language: string;
    changeLanguage: (language: string) => void;
}

/**
 * The texts of the components, in the language of the i18next of the app. A key in the `common` namespace of the app
 * wins, which is how it rewords a text or adds a language; the others come from the English and Portuguese of the package.
 */
export function useUiTranslation(): UiTranslation {
    const { t, i18n } = useTranslation(NAMESPACE);
    // Without an instance, react-i18next returns an empty object in its place.
    const app = i18n as Partial<I18n>;
    const language = app.language ?? DEFAULT_LANGUAGE;

    return useMemo(() => {
        const fallback = embedded.getFixedT(language);
        return {
            t: (key, options = {}) =>
                app.exists?.(key, { ...options, ns: NAMESPACE }) ? String(t(key, options)) : fallback(key, options),
            language,
            changeLanguage: (next) => void app.changeLanguage?.(next),
        };
    }, [t, app, language]);
}
