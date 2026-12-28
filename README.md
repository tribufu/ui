# Tribufu UI

React and React Native components, themes and a Bootstrap 5.3 layer driven by one set of design tokens. No brand comes with them: give your
own name, mark and themes.

| Path | Holds |
| --- | --- |
| `packages/ui/` | `@tribufu/ui`: the components, on react-bootstrap and React Router, and the Bootstrap layer. |
| `packages/ui-native/` | `@tribufu/ui-native`: the components for React Native, under the same names. |
| `packages/tokens/` | `@tribufu/tokens`: the themes as JSON, their schema, and the generator of CSS, SCSS, JSON and JS. |
| `apps/showcase/` | The tokens, themes and components, running. |

The packages are not published yet.

## Use

```tsx
import { AppBar, AppShell, Brand, Main, ThemeMenu, ThemeProvider } from "@tribufu/ui";
import "@tribufu/tokens/tokens.css";
import "@tribufu/ui/styles.css";

export default function App() {
    return (
        <ThemeProvider>
            <AppShell>
                <AppBar brand={<Brand name="Acme" mark={<img src="/logo.svg" alt="" />} />} end={<ThemeMenu />} />
                <AppShell.Body>
                    <Main>Hello</Main>
                </AppShell.Body>
            </AppShell>
        </ThemeProvider>
    );
}
```

It runs inside a React Router. Import `@tribufu/ui/styles.scss` in place of `styles.css` to build on the variables of
Bootstrap, whose prefix is `tbf-`.

## React Native

```tsx
import { AppBar, Brand, Main, Text, ThemeProvider } from "@tribufu/ui-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <AppBar brand={<Brand name="Acme" />} />
                <Main>
                    <Text>Hello</Text>
                </Main>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}
```

The names and the themes are the ones of the web, the code is not shared. It needs neither Expo nor a router: navigation
goes through press callbacks. The app loads its fonts and names them in `fonts`; without it the text takes the font of
the system. `onThemeChange` and `defaultTheme` are for the app to store the choice.

## Texts

The components carry English and Portuguese, and follow the language of the react-i18next of the app. A key in the
`common` namespace of the app wins over theirs, which rewords a text or adds a language. The keys are in
`src/locales/en.json` of each package.

## Themes

A theme is a JSON file of Material 3 roles, sizes, type and motion that lists only what it changes from the one it
extends. Light, dark and two high contrast themes are included. `ThemeProvider` sets `data-tbf-theme` on the page, and
`auto` follows the system. A page written by a server also takes `<ThemeScript />` in its `head`, with the same props,
so it is never drawn in another theme first.

To add your own, write them in a folder and run the generator, which joins them to the ones here:

```sh
tribufu-tokens themes dist
```

```json
{
    "$schema": "../node_modules/@tribufu/tokens/theme.schema.json",
    "id": "acme-dark",
    "name": "Acme Dark",
    "family": "acme",
    "color_scheme": "dark",
    "extends": "tribufu-dark",
    "kind": "product",
    "colors": { "primary": "#8bd3c7", "on_primary": "#00382f" }
}
```

Load the `css/tokens.css` it writes in place of the one of the package, and give its list to the provider:
`<ThemeProvider themes={THEMES} darkTheme="acme-dark">`.

## Develop

Node with pnpm 9.

| Command | Does |
| --- | --- |
| `pnpm install` | Installs the packages. |
| `pnpm dev` | Builds the packages and starts the showcase at <http://localhost:46590>. |
| `pnpm build` | Builds the packages and the showcase. |
| `pnpm typecheck` | Builds the packages and checks the types. |

## License

[MIT](LICENSE.txt). It covers the code, not the name or the marks of Tribufu.
