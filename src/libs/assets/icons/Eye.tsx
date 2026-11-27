import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function EyeIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export { EyeIcon };
