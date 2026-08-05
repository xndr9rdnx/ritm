import type { CSSProperties } from "react";
import { AppShell, FloatingButtons, Portals } from "./AppShell";
import { GoalsList, OptionsButton } from "./Goals";
import { PlusIcon, SmallPlusIcon } from "./icons";

type BoardColumn = {
  emoji: string;
  name: string;
  goals?: { title: string }[];
  hoverAdd?: boolean;
  rounded?: boolean;
};

const kanbanColumns: BoardColumn[] = [
  { emoji: "🎯", name: "To Do", goals: [{ title: "qwd" }] },
  { emoji: "💫", name: "In Progress", hoverAdd: true },
  { emoji: "👀", name: "Testing" },
  { emoji: "✌️", name: "Done" },
  { emoji: "🗄️", name: "Backlog", rounded: true },
];

const inboxColumns: BoardColumn[] = [
  { emoji: "📝", name: "Notes", hoverAdd: true },
  { emoji: "📍", name: "Documents" },
  { emoji: "📃", name: "Drafts" },
  { emoji: "💡", name: "Ideas" },
  { emoji: "📕", name: "Read Later", rounded: true },
];

export function KanbanBoardPage() {
  return <BoardPage title="Kanban" columns={kanbanColumns} background="https://static.timestripe.com/backgrounds/space-mountain.jpg" />;
}

export function InboxBoardPage() {
  return <BoardPage title="Inbox" columns={inboxColumns} background="https://static.timestripe.com/backgrounds/abstract-04.jpg" />;
}

function BoardPage({ title, columns, background }: { title: string; columns: BoardColumn[]; background: string }) {
  return (
    <AppShell
      tail={
        <>
          <FloatingButtons backgroundButton />
          <Portals />
        </>
      }
    >
      <div className="Board">
        <div className="AboutBoardPanel">
          <div className="AboutBoardPanel-about">
            <div className="AboutBoardPanel-about-title">{title}</div>
            <div className="AboutBoardPanel-about-primary_actions">
              <button
                className="Button _variant_black _size_default _shape_box Menu-target AboutBoardPanel-about-button_primary"
                data-is-menu-reference="true"
                data-has-focus-inside="false"
                aria-expanded="false"
                aria-haspopup="menu"
                type="button"
              >
                <div className="Button-spinner_wrap">
                  <div className="Spinner" />
                </div>
                <span className="Button-content">Share</span>
              </button>
            </div>
          </div>
        </div>
        <div className="DragScroll ColumnView">
          <div className="ColumnView-columns">
            {columns.map((column) => (
              <BucketColumn column={column} key={column.name} />
            ))}
            <div className="ColumnView-plus_column">
              <button className="Button _variant_transparent _size_default _shape_box ColumnView-plus_column-button" type="button">
                <div className="Button-spinner_wrap">
                  <div className="Spinner" />
                </div>
                <span className="Button-content">
                  <PlusIcon />
                </span>
              </button>
            </div>
            <div className="BackgroundColumn" style={{ backgroundImage: `url("${background}")` }} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function BucketColumn({ column }: { column: BoardColumn }) {
  return (
    <div className={`ColumnView-column BucketColumn _hiddenEmoji${column.rounded ? " _rounded" : ""}`}>
      <div className="BucketColumn-header">
        <div
          className="Menu-target BucketColumn-header-emoji"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
        >
          {column.emoji}
        </div>
        <textarea
          className="Textarea _no_lines BucketColumn-header-name"
          rows={1}
          placeholder="List name"
          style={{ height: 49 } as CSSProperties}
          defaultValue={column.name}
        />
        <div className="WithTooltip GoalsOptionsButtons-add_goal">
          <button className="IconButton _variant_default" role="button" style={{ width: 24, height: 24 }} type="button">
            <SmallPlusIcon />
          </button>
        </div>
        <div
          className="WithTooltip Menu-target BucketOptionsMenu-options"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
        >
          <OptionsButton className="OptionsButton BucketOptionsMenu-options-button" />
        </div>
      </div>
      <div className="BucketColumn-goals">
        <GoalsList id={`bucket-${column.name}`} goals={column.goals} hoverAdd={column.hoverAdd} />
      </div>
    </div>
  );
}
