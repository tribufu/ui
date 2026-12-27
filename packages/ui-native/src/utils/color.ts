// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

type Channels = [red: number, green: number, blue: number];

function parse(color: string): Channels {
    return [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16)) as Channels;
}

/** A `#rrggbb` color with some transparency. */
export function alpha(color: string, opacity: number): string {
    return `rgba(${parse(color).join(", ")}, ${opacity})`;
}

/** Two `#rrggbb` colors mixed, `amount` being the part of the second one. */
export function mix(first: string, second: string, amount: number): string {
    const from = parse(first);
    const to = parse(second);
    const channels = from.map((value, index) => Math.round(value + (to[index]! - value) * amount));
    return `#${channels.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}
