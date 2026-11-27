import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function ArrowRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export { ArrowRightIcon };
