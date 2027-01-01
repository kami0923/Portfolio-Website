const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const SearchIcon = () => (
  <svg {...base}><circle cx="9" cy="9" r="5.5" /><path d="m13.2 13.2 3.8 3.8" /></svg>
);
export const OutIcon = () => (
  <svg {...base} width={16} height={16}><path d="M6 14 14 6M7.5 6H14v6.5" /></svg>
);
export const MenuIcon = ({ open }: { open: boolean }) => (
  <svg {...base}>{open ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3 7h14M3 13h14" />}</svg>
);
