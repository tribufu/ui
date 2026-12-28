// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useMemo, useState, type ReactNode } from "react";
import { Button, Card, Dropdown, Form, Pagination, Spinner, Table } from "react-bootstrap";
import { LuEllipsisVertical, LuInbox, LuRefreshCw, LuSquareDashed, LuTrash2 } from "react-icons/lu";
import EmptyState from "./EmptyState.js";
import SearchField from "./SearchField.js";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

/** A page of a collection, as an API returns it. */
export interface PaginatedResult<T> {
    page: number;
    limit: number;
    total: number;
    /** Counted from the total when the API does not tell. */
    totalPages?: number;
    hasPreviousPage?: boolean;
    hasNextPage?: boolean;
    results: T[];
}

export interface DataTableColumn<T> {
    key: string;
    label: ReactNode;
    className?: string;
    render: (item: T) => ReactNode;
}

export interface DataTableProps<T> {
    result: PaginatedResult<T>;
    columns: DataTableColumn<T>[];
    getItemId: (item: T) => string | number;
    getItemName?: (item: T) => string;
    loading?: boolean;
    /** Shows a checkbox per row and the actions on the selection. */
    selectable?: boolean;
    search?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    limitOptions?: number[];
    /** Controls beside the search, such as a status select. */
    filters?: ReactNode;
    /** The menu of a row, in the last column. */
    itemActions?: (item: T) => ReactNode;
    onSearchChange?: (search: string) => void;
    onRefresh?: () => void;
    onPageChange?: (page: number) => void;
    onLimitChange?: (limit: number) => void;
    onSelectionChange?: (selected: (string | number)[]) => void;
    onDeleteSelected?: (selected: (string | number)[]) => void;
    /** More of what can be done to the selection: `Dropdown.Item`s, disabled while it is empty. */
    selectionActions?: ReactNode;
    /** Takes the place of the count and the pages, for a collection that has no total. */
    footer?: ReactNode;
}

const DEFAULT_LIMIT_OPTIONS = [10, 25, 50, 100];

/** Pages kept visible on each side of the current page. */
const PAGE_WINDOW = 1;

/** The visible page numbers, with `null` for a gap between two ranges. */
function getPageItems(page: number, totalPages: number) {
    const pages = new Set<number>([1, totalPages]);
    for (let candidate = page - PAGE_WINDOW; candidate <= page + PAGE_WINDOW; candidate++) {
        if (candidate >= 1 && candidate <= totalPages) {
            pages.add(candidate);
        }
    }

    const items: (number | null)[] = [];
    let previous = 0;
    for (const current of Array.from(pages).sort((first, second) => first - second)) {
        if (previous && current - previous > 1) {
            items.push(null);
        }
        items.push(current);
        previous = current;
    }
    return items;
}

/** A collection in a card: search and filters above, the rows, then the count and the pages. */
export default function DataTable<T>({
    result,
    columns,
    getItemId,
    getItemName,
    loading = false,
    selectable = false,
    search,
    searchPlaceholder,
    emptyMessage,
    limitOptions = DEFAULT_LIMIT_OPTIONS,
    filters,
    itemActions,
    onSearchChange,
    onRefresh,
    onPageChange,
    onLimitChange,
    onSelectionChange,
    onDeleteSelected,
    selectionActions,
    footer,
}: DataTableProps<T>) {
    const { t, language } = useUiTranslation();
    const [selected, setSelected] = useState<Set<string | number>>(new Set());

    const { results } = result;
    const totalPages = Math.max(1, result.totalPages ?? Math.ceil(result.total / result.limit));
    const page = Math.min(Math.max(1, result.page), totalPages);
    const hasPreviousPage = result.hasPreviousPage ?? page > 1;
    const hasNextPage = result.hasNextPage ?? page < totalPages;
    const start = result.total === 0 ? 0 : (page - 1) * result.limit + 1;
    const end = start === 0 ? 0 : start + results.length - 1;
    const pageItems = useMemo(() => getPageItems(page, totalPages), [page, totalPages]);
    const allVisibleSelected = results.length > 0 && results.every((item) => selected.has(getItemId(item)));
    const columnCount = columns.length + (selectable ? 1 : 0) + (itemActions ? 1 : 0);
    const format = (value: number) => value.toLocaleString(language);

    function updateSelection(next: Set<string | number>) {
        setSelected(next);
        onSelectionChange?.(Array.from(next));
    }

    function toggleItem(id: string | number) {
        const next = new Set(selected);
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }
        updateSelection(next);
    }

    function toggleVisibleItems() {
        const next = new Set(selected);
        for (const item of results) {
            if (allVisibleSelected) {
                next.delete(getItemId(item));
            } else {
                next.add(getItemId(item));
            }
        }
        updateSelection(next);
    }

    function goToPage(target: number) {
        if (target >= 1 && target <= totalPages && target !== page) {
            onPageChange?.(target);
        }
    }

    return (
        <Card className="data-table mb-4">
            {(onSearchChange || filters || onRefresh || selectable) && (
                <Card.Header className="data-table-toolbar">
                    {onSearchChange && (
                        <SearchField
                            value={search ?? ""}
                            placeholder={searchPlaceholder ?? t("search")}
                            aria-label={searchPlaceholder ?? t("search")}
                            className="data-table-search"
                            onChange={onSearchChange}
                        />
                    )}
                    {filters}
                    <div className="data-table-actions">
                        {onRefresh && (
                            <Button
                                variant="secondary"
                                className="btn-icon"
                                aria-label={t("refresh")}
                                title={t("refresh")}
                                disabled={loading}
                                onClick={onRefresh}
                            >
                                <LuRefreshCw aria-hidden="true" />
                            </Button>
                        )}
                        {selectable && (
                            <Dropdown align="end">
                                <Dropdown.Toggle
                                    variant="secondary"
                                    bsPrefix="btn"
                                    className="btn-icon"
                                    aria-label={t("more_actions")}
                                    title={t("more_actions")}
                                >
                                    <LuEllipsisVertical aria-hidden="true" />
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item
                                        className="d-flex align-items-center gap-2"
                                        disabled={selected.size === 0}
                                        onClick={() => updateSelection(new Set())}
                                    >
                                        <LuSquareDashed aria-hidden="true" />
                                        {t("clear_selection")}
                                    </Dropdown.Item>
                                    {selectionActions}
                                    <Dropdown.Divider />
                                    <Dropdown.Item
                                        className="d-flex align-items-center gap-2 text-danger"
                                        disabled={selected.size === 0}
                                        onClick={() => onDeleteSelected?.(Array.from(selected))}
                                    >
                                        <LuTrash2 aria-hidden="true" />
                                        {t("delete_selected")}
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        )}
                    </div>
                </Card.Header>
            )}
            <Table responsive hover className="align-middle mb-0" aria-busy={loading}>
                <thead>
                    <tr>
                        {selectable && (
                            <th className="data-table-check">
                                <Form.Check
                                    type="checkbox"
                                    aria-label={t("select_all_visible")}
                                    checked={allVisibleSelected}
                                    disabled={results.length === 0}
                                    onChange={toggleVisibleItems}
                                />
                            </th>
                        )}
                        {columns.map((column) => (
                            <th key={column.key} scope="col" className={column.className}>
                                {column.label}
                            </th>
                        ))}
                        {itemActions && (
                            <th scope="col" className="text-end">
                                <span className="visually-hidden">{t("actions")}</span>
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody className={loading ? "opacity-50" : undefined}>
                    {results.map((item) => {
                        const id = getItemId(item);
                        const name = getItemName?.(item) ?? String(id);
                        return (
                            <tr key={id}>
                                {selectable && (
                                    <td className="data-table-check">
                                        <Form.Check
                                            type="checkbox"
                                            aria-label={t("select_item", { name })}
                                            checked={selected.has(id)}
                                            onChange={() => toggleItem(id)}
                                        />
                                    </td>
                                )}
                                {columns.map((column) => (
                                    <td key={column.key} className={column.className}>
                                        {column.render(item)}
                                    </td>
                                ))}
                                {itemActions && <td className="text-end">{itemActions(item)}</td>}
                            </tr>
                        );
                    })}
                    {results.length === 0 && (
                        <tr>
                            <td colSpan={columnCount}>
                                {loading ? (
                                    <div className="d-flex justify-content-center py-5">
                                        <Spinner animation="border" size="sm" role="status">
                                            <span className="visually-hidden">{t("loading")}</span>
                                        </Spinner>
                                    </div>
                                ) : (
                                    <EmptyState
                                        icon={<LuInbox size={24} aria-hidden="true" />}
                                        title={emptyMessage ?? t("no_results")}
                                    />
                                )}
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <Card.Footer className="data-table-footer">
                {footer ?? (
                    <>
                        <div className="d-flex flex-wrap align-items-center gap-3 text-body-secondary">
                            <span>
                                {result.total === 0
                                    ? t("showing_no_results")
                                    : t("showing_results", {
                                          start: format(start),
                                          end: format(end),
                                          total: format(result.total),
                                      })}
                            </span>
                            {selected.size > 0 && <span>{t("selected", { total: format(selected.size) })}</span>}
                        </div>
                        <div className="d-flex flex-wrap align-items-center gap-3">
                            <Pagination className="mb-0" aria-label={t("pagination")}>
                                <Pagination.Prev disabled={!hasPreviousPage} onClick={() => goToPage(page - 1)}>
                                    <span aria-hidden="true">‹</span>
                                    <span className="visually-hidden">{t("previous")}</span>
                                </Pagination.Prev>
                                {pageItems.map((item, index) =>
                                    item === null ? (
                                        <Pagination.Ellipsis key={`gap-${index}`} disabled />
                                    ) : (
                                        <Pagination.Item
                                            key={item}
                                            active={item === page}
                                            activeLabel={t("current")}
                                            onClick={() => goToPage(item)}
                                        >
                                            {item}
                                        </Pagination.Item>
                                    ),
                                )}
                                <Pagination.Next disabled={!hasNextPage} onClick={() => goToPage(page + 1)}>
                                    <span aria-hidden="true">›</span>
                                    <span className="visually-hidden">{t("next")}</span>
                                </Pagination.Next>
                            </Pagination>
                            {onLimitChange && (
                                <Form.Select
                                    className="data-table-limit"
                                    value={result.limit}
                                    aria-label={t("results_per_page")}
                                    onChange={(event) => onLimitChange(Number(event.target.value))}
                                >
                                    {limitOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {t("per_page", { total: format(option) })}
                                        </option>
                                    ))}
                                </Form.Select>
                            )}
                        </div>
                    </>
                )}
            </Card.Footer>
        </Card>
    );
}
