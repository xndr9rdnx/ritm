import Link from "next/link";
import type { CSSProperties } from "react";
import { AppShell, FloatingButtons, Portals } from "./AppShell";
import { Goal, GoalOptionsButtons, GoalsList } from "./Goals";

export type AxisColumn = {
  title: string;
  subtitle: string;
  href: string;
  current?: boolean;
  goals?: Goal[];
  hoverAdd?: boolean;
};

type HorizonAxisPageProps = {
  columns: AxisColumn[];
  panelLabel: string;
  cellWidth?: number;
};

export function HorizonAxisPage({ columns, panelLabel, cellWidth = 300 }: HorizonAxisPageProps) {
  return (
    <AppShell
      tail={
        <>
          <FloatingButtons calendarButton />
          <Portals />
        </>
      }
    >
      <div className="AxisView">
        <div className="AxisView-scroll">
          <div className="AxisView-cells">
            {columns.map((column, index) => (
              <AxisViewCell column={column} index={index} width={cellWidth} key={`${column.title}-${column.subtitle}`} />
            ))}
          </div>
        </div>
        <CollapsedPanel label={panelLabel} />
      </div>
    </AppShell>
  );
}

function AxisViewCell({ column, index, width }: { column: AxisColumn; index: number; width: number }) {
  const style = {
    position: "absolute",
    left: `${1498800 + index * width}px`,
    top: 0,
    height: "100%",
    width,
  } as CSSProperties;

  return (
    <div className="AxisView-cell" style={style}>
      <div className="AxisView-column">
        <div className="AxisView-column_header">
          <div className={`AxisView-column_header-title${column.current ? " _current" : ""}`}>
            <Link className="AxisView-column_header-title-link" href={column.href}>
              {column.title}
            </Link>
            <GoalOptionsButtons />
          </div>
          <div className={`AxisView-column_header-subtitle${column.current ? " _current" : ""}`}>{column.subtitle}</div>
        </div>
        <div className="AxisView-column-goals">
          <GoalsList id={`${column.title}-${column.subtitle}`} goals={column.goals} hoverAdd={column.hoverAdd} />
        </div>
      </div>
    </div>
  );
}

function CollapsedPanel({ label }: { label: string }) {
  return (
    <div className="CollapsedPanel _vertical">
      {label}
      <button className="IconButton CollapsedPanel-expand_button _vertical _variant_default" role="button" type="button">
        <svg className="Icon" viewBox="0 0 24 24" width="24" height="24" fill="none" style={{ transform: "rotate(180deg)" }}>
          <path d="M4.54419 17.2284V6.77155" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M19.4559 12C13.0639 12 17.25 12 7.54419 12M7.54419 12L12.7814 17.2941M7.54419 12L12.7814 6.70587"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </button>
    </div>
  );
}
