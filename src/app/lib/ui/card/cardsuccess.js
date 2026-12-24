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
export default function CardSuccess({
  title = "Success Card",
  subtitle = "",
  badge = "Success",
  footer = undefined,
  children = undefined,
  ...rest
}) {
  return (
    <CardBase
      variant="success"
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
