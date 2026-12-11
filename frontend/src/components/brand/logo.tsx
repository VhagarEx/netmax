import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Netmax"
      viewBox="0 0 160 34"
      className={cn("w-28 fill-current", className)}
    >
      <path d="M0 1h8l16 27v5h-8L0 6zM0 11l6.5 11v11H0zM17.5 1H24v22l-6.5-11z" />
      <path d="M28 1h20l-3.6 6H35v7h10v6H35v7h12v6H28zM51 1h19v6h-7v26h-7V7h-8.5z" />
      <path d="M73 33V1h7.5L88 17l7.5-16h7.5v32h-6.5V14L88 31 79.5 14v19z" />
      <path
        fillRule="evenodd"
        d="M105 33l9.5-32h8L132 33h-7.5l-1.4-6h-9.2l-1.5 6zM115 21h7l-3.5-14z"
      />
      <path d="M131 1h8.1L158 33h-8.1zM150 1h8l-8 13.5-4-6.8zM139.5 19.5l4 6.8-3.9 6.7h-8z" />
    </svg>
  );
}
