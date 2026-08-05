import type { AxisColumn } from "../_components/HorizonAxisPage";

export const dayColumns: AxisColumn[] = [
  { title: "Sunday", subtitle: "August 2", href: "/horizons/days/2026-08-02" },
  { title: "Monday", subtitle: "August 3", href: "/horizons/days/2026-08-03" },
  { title: "Tuesday", subtitle: "August 4", href: "/horizons/days/2026-08-04" },
  { title: "Wednesday", subtitle: "August 5", href: "/horizons/days/2026-08-05", current: true, hoverAdd: true },
  { title: "Thursday", subtitle: "August 6", href: "/horizons/days/2026-08-06" },
  { title: "Friday", subtitle: "August 7", href: "/horizons/days/2026-08-07" },
  { title: "Saturday", subtitle: "August 8", href: "/horizons/days/2026-08-08" },
];

export const weekColumns: AxisColumn[] = [
  { title: "Week 31", subtitle: "Jul 27 - Aug 2", href: "/horizons/weeks/2026-07-27" },
  { title: "Week 32", subtitle: "Aug 3 - Aug 9", href: "/horizons/weeks/2026-08-03", current: true, hoverAdd: true },
  { title: "Week 33", subtitle: "Aug 10 - Aug 16", href: "/horizons/weeks/2026-08-10" },
  { title: "Week 34", subtitle: "Aug 17 - Aug 23", href: "/horizons/weeks/2026-08-17" },
  { title: "Week 35", subtitle: "Aug 24 - Aug 30", href: "/horizons/weeks/2026-08-24" },
];

export const monthColumns: AxisColumn[] = [
  { title: "June", subtitle: "2026", href: "/horizons/months/2026-06" },
  { title: "July", subtitle: "2026", href: "/horizons/months/2026-07" },
  { title: "August", subtitle: "2026", href: "/horizons/months/2026-08", current: true, hoverAdd: true },
  { title: "September", subtitle: "2026", href: "/horizons/months/2026-09" },
  { title: "October", subtitle: "2026", href: "/horizons/months/2026-10" },
];

export const yearColumns: AxisColumn[] = [
  { title: "2024", subtitle: "Year", href: "/horizons/years/2024" },
  { title: "2025", subtitle: "Year", href: "/horizons/years/2025" },
  { title: "2026", subtitle: "Year", href: "/horizons/years/2026", current: true, hoverAdd: true },
  { title: "2027", subtitle: "Year", href: "/horizons/years/2027" },
  { title: "2028", subtitle: "Year", href: "/horizons/years/2028" },
];

export const horizonColumns: AxisColumn[] = [
  { title: "Day", subtitle: "Today", href: "/horizons/days", current: true },
  { title: "Week", subtitle: "This week", href: "/horizons/weeks" },
  { title: "Month", subtitle: "August", href: "/horizons/months" },
  { title: "Year", subtitle: "2026", href: "/horizons/years" },
];
