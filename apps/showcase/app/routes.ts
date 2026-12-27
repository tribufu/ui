// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
    layout("layouts/ShowcaseLayout.tsx", [
        index("routes/home.tsx"),
        route("colors", "routes/colors.tsx"),
        route("typography", "routes/typography.tsx"),
        route("shape", "routes/shape.tsx"),
        route("themes", "routes/themes.tsx"),
        route("components/:category?", "routes/components.tsx"),
    ]),
] satisfies RouteConfig;
