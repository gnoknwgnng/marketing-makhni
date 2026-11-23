type IconProps = { size?: number; className?: string };

/** Close (x) icon. Decorative: the button around it carries the accessible name. */
export default function XmarkIcon({ size = 14, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" />
    </svg>
  );
}
