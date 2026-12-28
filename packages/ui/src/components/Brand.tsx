// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";
import { Link } from "react-router";

export interface BrandProps {
    /** The name of the product. */
    name: ReactNode;
    /**
     * The mark beside the name: an `svg` or an `img`. The app bar sizes it, and elsewhere it is 32px unless it has a
     * width of its own.
     */
    mark?: ReactNode;
    /** Where the brand leads: the start of the product. */
    to?: string;
    /** Another site for the mark, when the product belongs to a larger one. The name still leads to `to`. */
    markUrl?: string;
    /** The name of the site of `markUrl`, for screen readers. */
    markLabel?: string;
}

/** The mark and the name of a product, leading to its start. */
export default function Brand({ name, mark, to = "/", markUrl, markLabel }: BrandProps) {
    const symbol = mark && <span className="brand-mark d-inline-flex flex-shrink-0">{mark}</span>;
    const wordmark = <span className="brand-wordmark fs-5">{name}</span>;

    if (!markUrl) {
        return (
            <Link to={to} className="brand d-flex align-items-center gap-2 text-reset text-decoration-none">
                {symbol}
                {wordmark}
            </Link>
        );
    }

    return (
        <span className="brand d-flex align-items-center gap-2">
            <a href={markUrl} className="d-flex text-reset" aria-label={markLabel}>
                {symbol}
            </a>
            <Link to={to} className="text-reset text-decoration-none">
                {wordmark}
            </Link>
        </span>
    );
}
