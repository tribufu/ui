// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useEffect, useRef, useState, type HTMLAttributeAnchorTarget, type KeyboardEvent, type ReactNode } from "react";
import { ListGroup, Modal } from "react-bootstrap";
import { LuCornerDownLeft, LuSearch, LuSearchX } from "react-icons/lu";
import { Link } from "react-router";
import SearchField from "./SearchField.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface SearchResult {
    key: string;
    label: string;
    description?: string;
    icon?: ReactNode;
    to: string;
    target?: HTMLAttributeAnchorTarget;
}

export interface SearchModalProps {
    show: boolean;
    search: string;
    onSearchChange: (search: string) => void;
    onHide: () => void;
    results: SearchResult[];
    /** Carries its own field, when the bar has none (phones). Otherwise the field of the bar stays in front. */
    field?: boolean;
    /** Opens under the end of the bar instead of its middle. */
    align?: "center" | "end";
    placeholder?: string;
}

const EMPTY_ICON_SIZE = 28;

/** The distance of the wheel that moves the selection by one, so one swipe of a trackpad does not run the list. */
const WHEEL_STEP = 24;

/**
 * The results under the search of a bar, translucent over a blurred page. While it is open the arrows, Enter and the
 * wheel drive the selection from anywhere on the page, since the focus stays in the field of the bar.
 */
export default function SearchModal({
    show,
    search,
    onSearchChange,
    onHide,
    results,
    field = false,
    align = "center",
    placeholder,
}: SearchModalProps) {
    const { t } = useUiTranslation();
    const [selected, setSelected] = useState(0);
    const resultsRef = useRef<HTMLDivElement>(null);
    const wheelDistance = useRef(0);

    useEffect(() => setSelected(0), [search, show]);

    useEffect(() => {
        getResultNodes()[selected]?.scrollIntoView({ block: "nearest" });
    }, [selected, results]);

    useEffect(() => {
        if (!show) {
            return;
        }
        wheelDistance.current = 0;

        function handleWheel(event: WheelEvent) {
            wheelDistance.current += event.deltaY;
            if (Math.abs(wheelDistance.current) < WHEEL_STEP) {
                return;
            }
            move(wheelDistance.current > 0 ? 1 : -1);
            wheelDistance.current = 0;
        }

        window.addEventListener("wheel", handleWheel, { passive: true });
        return () => window.removeEventListener("wheel", handleWheel);
    }, [show, results.length]);

    useEffect(() => {
        if (!show || field) {
            return;
        }

        function handleWindowKeyDown(event: globalThis.KeyboardEvent) {
            if (event.key === "Escape") {
                onHide();
            } else {
                handleKey(event);
            }
        }

        window.addEventListener("keydown", handleWindowKeyDown);
        return () => window.removeEventListener("keydown", handleWindowKeyDown);
    }, [show, field, selected, results.length]);

    function getResultNodes() {
        return Array.from(resultsRef.current?.querySelectorAll<HTMLAnchorElement>("[data-search-result]") ?? []);
    }

    function move(offset: number) {
        setSelected((current) => Math.min(Math.max(current + offset, 0), Math.max(results.length - 1, 0)));
    }

    function handleKey(event: KeyboardEvent | globalThis.KeyboardEvent) {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            move(1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            move(-1);
        } else if (event.key === "Enter") {
            event.preventDefault();
            getResultNodes()[selected]?.click();
        }
    }

    const term = search.trim();

    return (
        <Modal
            show={show}
            onHide={onHide}
            autoFocus={field}
            enforceFocus={field}
            restoreFocus={field}
            aria-label={t("search")}
            dialogClassName={`search-modal${align === "end" ? " search-modal-end" : ""}`}
            contentClassName="search-modal-content"
            backdropClassName="search-modal-backdrop"
        >
            {field && (
                <div className="search-modal-field">
                    <SearchField
                        value={search}
                        onChange={onSearchChange}
                        placeholder={placeholder ?? t("search")}
                        aria-label={t("search")}
                        onKeyDown={handleKey}
                        autoFocus
                    />
                </div>
            )}
            <div ref={resultsRef} className="search-modal-results">
                {results.length > 0 ? (
                    <ListGroup variant="flush">
                        {results.map((result, index) => (
                            <ListGroup.Item
                                key={result.key}
                                action
                                as={Link}
                                to={result.to}
                                target={result.target}
                                data-search-result
                                className={`d-flex align-items-center gap-3${index === selected ? " search-modal-selected" : ""}`}
                                onMouseEnter={() => setSelected(index)}
                                onClick={onHide}
                            >
                                {result.icon && <span className="d-inline-flex flex-shrink-0">{result.icon}</span>}
                                <span className="min-w-0 flex-grow-1">
                                    <span className="d-block text-truncate">{result.label}</span>
                                    {result.description && (
                                        <span className="d-block small text-body-secondary text-truncate">
                                            {result.description}
                                        </span>
                                    )}
                                </span>
                                {index === selected && (
                                    <LuCornerDownLeft
                                        className="flex-shrink-0 text-body-secondary"
                                        aria-hidden="true"
                                    />
                                )}
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                ) : (
                    <div className="d-flex flex-column align-items-center gap-2 text-body-secondary text-center py-5">
                        {term ? (
                            <LuSearchX size={EMPTY_ICON_SIZE} aria-hidden="true" />
                        ) : (
                            <LuSearch size={EMPTY_ICON_SIZE} aria-hidden="true" />
                        )}
                        <span>{term ? t("no_results") : t("type_to_search")}</span>
                    </div>
                )}
            </div>
        </Modal>
    );
}
