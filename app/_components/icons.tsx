import type { CSSProperties } from "react";

type IconProps = {
  className?: string;
  size?: number | string;
  style?: CSSProperties;
};

export function PlusIcon({ className = "Icon", size = 24, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill="none" style={style}>
      <path d="M4 12H19.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11.75 4.25L11.75 19.75" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function MoreIcon({ className = "Icon", size = 24, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" width={size} height={size} fill="none" style={style}>
      <g>
        <circle cx="16" cy="16" r="2" fill="currentColor" />
        <circle cx="24" cy="16" r="2" fill="currentColor" />
        <circle cx="8" cy="16" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

export function SmallPlusIcon({ className = "Icon", size = 20, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width={size} height={size} fill="none" style={style}>
      <rect x="1" y="1" width="14" height="14" rx="7.5" stroke="currentColor" />
      <path d="M8 4L8 12" stroke="currentColor" />
      <path d="M12 8H4" stroke="currentColor" />
    </svg>
  );
}

export function FilterIcon({ className = "Icon", size = 12, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 12 12" width={size} height={size} fill="none" style={style}>
      <path
        d="M10.6359 0H1.36412C0.480403 0 0.0310521 1.06232 0.646536 1.69647L4.28408 5.44432C4.46519 5.63092 4.56649 5.88074 4.56649 6.14079V10.5113C4.56649 11.4125 5.66493 11.8538 6.28847 11.2032L7.15549 10.2985C7.33391 10.1123 7.43351 9.86442 7.43351 9.60657V6.14079C7.43351 5.88074 7.53481 5.63092 7.71592 5.44432L11.3535 1.69647C11.9689 1.06232 11.5196 0 10.6359 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CalendarIcon({ className = "Icon", size = 24, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill="none" style={style}>
      <rect x="3.75" y="4.75" width="16.5" height="15.5" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="7" cy="12" rx="1" ry="1" transform="rotate(-180 7 12)" fill="currentColor" />
      <path d="M4 9L20 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 3L8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 3L16 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProfileIcon({ className = "Icon", size = 34, style }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" width={size} height={size} fill="none" style={style}>
      <g>
        <path
          d="M19.4016 10.0016C19.4016 4.81009 15.193 0.601562 10.0016 0.601562C4.81009 0.601562 0.601562 4.81009 0.601562 10.0016C0.601562 15.193 4.81009 19.4016 10.0016 19.4016C15.193 19.4016 19.4016 15.193 19.4016 10.0016Z"
          style={{ fill: "var(--inversed_background)" }}
        />
        <path
          d="M13.3977 7.50156C13.3977 5.62379 11.8754 4.10156 9.99766 4.10156C8.11989 4.10156 6.59766 5.62379 6.59766 7.50156C6.59766 9.37933 8.11989 10.9016 9.99766 10.9016C11.8754 10.9016 13.3977 9.37933 13.3977 7.50156Z"
          style={{ fill: "var(--main_background)" }}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.3595 14.5055C14.0754 16.0308 12.1519 17 10.002 17C7.84994 17 5.9247 16.0288 4.64062 14.5009C4.74635 14.3259 4.86343 14.1626 4.99534 14.0097C5.20542 13.7661 5.43909 13.5492 5.69283 13.3638C6.21177 12.9847 6.78743 12.8129 7.47358 12.731C8.13382 12.6523 8.94767 12.6523 9.9614 12.6523H9.99867H10.0359C11.0496 12.6523 11.8635 12.6523 12.5237 12.731C13.2099 12.8129 13.7855 12.9847 14.3045 13.3638C14.5582 13.5492 14.7919 13.7661 15.002 14.0097C15.1351 14.164 15.2531 14.3287 15.3595 14.5055Z"
          style={{ fill: "var(--main_background)" }}
        />
      </g>
    </svg>
  );
}
