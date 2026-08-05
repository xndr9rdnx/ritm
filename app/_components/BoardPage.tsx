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
  { emoji: "\u{1F3AF}", name: "To Do", goals: [{ title: "qwd" }] },
  { emoji: "\u{1F4AB}", name: "In Progress", hoverAdd: true },
  { emoji: "\u{1F440}", name: "Testing" },
  { emoji: "\u270C\uFE0F", name: "Done" },
  { emoji: "\u{1F5C4}\uFE0F", name: "Backlog", rounded: true },
];

export function KanbanBoardPage() {
  return (
    <AppShell
      route="/boards/"
      tail={
        <>
          <FloatingButtons backgroundButton />
          <Portals />
        </>
      }
    >
      <div className="EditableBoard">
        <AboutBoardPanel />
        <ColumnView columns={kanbanColumns} background="https://static.timestripe.com/backgrounds/space-mountain.jpg" />
      </div>
    </AppShell>
  );
}

export function InboxBoardPage() {
  return (
    <AppShell
      route="/inbox/"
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
              <h2 className="AssignedGoalsColumn-header-name">Inbox</h2>
              <div className="AssignedGoalsColumn-header-actions">
                <WithTooltip className="GoalsOptionsButtons-email">
                  <button className="IconButton _variant_default" role="button" type="button">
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

function AboutBoardPanel() {
  return (
    <div className="AboutBoardPanel _expanded">
      <div className="AboutBoardPanel-about">
        <div className="AboutBoardPanel-about-icons">
          <WithTooltip className="AboutBoardPanel-about-collapse_button_wrapper">
            <button className="IconButton AboutBoardPanel-about-collapse_button _variant_default" role="button" type="button">
              <HideSidebarIcon style={{ transform: "rotate(0deg)" }} />
            </button>
          </WithTooltip>
          <div className="AboutBoardPanel-about-icons-view_options">
            <WithTooltip>
              <button className="IconButton AboutBoardPanel-about-icons-view_options-button _variant_default" role="button" type="button">
                <ViewOptionsIcon />
              </button>
            </WithTooltip>
          </div>
        </div>
        <div className="AboutBoardPanel-about-card">
          <div>
            <textarea
              className="Textarea _no_lines AboutBoardPanel-about-name"
              rows={1}
              placeholder="Board name"
              style={{ height: 56 }}
              defaultValue="Kanban"
            />
            <BoardDescriptionEditor />
          </div>
          <div>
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
      </div>
    </div>
  );
}

function BoardDescriptionEditor() {
  return (
    <div className="Editor AboutBoardPanel-about-description_editor" translate="no">
      <div className="ql-container ql-bubble">
        <div
          className="ql-editor ql-blank"
          data-gramm="false"
          contentEditable
          aria-owns="quill-mention-list"
          data-placeholder="Description"
          spellCheck="false"
          data-mentions="[]"
          suppressContentEditableWarning
        >
          <p>
            <br />
          </p>
        </div>
        <div className="ql-clipboard" contentEditable tabIndex={-1} suppressContentEditableWarning />
        <div className="ql-tooltip ql-hidden">
          <span className="ql-tooltip-arrow" />
          <div className="ql-tooltip-editor">
            <input type="text" data-formula="e=mc^2" data-link="https://quilljs.com" data-video="Embed URL" />
            <a className="ql-close" />
          </div>
        </div>
        <div className="ql-tooltip ql-hidden">
          <div className="ql-tooltip-editor">
            <a className="ql-preview" target="_blank" href="about:blank" />
            <input type="text" data-formula="e=mc^2" data-link="https://timestripe.com" data-video="Embed URL" />
            <a className="ql-action" />
            <a className="ql-remove"> </a>
          </div>
          <div className="ql-toolbar">
            <span className="ql-formats">
              <button type="button" className="ql-bold" title="Ctrl+B" />
              <button type="button" className="ql-italic" title="Ctrl+I" />
              <button type="button" className="ql-strike" title="Ctrl+Shift+X" />
            </span>
            <span className="ql-formats">
              <button type="button" className="ql-list" value="ordered" title="Ctrl+Shift+O" />
              <button type="button" className="ql-list" value="bullet" title="Ctrl+Shift+U" />
              <button type="button" className="ql-task" title="Ctrl+Shift+G" />
            </span>
            <span className="ql-formats">
              <button type="button" className="ql-header" title="Ctrl+Shift+H" />
              <button type="button" className="ql-blockquote" title={'Ctrl+Shift+"'} />
              <button type="button" className="ql-code-block" title="Ctrl+`" />
            </span>
            <span className="ql-formats">
              <button type="button" className="ql-link" title="Ctrl+K" />
            </span>
          </div>
        </div>
      </div>
      <div className="Editor-toolbar-container" />
    </div>
  );
}

function ColumnView({ columns, background }: { columns: BoardColumn[]; background: string }) {
  return (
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
        <WithTooltip className="GoalsOptionsButtons-add_goal">
          <button className="IconButton _variant_default" role="button" style={{ width: 24, height: 24 }} type="button">
            <SmallPlusIcon />
          </button>
        </WithTooltip>
        <WithTooltip
          className="Menu-target BucketOptionsMenu-options"
          data-is-menu-reference="true"
          data-has-focus-inside="false"
          aria-expanded="false"
          aria-haspopup="menu"
        >
          <OptionsButton className="OptionsButton BucketOptionsMenu-options-button" />
        </WithTooltip>
      </div>
      <div className="BucketColumn-goals">
        <GoalsList id={`bucket-${column.name}`} goals={column.goals} hoverAdd={column.hoverAdd} />
      </div>
    </div>
  );
}

function HideSidebarIcon({ style }: { style?: CSSProperties }) {
  return (
    <svg className="Icon" viewBox="0 0 24 24" width="24" height="24" fill="none" style={style}>
      <path d="M4.54419 17.2284V6.77155" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M19.4559 12C13.0639 12 17.25 12 7.54419 12M7.54419 12L12.7814 17.2941M7.54419 12L12.7814 6.70587"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function ViewOptionsIcon() {
  return (
    <svg className="Icon" viewBox="0 0 24 24" width="24" height="24" fill="none">
      <path d="M5 5.70001H19M5 9.90001H19M5 14.1H19M5 18.3H12" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
