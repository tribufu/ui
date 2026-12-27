// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useMemo, useState } from "react";
import { Button } from "react-bootstrap";
import { Outlet, useLocation } from "react-router";
import {
    LuBlocks,
    LuHouse,
    LuLayoutDashboard,
    LuLayoutList,
    LuPalette,
    LuSearch,
    LuShapes,
    LuSwatchBook,
    LuType,
} from "react-icons/lu";
import {
    AppBar,
    AppShell,
    Brand,
    isActivePath,
    Main,
    MobileTabs,
    NavigationDrawer,
    SearchField,
    SearchModal,
    SideBar,
    ThemeMenu,
    ToolBar,
    type SideBarItem,
} from "@tribufu/ui";
import { COMPONENT_CATEGORIES } from "~/components/componentCategories";

const COMPONENT_ITEMS = COMPONENT_CATEGORIES.map((category) => {
    const { key, label, icon: Icon } = category;
    return {
        to: `/components/${key}`,
        label,
        icon: <Icon />,
        sectionLabel: "sectionLabel" in category ? category.sectionLabel : undefined,
    };
});

const ITEMS: (SideBarItem & { to: string })[] = [
    { to: "/", label: "Overview", icon: <LuHouse />, end: true },
    { to: "/colors", label: "Colors", icon: <LuSwatchBook />, sectionLabel: "Foundations" },
    { to: "/typography", label: "Typography", icon: <LuType /> },
    { to: "/shape", label: "Shape and space", icon: <LuShapes /> },
    { to: "/themes", label: "Themes", icon: <LuPalette /> },
    {
        to: "/components",
        label: "Components",
        icon: <LuBlocks />,
        sectionLabel: "Showcase",
        children: [
            { to: "/components", label: "Component overview", icon: <LuLayoutList />, end: true },
            ...COMPONENT_ITEMS,
        ],
    },
];

const PAGES = [...ITEMS, ...COMPONENT_ITEMS].map(({ to, label, icon }) => ({
    key: to,
    label,
    to,
    icon,
}));

export default function ShowcaseLayout() {
    const { pathname } = useLocation();
    const [showMenu, setShowMenu] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchField, setSearchField] = useState(false);
    const [search, setSearch] = useState("");
    const section = ITEMS.find((item) => isActivePath(pathname, item));

    const results = useMemo(
        () => PAGES.filter((page) => page.label.toLowerCase().includes(search.trim().toLowerCase())),
        [search],
    );

    function openSearch(field: boolean) {
        setSearchField(field);
        setShowSearch(true);
    }

    function closeSearch() {
        setShowSearch(false);
        setSearch("");
    }

    return (
        <AppShell>
            <AppBar
                fluid
                brand={<Brand name="Tribufu UI" />}
                onMenu={() => setShowMenu(true)}
                end={
                    <>
                        <Button
                            variant="link"
                            className="d-md-none"
                            aria-label="Search"
                            onClick={() => openSearch(true)}
                        >
                            <LuSearch size={22} />
                        </Button>
                        <ThemeMenu />
                    </>
                }
            >
                <div className={showSearch && !searchField ? "navbar-search-open" : undefined}>
                    <SearchField
                        value={search}
                        placeholder="Search the showcase"
                        onFocus={() => openSearch(false)}
                        onChange={(value) => {
                            setSearch(value);
                            openSearch(false);
                        }}
                    />
                </div>
            </AppBar>
            <ToolBar
                fluid
                icon={section && (section.end ? <LuLayoutDashboard /> : section.icon)}
                title={section?.label}
            />
            <AppShell.Body>
                <SideBar
                    id="showcase-sidebar"
                    items={ITEMS}
                    collapsed={sidebarCollapsed}
                    onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}
                />
                <Main
                    key={section?.to === "/components" ? pathname : undefined}
                >
                    <Outlet />
                </Main>
            </AppShell.Body>
            <MobileTabs items={ITEMS} />
            <NavigationDrawer
                title={<Brand name="Tribufu UI" />}
                show={showMenu}
                onHide={() => setShowMenu(false)}
                items={ITEMS}
                label="Showcase navigation"
            />
            <SearchModal
                show={showSearch}
                field={searchField}
                search={search}
                onSearchChange={setSearch}
                onHide={closeSearch}
                results={results}
                placeholder="Search the showcase"
            />
        </AppShell>
    );
}
