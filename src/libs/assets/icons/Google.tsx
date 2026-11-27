import type { IconProps } from "./iconProps";
import { getIconProps } from "./iconProps";

function GoogleIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...getIconProps(size)} {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        stroke="none"
        d="M21.35 12.27c0-.72-.06-1.25-.2-1.81H12v3.43h5.37a4.58 4.58 0 0 1-1.99 3.01v2.5h3.22c1.89-1.74 2.75-4.3 2.75-7.13Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M12 21.75c2.7 0 4.97-.88 6.62-2.35l-3.22-2.5c-.9.6-2.05.96-3.4.96-2.6 0-4.8-1.76-5.59-4.13H3.08v2.58A10 10 0 0 0 12 21.75Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M6.41 13.73a5.84 5.84 0 0 1 0-3.46V7.69H3.08a9.93 9.93 0 0 0 0 8.62l3.33-2.58Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M12 6.14c1.47 0 2.78.5 3.81 1.5l2.86-2.86C16.96 3.21 14.7 2.25 12 2.25a10 10 0 0 0-8.92 5.44l3.33 2.58C7.2 7.9 9.4 6.14 12 6.14Z"
      />
    </svg>
  );
}

export { GoogleIcon };
