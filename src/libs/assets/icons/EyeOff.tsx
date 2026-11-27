import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function EyeOffIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props}>
      <path d="m3 3 18 18" />
      <path d="M10.6 6.2A10 10 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.1 3.7M6.3 6.4C3.8 8 2.5 12 2.5 12s3.5 6 9.5 6a9 9 0 0 0 2.2-.3" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  );
}

export { EyeOffIcon };
