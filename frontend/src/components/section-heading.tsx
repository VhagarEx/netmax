import type { ReactNode } from "react";
export function SectionHeading({
  children,
  actions,
}: {
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="type-section">{children}</h2>
      {actions}
    </div>
  );
}
