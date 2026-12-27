// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Table } from "react-bootstrap";
import { THEME_TOKENS } from "@tribufu/tokens";
import { Section, useTheme } from "@tribufu/ui";
import PageFrame from "~/components/PageFrame";

export default function Page() {
    const { resolvedTheme } = useTheme();
    const theme = THEME_TOKENS[resolvedTheme];

    return (
        <PageFrame title="Typography" description="The type scale of Material 3, in the typefaces of the theme.">
            <div className="d-flex flex-column gap-4 mb-4">
                <Section title="Type scale" flush>
                    <Table responsive className="mb-0 align-middle">
                        <thead>
                            <tr>
                                <th>Role</th>
                                <th>Sample</th>
                                <th className="text-nowrap">Size / line</th>
                                <th>Weight</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(theme.typescale).map(([role, style]) => {
                                const family = role.startsWith("display") || role.startsWith("headline") ? "brand" : "plain";
                                return (
                                    <tr key={role}>
                                        <td className="text-nowrap">{role.replaceAll("_", "-")}</td>
                                        <td
                                            style={{
                                                fontFamily: `var(--tbf-sys-typeface-${family})`,
                                                fontSize: style.size,
                                                lineHeight: style.line_height,
                                                fontWeight: style.weight,
                                                letterSpacing: style.tracking,
                                            }}
                                        >
                                            Players join from the app
                                        </td>
                                        <td className="text-nowrap">
                                            {style.size} / {style.line_height}
                                        </td>
                                        <td>{style.weight}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </Table>
                </Section>
                <Section title="Typefaces">
                    {(["brand", "plain", "code", "display"] as const).map((name) => (
                        <div key={name} className="mb-3">
                            <div className="small text-body-secondary">
                                {name} · <code>{String(theme.typeface[name])}</code>
                            </div>
                            <div style={{ fontFamily: `var(--tbf-sys-typeface-${name})`, fontSize: "1.75rem" }}>
                                Join the server 0123456789
                            </div>
                        </div>
                    ))}
                </Section>
            </div>
        </PageFrame>
    );
}
