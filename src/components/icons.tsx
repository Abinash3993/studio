import type { SVGProps } from "react";

export function PixaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="256"
      height="256"
      {...props}
    >
      <defs>
        <linearGradient id="pixa-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a00" />
          <stop offset="100%" stopColor="#e52e71" />
        </linearGradient>
      </defs>
      <path
        fill="url(#pixa-gradient)"
        d="M20,40 C20,28.95 28.95,20 40,20 L216,20 C227.05,20 236,28.95 236,40 L236,216 C236,227.05 227.05,236 216,236 L40,236 C28.95,236 20,227.05 20,216 Z"
      />
      <g fill="#000">
        <path d="M128,68.61 L146.61,110 L188,128.61 L146.61,147.23 L128,188.61 L109.39,147.23 L68,128.61 L109.39,110 Z" />
        <path d="M194,56 L202,78 L224,86 L202,94 L194,116 L186,94 L164,86 L186,78 Z" />
        <path d="M52,140 L60,162 L82,170 L60,178 L52,200 L44,178 L22,170 L44,162 Z" />
      </g>
    </svg>
  );
}
