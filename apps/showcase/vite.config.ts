// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";

const port = parseInt(process.env.PORT || "46590");

export default defineConfig({
    server: {
        port: port,
        hmr: {
            port: port + 1,
        },
    },
    plugins: [reactRouter()],
    resolve: {
        tsconfigPaths: true,
    },
    css: {
        preprocessorOptions: {
            scss: {
                quietDeps: true,
                silenceDeprecations: ["global-builtin", "import", "color-functions", "if-function"],
            },
        },
    },
});
