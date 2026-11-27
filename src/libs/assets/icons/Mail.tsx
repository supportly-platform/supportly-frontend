import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function MailIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export { MailIcon };
