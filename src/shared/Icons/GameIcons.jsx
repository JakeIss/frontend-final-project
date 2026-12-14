function Icon({ size = 22, children, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return <Icon {...props}><path d="M4 12h15M13 6l6 6-6 6" /></Icon>;
}

export function ChevronLeftIcon(props) {
  return <Icon {...props}><path d="m15 6-6 6 6 6" /></Icon>;
}

export function ChevronRightIcon(props) {
  return <Icon {...props}><path d="m9 6 6 6-6 6" /></Icon>;
}

export function StarIcon(props) {
  return <Icon {...props}><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z" /></Icon>;
}

export function GamepadIcon(props) {
  return (
    <Icon {...props}>
      <path d="M7 7h10a4 4 0 0 1 4 3l1 5a3 3 0 0 1-5 3l-3-3h-4l-3 3a3 3 0 0 1-5-3l1-5a4 4 0 0 1 4-3Z" />
      <path d="M7 10v4m-2-2h4M16 11h.01M19 13h.01" />
    </Icon>
  );
}

export function CalendarIcon(props) {
  return (
    <Icon {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </Icon>
  );
}

export function CodeIcon(props) {
  return <Icon {...props}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></Icon>;
}

export function CheckIcon(props) {
  return <Icon {...props}><path d="m5 12 5 5L20 7" /></Icon>;
}

export function TrashIcon(props) {
  return (
    <Icon {...props}>
      <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
    </Icon>
  );
}

export function PlayIcon(props) {
  return <Icon {...props}><path d="M7 4.5v15l12-7.5-12-7.5Z" /></Icon>;
}