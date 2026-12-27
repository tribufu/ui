// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useEffect, useState, type CSSProperties } from "react";

export interface AvatarProps {
    src?: string | null;
    name?: string | null;
    size?: number;
    /** A circle; a rounded square when false, as groups and organizations are. */
    round?: boolean;
    className?: string;
}

/** The colors react-avatar picks from a name, so a person has the same avatar in every app. */
const COLORS = ["#A62A21", "#7e3794", "#0B51C1", "#3A6024", "#A81563", "#B3003C"];

function initials(name: string) {
    const words = name.trim().split(/\s+/).filter(Boolean);
    return words
        .slice(0, 2)
        .map((word) => word[0]!.toUpperCase())
        .join("");
}

function colorOf(name: string) {
    let sum = 0;
    for (const character of name) {
        sum += character.charCodeAt(0);
    }
    return COLORS[sum % COLORS.length];
}

/** The photo of a person or group, or up to two initials on a color picked from the name, also when the photo fails. */
export default function Avatar({ src, name, size = 40, round = true, className }: AvatarProps) {
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [src]);

    const style: CSSProperties = {
        width: size,
        height: size,
        fontSize: size * 0.4,
        borderRadius: round ? "50%" : "var(--tbf-border-radius)",
    };
    const classes = ["avatar d-inline-flex align-items-center justify-content-center flex-shrink-0", className]
        .filter(Boolean)
        .join(" ");

    if (src && !failed) {
        return (
            <img
                src={src}
                alt={name ?? ""}
                width={size}
                height={size}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                // A photo that failed before hydration fired its error event before React listened to it.
                ref={(image) => {
                    if (image?.complete && image.naturalWidth === 0) {
                        setFailed(true);
                    }
                }}
                className={`${classes} object-fit-cover`}
                style={style}
            />
        );
    }
    return (
        <span
            className={classes}
            style={{ ...style, backgroundColor: colorOf(name ?? "?"), color: "#ffffff" }}
            role="img"
            aria-label={name ?? undefined}
        >
            {initials(name ?? "?")}
        </span>
    );
}
