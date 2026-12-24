"use client";

import CardBase from "./cardbase";

/**
 * @param {{
 *   title?: string;
 *   subtitle?: string;
 *   badge?: string;
 *   footer?: import("react").ReactNode;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function CardWarning({
  title = "Warning Card",
  subtitle = "",
  badge = "Warning",
  footer = undefined,
  children = undefined,
  ...rest
}) {
  return (
    <CardBase
      variant="warning"
      title={title}
      subtitle={subtitle}
      badge={badge}
      footer={footer}
      {...rest}
    >
      {children}
    </CardBase>
  );
}
