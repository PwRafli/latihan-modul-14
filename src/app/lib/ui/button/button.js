"use client";

import styled, { css } from "styled-components";

const sizeStyles = {
  sm: css`
    padding: 0.4375rem 0.875rem;
    font-size: 0.8125rem;
  `,
  md: css`
    padding: 0.625rem 1.125rem;
    font-size: 0.875rem;
  `,
  lg: css`
    padding: 0.75rem 1.5rem;
    font-size: 0.9375rem;
  `,
};

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  border-radius: ${({ theme }) => theme.radii?.md || "0.625rem"};
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease,
    border-color 150ms ease, box-shadow 150ms ease, transform 120ms ease;
  border: 1px solid
    ${({ theme, $variant }) =>
      theme.button?.[$variant]?.border ||
      theme.button?.primary?.border ||
      "#2563eb"};
  background-color: ${({ theme, $variant }) =>
    theme.button?.[$variant]?.background ||
    theme.button?.primary?.background ||
    "#2563eb"};
  color: ${({ theme, $variant }) =>
    theme.button?.[$variant]?.text ||
    theme.button?.primary?.text ||
    "#ffffff"};

  ${({ $size }) => sizeStyles[$size] || sizeStyles.md}

  &:hover:not(:disabled) {
    background-color: ${({ theme, $variant }) =>
      theme.button?.[$variant]?.hoverBackground ||
      theme.button?.primary?.hoverBackground ||
      "#1d4ed8"};
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors?.primary || "#2563eb"};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

/**
 * @param {{
 *   variant?: "primary" | "secondary" | "outline" | "ghost";
 *   size?: "sm" | "md" | "lg";
 *   fullWidth?: boolean;
 *   type?: "button" | "submit" | "reset";
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  children = undefined,
  ...rest
}) {
  return (
    <StyledButton
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      {...rest}
    >
      {children}
    </StyledButton>
  );
}
