type IconProps = { size?: number; className?: string };

/** Plus (+) icon. Decorative: the button around it carries the accessible name. */
export default function PlusIcon({ size = 14, className }: IconProps) {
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
      <path d="M7 1v12M1 7h12" />
    </svg>
  );
}
