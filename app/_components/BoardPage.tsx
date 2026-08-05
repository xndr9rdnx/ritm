import type { CSSProperties } from "react";
import { AppShell, FloatingButtons, Portals } from "./AppShell";
import { GoalsList, OptionsButton } from "./Goals";
import { EmailIcon, PlusIcon, SmallPlusIcon } from "./icons";
import { WithTooltip } from "./WithTooltip";

type BoardColumn = {
  emoji: string;
  name: string;
  goals?: { title: string }[];
  hoverAdd?: boolean;
  rounded?: boolean;
};

const kanbanColumns: BoardColumn[] = [
  { emoji: "\u{1F3AF}", name: "Нужно сделать", goals: [{ title: "тестовая задача" }] },
  { emoji: "\u{1F4AB}", name: "В процессе", hoverAdd: true },
  { emoji: "\u{1F440}", name: "Тестирование" },
  { emoji: "\u270C\uFE0F", name: "Готово" },
  { emoji: "\u{1F5C4}\uFE0F", name: "Отложено", rounded: true },
];

export function KanbanBoardPage() {
  return <BoardPage title="Kanban" columns={kanbanColumns} background="https://static.timestripe.com/backgrounds/space-mountain.jpg" />;
}

export function InboxBoardPage() {
  return (
    <AppShell
      tail={
        <>
          <FloatingButtons />
          <Portals />
        </>
      }
    >
      <div className="InboxPage">
        <div className="BackgroundColumn" style={{ backgroundImage: 'url("https://static.timestripe.com/backgrounds/flower-04.jpg")' }} />
        <div className="InboxPage-content">
          <div className="ColumnView-column AssignedGoalsColumn _unassigned _rounded">
            <div className="AssignedGoalsColumn-header">
              <h2 className="AssignedGoalsColumn-header-name">Входящие</h2>
              <div className="AssignedGoalsColumn-header-actions">
                <WithTooltip className="GoalsOptionsButtons-email">
                  <button className="IconButton _variant_default" role="button" type="button" aria-label="Почта">
                    <EmailIcon />
                  </button>
                </WithTooltip>
                <WithTooltip className="GoalsOptionsButtons-add_goal">
                  <button className="IconButton _variant_default" role="button" style={{ width: 24, height: 24 }} type="button">
                    <SmallPlusIcon />
                  </button>
                </WithTooltip>
                <WithTooltip
                  className="Menu-target AssignedGoalsColumn-options"
                  data-is-menu-reference="true"
                  data-has-focus-inside="false"
                  aria-expanded="false"
                  aria-haspopup="menu"
                >
                  <OptionsButton className="OptionsButton AssignedGoalsColumn-options-button" />
                </WithTooltip>
              </div>
            </div>
            <div className="AssignedGoalsColumn-goals">
              <GoalsList id="inbox" />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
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
