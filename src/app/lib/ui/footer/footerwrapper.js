"use client";

import styled from "styled-components";

const StyledFooterWrapper = styled.footer`
  width: 100%;
  background: ${({ theme }) =>
    theme.background || theme.footer?.background || "#ffffff"};
  color: ${({ theme }) => theme.text || theme.footer?.text || "#0f172a"};
  border-top: 1px solid
    ${({ theme }) => theme.border || theme.footer?.border || "#e2e8f0"};
  border-radius: ${({ $rounded }) => ($rounded ? "1rem" : "0")};
  border: ${({ theme, $rounded }) =>
    $rounded
      ? `1px solid ${theme.border || theme.footer?.border || "#e2e8f0"}`
      : undefined};
  box-shadow: ${({ $variant }) =>
    $variant === "elevated" ? "0 12px 28px rgba(15, 23, 42, 0.08)" : "none"};
  transition: background 200ms ease, color 200ms ease, border-color 200ms ease;
`;

const WrapperInner = styled.div`
  max-width: 1120px;
  margin-inline: auto;
  padding: ${({ theme, $compact }) =>
    $compact
      ? "2.25rem 1.75rem 1.75rem"
      : theme.padding || theme.footer?.padding || "3rem 1.75rem 2rem"};
`;

/**
 * Themed Footer organism container that consumes `props.theme`
 * (`background`, `text`, `border`, `padding`) and wraps reusable Footer sub-atoms.
 *
 * @param {{
 *   rounded?: boolean;
 *   compact?: boolean;
 *   variant?: "default" | "elevated";
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterWrapper({
  rounded = false,
  compact = false,
  variant = "default",
  children = undefined,
  ...rest
}) {
  return (
    <StyledFooterWrapper
      $rounded={rounded}
      $variant={variant}
      {...rest}
    >
      <WrapperInner $compact={compact}>{children}</WrapperInner>
    </StyledFooterWrapper>
  );
}
