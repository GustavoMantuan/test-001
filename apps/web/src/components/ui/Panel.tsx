import type { ComponentProps } from "react";

type PanelProps = ComponentProps<"section">;

export function Panel({ className, ...props }: PanelProps) {
  return <section className={["panel", className].filter(Boolean).join(" ")} {...props} />;
}
