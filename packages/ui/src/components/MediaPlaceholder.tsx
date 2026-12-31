// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { CSSProperties, ReactNode } from "react";

export interface MediaPlaceholderProps {
    /** What kind of thing has no picture. */
    icon: ReactNode;
    /** The width over the height, 16 / 9 unless given. */
    ratio?: CSSProperties["aspectRatio"];
    className?: string;
}

/** Stands for the picture of something that has none yet, on the raised gray of the theme. */
export default function MediaPlaceholder({ icon, ratio = "16 / 9", className }: MediaPlaceholderProps) {
    return (
        <div
            className={["media-placeholder", className].filter(Boolean).join(" ")}
            style={{ aspectRatio: ratio }}
            aria-hidden="true"
        >
            {icon}
        </div>
    );
}
