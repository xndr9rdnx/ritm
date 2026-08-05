import type { CSSProperties, ReactNode } from "react";
import { MoreIcon, SmallPlusIcon } from "./icons";

export type Goal = {
  title: string;
  color?: string;
  textColor?: string;
};

export function Checkbox({ disabled = false }: { disabled?: boolean }) {
  return (
    <button
      role="checkbox"
      className={`Checkbox _size_xl _default${disabled ? " _disabled" : ""}`}
      aria-checked="false"
      disabled={disabled}
      style={{ "--animation_duration": "200ms" } as CSSProperties}
      type="button"
    >
      <div className="Checkbox-box" />
    </button>
  );
}

export function OptionsButton({ className = "OptionsButton" }: { className?: string }) {
  return (
    <button className={className} type="button">
      <MoreIcon size={20} />
    </button>
  );
}

export function GoalOptionsButtons() {
  return (
    <div className="GoalsOptionsButtons">
      <div className="WithTooltip GoalsOptionsButtons-add_goal">
        <button className="IconButton _variant_default" role="button" style={{ width: 24, height: 24 }} type="button">
          <SmallPlusIcon />
        </button>
      </div>
      <div
        className="WithTooltip Menu-target GoalsOptionsButtons-option"
        data-is-menu-reference="true"
        data-has-focus-inside="false"
        aria-expanded="false"
        aria-haspopup="menu"
      >
        <OptionsButton />
      </div>
    </div>
  );
}

export function GoalRow({ goal }: { goal: Goal }) {
  const style = {
    "--GoalRow-color": goal.color ?? "242, 242, 242",
    "--GoalRow-color-text": goal.textColor ?? "73, 76, 84",
  } as CSSProperties;

  return (
    <div className="GoalRowWrapper sb-ignore-pointer-down" data-draggable-id={`goal:${goal.title}`} aria-disabled="false">
      <div tabIndex={0} role="button" aria-roledescription="draggable" aria-pressed="false" aria-grabbed="false" aria-disabled="false">
        <div>
          <div role="button" className="GoalRow sb-ignore-pointer-down" tabIndex={0} style={style}>
            <div className="GoalRow-content">
              <Checkbox />
              <div className="GoalRow-text_container">
                <div className="GoalRow-header">
                  <div className="GoalRow-title-wrapper">
                    <span className="GoalRow-title">{goal.title}</span>&nbsp;&nbsp;
                  </div>
                </div>
              </div>
              <div className="WithTooltip">
                <div>
                  <button
                    className="Menu-target GoalRow-menu_button"
                    data-is-menu-reference="true"
                    data-has-focus-inside="false"
                    aria-expanded="false"
                    aria-haspopup="menu"
                    type="button"
                  >
                    <MoreIcon className="Icon GoalRow-menu_button-icon" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AddGoalRow({ hover = false }: { hover?: boolean }) {
  return (
    <div className="InlineAddGoalRow-wrapper">
      <div className={`GoalRow _add${hover ? " _hover" : ""}`} role="button" tabIndex={0}>
        <div className="GoalRow-content">
          <Checkbox disabled />
          <div className="GoalRow-text_container">
            <span className="GoalRow-text">Добавить...</span>
          </div>
          <div
            className="WithTooltip Menu-target"
            data-is-menu-reference="true"
            data-has-focus-inside="false"
            aria-expanded="false"
            aria-haspopup="menu"
          >
            <button className="GoalRow-menu_button" type="button">
              <MoreIcon className="Icon GoalRow-menu_button-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GoalsList({ id, goals = [], hoverAdd = false }: { id: string; goals?: Goal[]; hoverAdd?: boolean }) {
  return (
    <div className="Goals" data-droppable-id={id} data-droppable-mode="sortable">
      <div className="InlineAddGoalRow-wrapper _top" />
      <div className="Goals-list">
        {goals.map((goal) => (
          <GoalRow goal={goal} key={goal.title} />
        ))}
      </div>
      <AddGoalRow hover={hoverAdd} />
      <div className="Goals-add_goal_hover_area" />
    </div>
  );
}

export function Panel({ children, label }: { children: ReactNode; label: string }) {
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
      {children}
    </div>
  );
}
