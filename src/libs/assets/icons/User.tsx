import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function UserIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

export { UserIcon };
