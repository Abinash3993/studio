import type { SVGProps } from "react";

export function PixaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="12"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M128 64a64 64 0 0 0-64 64h128a64 64 0 0 0-64-64Z" />
      <path d="M128 192a64 64 0 0 1 64-64H64a64 64 0 0 1 64 64Z" />
      <path d="M128 192v32" />
      <path d="M128 32v32" />
      <path d="M64 128H32" />
      <path d="M224 128h-32" />
      <path d="M104 104V88h16" />
      <path d="M104 104h-8v-8" />
      <path d="M96 96h-8v16" />
      <path d="M88 112h24" />
      <path d="M112 112v8" />
      <path d="M120 120h8" />
      <path d="M128 120v-8h-8" />
      <path d="M136 112v-8h16" />
      <path d="M152 104v-8h8" />
      <path d="M160 96h8" />
      <path d="M168 104v16" />
      <path d="M168 120h-8" />
      <path d="M160 120v8h-4" />
      <path d="M152 128v8" />
      <path d="M148 136h-8" />
      <path d="M140 136v-8h-4" />
      <path d="M132 128v16" />
      <path d="M136 144h20" />
      <path d="M156 144v8" />
      <path d="M164 152h-8" />
      <path d="M112 152v-8" />
      <path d="M116 144h-8" />
      <path d="M108 136v-4" />
      <path d="M104 128h-8" />
      <path d="M96 128v16" />
      <path d="M96 144h-4" />
      <path d="M92 144v8" />
      <path d="M88 152h12" />
      <path d="M100 152v8" />
    </svg>
  );
}
