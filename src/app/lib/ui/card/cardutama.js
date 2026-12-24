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
export default function CardUtama({
  title = "Primary Card",
  subtitle = "",
  badge = "Featured",
  footer = undefined,
  children = undefined,
  ...rest
}) {
  return (
    <CardBase
      variant="utama"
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
