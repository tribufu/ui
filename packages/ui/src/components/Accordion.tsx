// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useId, type ReactNode } from "react";
import { Accordion as BootstrapAccordion, type AccordionProps as BootstrapAccordionProps } from "react-bootstrap";

export interface AccordionItem {
    key: string;
    title: ReactNode;
    children: ReactNode;
}

export interface AccordionProps extends Pick<
    BootstrapAccordionProps,
    "activeKey" | "defaultActiveKey" | "onSelect" | "alwaysOpen" | "flush" | "className"
> {
    items: AccordionItem[];
    headingAs?: "h2" | "h3" | "h4" | "h5" | "h6";
}

/** Collapsible sections for related content, with headings and optional independent expansion. */
export default function Accordion({ items, headingAs = "h2", ...props }: AccordionProps) {
    const id = useId();

    return (
        <BootstrapAccordion {...props}>
            {items.map(({ key, title, children }, index) => {
                const panelId = `${id}-${index}`;
                return (
                    <BootstrapAccordion.Item key={key} eventKey={key}>
                        <BootstrapAccordion.Header as={headingAs} aria-controls={panelId}>
                            {title}
                        </BootstrapAccordion.Header>
                        <BootstrapAccordion.Body id={panelId}>{children}</BootstrapAccordion.Body>
                    </BootstrapAccordion.Item>
                );
            })}
        </BootstrapAccordion>
    );
}
