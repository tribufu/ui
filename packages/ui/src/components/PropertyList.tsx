// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import type { ReactNode } from "react";

export interface Property {
    label: string;
    value: ReactNode;
}

export interface PropertyListProps {
    properties: Property[];
}

/** Labels and values to read, one per row, the label at 40% of the width. */
export default function PropertyList({ properties }: PropertyListProps) {
    return (
        <dl className="property-list mb-0">
            {properties.map((property) => (
                <div key={property.label} className="property-list-row">
                    <dt className="text-body-secondary fw-normal">{property.label}</dt>
                    <dd className="mb-0 text-break">{property.value}</dd>
                </div>
            ))}
        </dl>
    );
}
