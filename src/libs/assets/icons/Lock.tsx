import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function LockIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export { LockIcon };
