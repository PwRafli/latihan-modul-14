"use client";

import styled from "styled-components";

const StyledTitle = styled.h4`
  margin: 0 0 0.875rem;
  font-size: ${({ $size }) => ($size === "sm" ? "0.75rem" : "0.8125rem")};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.text || theme.footer?.text || "#0f172a"};
`;

/**
 * @param {{
 *   size?: "sm" | "md";
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterTitle({
  size = "md",
  children = undefined,
  ...rest
}) {
  return (
    <StyledTitle $size={size} {...rest}>
      {children}
    </StyledTitle>
  );
}
