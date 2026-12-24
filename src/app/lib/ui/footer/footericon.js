"use client";

import styled from "styled-components";

const IconLink = styled.a`
  width: ${({ $size }) => ($size === "lg" ? "2.5rem" : "2.125rem")};
  height: ${({ $size }) => ($size === "lg" ? "2.5rem" : "2.125rem")};
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 600;
  border: 1px solid
    ${({ theme }) => theme.border || theme.footer?.border || "#e2e8f0"};
  background-color: ${({ theme }) =>
    theme.iconBg || theme.hoverBg || theme.footer?.iconBg || "#f1f5f9"};
  color: ${({ theme }) =>
    theme.iconColor || theme.text || theme.footer?.iconColor || "#334155"};
  transition: background-color 150ms ease, color 150ms ease,
    border-color 150ms ease, transform 150ms ease;

  &:hover {
    background-color: ${({ theme }) =>
      theme.hoverBg || theme.iconHoverBg || theme.footer?.hoverBg || "#2563eb"};
    color: ${({ theme }) =>
      theme.accent || theme.iconHoverColor || theme.footer?.accent || "#2563eb"};
    border-color: ${({ theme }) =>
      theme.accent || theme.footer?.accent || "#2563eb"};
    transform: translateY(-2px);
  }
`;

/**
 * @param {{
 *   href?: string;
 *   label?: string;
 *   size?: "md" | "lg";
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterIcon({
  href = "#",
  label = "Social link",
  size = "md",
  children = undefined,
  ...rest
}) {
  return (
    <IconLink
      href={href}
      aria-label={label}
      title={label}
      $size={size}
      {...rest}
    >
      {children}
    </IconLink>
  );
}
