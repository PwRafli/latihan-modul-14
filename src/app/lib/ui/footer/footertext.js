"use client";

import styled from "styled-components";

const StyledText = styled.p`
  margin: 0;
  font-size: ${({ $size }) => ($size === "sm" ? "0.8125rem" : "0.875rem")};
  line-height: 1.65;
  max-width: ${({ $maxWidth }) => $maxWidth || "34ch"};
  color: ${({ theme, $muted }) =>
    $muted
      ? theme.muted || theme.mutedText || theme.footer?.muted || "#64748b"
      : theme.text || theme.footer?.text || "#0f172a"};
`;

/**
 * @param {{
 *   muted?: boolean;
 *   size?: "sm" | "md";
 *   maxWidth?: string;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterText({
  muted = true,
  size = "md",
  maxWidth = "",
  children = undefined,
  ...rest
}) {
  return (
    <StyledText $muted={muted} $size={size} $maxWidth={maxWidth} {...rest}>
      {children}
    </StyledText>
  );
}
