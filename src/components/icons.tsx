import type { SVGProps } from "react";

export function PixaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 16.5 3.5 10a2.828 2.828 0 1 1 4-4L10 8.5" />
      <path d="m14 7.5 6.5 6.5a2.828 2.828 0 1 1-4 4L14 15.5" />
      <path d="M12 12h.01" />
      <path d="m14 10 3-3" />
      <path d="m3 21 3-3" />
    </svg>
  );
}
