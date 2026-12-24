"use client";

import CardBase from "./cardbase";

/**
 * @param {{
 *   title?: string;
 *   subtitle?: string;
 *   badge?: string;
 *   footer?: import("react").ReactNode;
 *   dashed?: boolean;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function CardOutline({
  title = "Outline Card",
  subtitle = "",
  badge = "Outline",
  footer = undefined,
  dashed = false,
  children = undefined,
  ...rest
}) {
  return (
    <CardBase
      variant="outline"
      title={title}
      subtitle={subtitle}
      badge={badge}
      footer={footer}
      elevated={false}
      dashed={dashed}
      {...rest}
    >
      {children}
    </CardBase>
  );
}
