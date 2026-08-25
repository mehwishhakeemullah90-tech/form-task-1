// Lightweight inline icon set (no external icon package needed).
// All icons inherit color via currentColor and size via className.

const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function UserIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.4-3.6 4.4-5.5 7.5-5.5s6.1 1.9 7.5 5.5" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function IdIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.2" />
      <circle cx="8" cy="12" r="2.1" />
      <path d="M5.6 16.4c.5-1.4 1.6-2.1 2.4-2.1s1.9.7 2.4 2.1M13.5 9.5h5M13.5 12.5h5M13.5 15.5h3.2" />
    </svg>
  );
}

export function ShieldCheckIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.2 5 5.8v5.4c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V5.8z" />
      <path d="m9 12.3 2 2 4-4.2" />
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

export function ArrowLeftIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M19.5 12h-15M11 5.5 4.5 12l6.5 6.5" />
    </svg>
  );
}

export function AlertIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 21.5 20h-19z" />
      <path d="M12 9.5v4.2" strokeWidth="2" />
      <circle cx="12" cy="16.7" r="0.15" strokeWidth="2.6" />
    </svg>
  );
}

export function PrinterIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 9V4.5h11V9" />
      <rect x="3.2" y="9" width="17.6" height="8" rx="1.8" />
      <path d="M6.5 14.5h11V19.5h-11z" />
    </svg>
  );
}

export function SparkleIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 13.4 9l5.1 1.5-5.1 1.5L12 17.5 10.6 12l-5.1-1.5 5.1-1.5z" />
    </svg>
  );
}
