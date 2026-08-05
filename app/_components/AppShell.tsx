import type { ReactNode } from "react";
import { ExportNavigation } from "./ExportNavigation";
import { CalendarIcon, FilterIcon, ProfileIcon } from "./icons";

type FloatingButtonsProps = {
  backgroundButton?: boolean;
  calendarButton?: boolean;
};

export function AppShell({ children, tail }: { children: ReactNode; tail?: ReactNode }) {
  return (
    <main className="ritm-export-page">
      <div id="root">
        <div id="app-wrapper" className="App" data-route="/horizons/" style={{ height: "842px" }}>
          <div className="NavigationContainer">
            <ExportNavigation />
            <div className="NavigationContainer-content">{children}</div>
          </div>
          {tail}
        </div>
      </div>
    </main>
  );
}

export function FloatingButtons({ backgroundButton = false, calendarButton = false }: FloatingButtonsProps) {
  return (
    <div className="App-FloatingButtons">
      {backgroundButton ? <div className="BackgroundSelectButton" /> : null}
      <div className="WithTooltip">
        <button className="IconButton _variant_default" role="button" type="button">
          <ProfileIcon />
        </button>
      </div>
      <div className="WithTooltip">
        <button
          className="Button _variant_black _size_small _shape_circle Menu-target"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
          type="button"
        >
          <div className="Button-spinner_wrap">
            <div className="Spinner" />
          </div>
          <span className="Button-content">
            <FilterIcon />
          </span>
        </button>
      </div>
      {calendarButton ? (
        <div className="WithTooltip">
          <button
            className="Button _variant_black _size_small _shape_circle Menu-target"
            data-is-menu-reference="true"
            data-has-focus-inside="false"
            aria-expanded="false"
            aria-haspopup="menu"
            type="button"
          >
            <div className="Button-spinner_wrap">
              <div className="Spinner" />
            </div>
            <span className="Button-content">
              <CalendarIcon style={{ marginTop: -2 }} />
            </span>
          </button>
        </div>
      ) : null}
      <div className="WithTooltip">
        <button
          className="Button _variant_black _size_small _shape_circle Menu-target"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
          type="button"
        >
          <div className="Button-spinner_wrap">
            <div className="Spinner" />
          </div>
          <span className="Button-content">?</span>
        </button>
      </div>
    </div>
  );
}

export function Portals() {
  return (
    <>
      <div data-dnd-overlay="true" style={{ opacity: 1, pointerEvents: "none" }} />
      <div id="draggable" />
      <div id="drawers" />
      <div id="notification-portal" />
      <div id="dropdownPortal" />
    </>
  );
}
