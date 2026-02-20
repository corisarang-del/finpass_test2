import React from "react";

type IconName =
  | "leaf"
  | "spark"
  | "palette"
  | "heart"
  | "bell"
  | "home"
  | "plane"
  | "seed"
  | "sprout"
  | "tree"
  | "fruit"
  | "plus"
  | "arrow-right"
  | "chart"
  | "check";

interface IconProps {
  name: IconName;
  className?: string;
}

export default function Icon({ name, className = "w-5 h-5" }: IconProps) {
  const c = "currentColor";

  const icons: Record<IconName, React.ReactNode> = {
    leaf: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M5 14c0-6 6-9 14-9-1 9-4 14-10 14-3 0-4-2-4-5z"
          stroke={c}
          strokeWidth="1.8"
        />
        <path
          d="M8 16c2-2 4-4 8-7"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    spark: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M13 2L5 13h6l-1 9 9-12h-6l0-8z"
          stroke={c}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    palette: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 3a9 9 0 100 18h1a3 3 0 003-3 2 2 0 012-2h.5A3.5 3.5 0 0022 12 9 9 0 0012 3z"
          stroke={c}
          strokeWidth="1.8"
        />
        <circle cx="7.5" cy="10" r="1" fill={c} />
        <circle cx="10.5" cy="7.5" r="1" fill={c} />
        <circle cx="14.5" cy="7.5" r="1" fill={c} />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 20s-7-4.5-9-8.5A5.5 5.5 0 0112 6a5.5 5.5 0 019 5.5C19 15.5 12 20 12 20z"
          stroke={c}
          strokeWidth="1.8"
        />
      </svg>
    ),
    bell: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M6 10a6 6 0 1112 0v4l2 3H4l2-3v-4z"
          stroke={c}
          strokeWidth="1.8"
        />
        <path
          d="M10 19a2 2 0 004 0"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    home: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M3 10.5L12 4l9 6.5V20H3v-9.5z"
          stroke={c}
          strokeWidth="1.8"
        />
        <path d="M9 20v-6h6v6" stroke={c} strokeWidth="1.8" />
      </svg>
    ),
    plane: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M3 12l18-8-4 16-5-5-6 2 2-6-5-5z"
          stroke={c}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    seed: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 4c4 2 6 6 6 10a6 6 0 01-12 0c0-4 2-8 6-10z"
          stroke={c}
          strokeWidth="1.8"
        />
      </svg>
    ),
    sprout: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 20v-8"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 12c4 0 6-2 6-6-4 0-6 2-6 6z"
          stroke={c}
          strokeWidth="1.8"
        />
      </svg>
    ),
    tree: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 20v-5"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M6 15h12l-3-4h2l-5-7-5 7h2l-3 4z"
          stroke={c}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    fruit: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <circle cx="12" cy="14" r="7" stroke={c} strokeWidth="1.8" />
        <path
          d="M12 7V5c0-1 1-2 2-2"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="10" cy="13" r="1.5" fill={c} />
        <circle cx="14" cy="15" r="1" fill={c} />
      </svg>
    ),
    plus: (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 5v14M5 12h14"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    "arrow-right": (
      <svg viewBox="0 0 16 16" className={className} fill="none">
        <path
          d="M3 8H13M9 4L13 8L9 12"
          stroke={c}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    chart: (
      <svg viewBox="0 0 18 18" className={className} fill="none">
        <path
          d="M3 14L7 10L10 13L15 7"
          stroke={c}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="3" cy="14" r="1.5" fill={c} />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 14 14" className={className} fill="none">
        <path
          d="M2.5 7L5.5 10L11.5 4"
          stroke={c}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return icons[name] || icons.plus;
}

export type { IconName };
