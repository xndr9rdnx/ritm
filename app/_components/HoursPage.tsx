import { AppShell, FloatingButtons, Portals } from "./AppShell";

const hours = Array.from({ length: 24 }, (_, hour) => `${hour.toString().padStart(2, "0")}:00`);

export function HoursPage() {
  return (
    <AppShell
      tail={
        <>
          <FloatingButtons calendarButton />
          <Portals />
        </>
      }
    >
      <div className="Timeblocking">
        <div className="Timeblocking-header">
          <div className="Timeblocking-header-title">Wednesday</div>
          <div className="Timeblocking-header-subtitle _current">August 5</div>
        </div>
        <div className="TimeblockingGoals">
          <div className="TimeblockingGoals-time_grid">
            {hours.map((hour) => (
              <div className="TimeblockingGoals-time_grid-cell" key={hour}>
                <div className="TimeblockingGoals-time_grid-cell-hover_placeholder" />
                <div className="TimeblockingGoals-time_grid-cell-label">{hour}</div>
              </div>
            ))}
            <div className="TimeblockingGoals-time_grid-tail" />
            <div className="TimeblockingGoals-now" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
