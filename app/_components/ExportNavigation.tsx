"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, CSSProperties } from "react";
import {
  CreateSpace,
  PlusIcon,
  Horizons,
  Team,
  Progress,
  Insights,
  Templates,
  Climbs,
  Magazine,
  AddGoal,
  Search,
  Settings,
  HideSidebar,
  MoreIcon,
  Arrow
} from "../_components/icons";

type MainNavItem = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string; size?: number }>;
  indicator?: boolean;
};

type SubNavItem = {
  label: string;
  href: string;
  exact?: boolean;
};

const mainNavItems: MainNavItem[] = [
  { label: "Перспективы", href: "/horizons", icon: Horizons },
  // { label: "Команда", href: "/team", icon: Team, indicator: true },
  { label: "Прогресс", href: "/progress", icon: Progress },
  { label: "Инсайты", href: "/stats", icon: Insights },
  // { label: "Шаблоны", href: "/templates", icon: Templates },
  // { label: "Подъёмы", href: "/climbs", icon: Climbs, indicator: true },
  // { label: "Журнал", href: "/magazine", icon: Magazine },
];

const horizonLinks: SubNavItem[] = [
  { label: "Входящие", href: "/inbox", exact: true },
  { label: "Перспективы", href: "/horizons", exact: true },
  { label: "Часы", href: "/horizons/hours", exact: true },
  { label: "Дни", href: "/horizons/days", exact: true },
  { label: "Недели", href: "/horizons/weeks", exact: true },
  { label: "Месяцы", href: "/horizons/months", exact: true },
  { label: "Годы", href: "/horizons/years", exact: true },
];

const boardLinks: SubNavItem[] = [
  { label: "Канбан", href: "/boards/kanban", exact: true },
];

function isActive(pathname: string, item: SubNavItem | MainNavItem) {
  if ("exact" in item && item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function SpaceNav() {
  return (
    <div className="SpacesNav" style={{ height: 86 }}>
      <div className="SpacesNav-space _isActive" style={{ position: "absolute", height: 48, transform: "none" }}>
        <div className="WithTooltip">
          <Settings className="Icon SpacesNav-space-settings" />
          <div className="SpacesNav-space-avatar_wrap">
            <div
              className="Avatar SpacesNav-space-avatar"
              style={{
                fontSize: 22.3529,
                backgroundColor: "rgb(255, 68, 90)",
                width: 38,
                height: 38,
              }}
            >
              A
            </div>
          </div>
          <div className="SpacesNav-space-edge" />
        </div>
      </div>

      <div style={{ position: "absolute", height: 48, transform: "translate3d(0px, 48px, 0px)" }}>
        <div className="WithTooltip SpacesNav-add_button">
          <button className="IconButton _variant_default" role="button" aria-label="Add space">
            <CreateSpace className="Icon" size={40} />
          </button>
        </div>
      </div>
    </div>
  );
}

function IconNav({ pathname }: { pathname: string }) {
  const activeIndex = Math.max(0, mainNavItems.findIndex((item) => isActive(pathname, item)));

  return (
    <nav className="IconNav" style={{ "--nav_circle_display": "block", "--matched_index": activeIndex } as CSSProperties}>
      {mainNavItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item);

        return (
          <div className="WithTooltip IconNav-container" key={item.href}>
            <Link className={`RouterLink${active ? " active" : ""}`} href={item.href}>
              {item.indicator ? <div className="UpdateIndicator IconNav-indicator" /> : null}
              <button
                className={`IconButton IconNav-Icon-button _variant_default${active ? " _active" : ""}`}
                role="button"
                aria-label={item.label}
                type="button"
              >
                <Icon className="Icon" size={item.label === "Team" || item.label === "Templates" ? 32 : 24} />
              </button>
            </Link>
          </div>
        );
      })}
      <div className="IconNav-nav_circle" />
    </nav>
  );
}

function HeaderBottom() {
  return (
    <div className="Header-bottom">
      <div className="WithTooltip Header-addNewGoal">
        <button className="IconButton _variant_default" role="button" type="button" aria-label="Add item">
          <AddGoal className="Icon" size={24} />
        </button>
      </div>
      <div className="WithTooltip Header-search">
        <button className="IconButton _variant_default" role="button" type="button" aria-label="Search">
          <Search className="Icon" size={24} />
        </button>
      </div>
      <div
        className="WithTooltip Menu-target Header-more_nav"
        data-is-menu-reference="true"
        data-has-focus-inside="false"
        aria-expanded="false"
        aria-haspopup="menu"
      >
        <button className="IconButton _variant_default" role="button" type="button" aria-label="More">
          <Settings className="Icon" size={25} />
        </button>
      </div>
    </div>
  );
}

function PrimaryNavigation({ pathname }: { pathname: string }) {
  return (
    <nav className="NavigationContainer-nav" style={{ marginLeft: 0 }}>
      <div className="NavigationContainer-scroll">
        <header className="Header">
          <div className="Header-top">
            <SpaceNav />
            <IconNav pathname={pathname} />
          </div>
          <HeaderBottom />
        </header>

        <div className="WithTooltip NavigationContainer-hide_button">
          <button className="IconButton _variant_default" role="button" type="button" aria-label="Collapse navigation">
            <HideSidebar className="Icon" size={24} style={{ transform: "rotate(0deg)" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function SubMenuLink({ item, pathname }: { item: SubNavItem; pathname: string }) {
  const active = isActive(pathname, item);

  return (
    <Link aria-current={active ? "page" : undefined} className={`SubMenu-link${active ? " _selected" : ""}`} href={item.href}>
      <div className="SubMenu-link-label">{item.label}</div>
      {item.label === "Horizons" ? (
        <div
          className="Menu-target SubMenu-link-more_button"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
        >
          <MoreIcon className="Icon RoundMoreIcon SubMenu-link-more_button-icon" size={24} />
        </div>
      ) : null}
    </Link>
  );
}

function getVisibleBoardLinks(pathname: string): SubNavItem[] {
  if (pathname === "/inbox") {
    return [
      { label: "Inbox", href: "/inbox", exact: true },
      { label: "Project", href: "/boards/project", exact: true },
      { label: "Kanban", href: "/boards/kanban", exact: true },
    ];
  }

  return [
    { label: "Project", href: "/boards/project", exact: true },
    { label: "Kanban", href: "/boards/kanban", exact: true },
  ];
}

function BoardsList({ pathname }: { pathname: string }) {
  const visibleBoardLinks = getVisibleBoardLinks(pathname);

  return (
    <div className="BoardsList" data-droppable-id="DraggableBoards" data-droppable-mode="sortable">
      {visibleBoardLinks.map((board) => {
        const active = isActive(pathname, board);

        return (
          <Link
            className={`BoardsList-item${active ? " _selected" : ""}`}
            data-draggable-id={board.label}
            aria-disabled="false"
            href={board.href}
            role="button"
            aria-roledescription="draggable"
            aria-pressed="false"
            aria-grabbed="false"
            key={board.href}
          >
            <div className="BoardsList-item-label">{board.label}</div>
            <div className="BoardsList-item-spacer" />
            <div>
              <div
                className="Menu-target BoardsList-item-more_button"
                data-is-menu-reference="true"
                data-has-focus-inside="false"
                aria-expanded="false"
                aria-haspopup="menu"
              >
                <MoreIcon className="Icon RoundMoreIcon BoardsList-item-more_button-icon" size={24} />
              </div>
            </div>
          </Link>
        );
      })}

      <button className="TextButton BoardAddButton" type="button">
        <div className="Spinner" />
        <span className="TextButton-content">Добавить...</span>
      </button>
    </div>
  );
}

function BoardsSection({ pathname }: { pathname: string }) {
  return (
    <div className="CollapsedBlock _open">
      <h3 className="CollapsedBlock-title">
        Доски
        <Arrow className="Icon CollapsedBlock-arrow" size={24} />
      </h3>
      <div className="CollapsedBlock-list">
        <div className="SubMenu-menu_sub-list">
          <div>
            <button className="IconButton AddBoardTitleButton _variant_default" role="button" type="button" aria-label="Add board">
              <PlusIcon className="Icon" size={16} />
            </button>
            <BoardsList pathname={pathname} />
            <div data-dnd-overlay="true" style={{ opacity: 1, pointerEvents: "none" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SubMenu({ pathname }: { pathname: string }) {
  return (
    <div className="Resizer SubMenu" style={{ width: 240 }}>
      <aside className="SubMenu-container">
        <div className="SubMenu-block">
          {horizonLinks.map((item) => (
            <SubMenuLink item={item} pathname={pathname} key={item.href} />
          ))}
        </div>

        <BoardsSection pathname={pathname} />

        <div className="SubMenu-bottom_separator" />
        <div className="SubMenu-additional_boards">
          <Link className="SubMenu-link" href="/colored">
            <div className="SubMenu-link-label">Colors</div>
          </Link>
          {/* <Link className="SubMenu-link" href="/my-climbs">
            <div className="SubMenu-link-label">Climbs</div>
          </Link> */}
        </div>
      </aside>
      <div className="Resizer-control">
        <div className="Resizer-line" />
      </div>
    </div>
  );
}

export function ExportNavigation() {
  const pathname = usePathname();

  return (
    <>
      <PrimaryNavigation pathname={pathname} />
      <SubMenu pathname={pathname} />
    </>
  );
}
