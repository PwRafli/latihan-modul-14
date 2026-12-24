"use client";

import styled from "styled-components";

const StyledLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.45rem;
  margin-left: -0.45rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  line-height: 1.5;
  text-decoration: none;
  color: ${({ theme, $accent }) =>
    $accent
      ? theme.accent || theme.footer?.accent || "#2563eb"
      : theme.muted || theme.mutedText || theme.footer?.muted || "#64748b"};
  transition: color 150ms ease, background-color 150ms ease, transform 150ms ease;

  &:hover {
    color: ${({ theme }) =>
      theme.accent || theme.footer?.accent || "#2563eb"};
    background-color: ${({ theme }) =>
      theme.hoverBg || theme.footer?.hoverBg || "rgba(37, 99, 235, 0.08)"};
    transform: translateX(2px);
  }
`;

/**
 * @param {{
 *   href?: string;
 *   accent?: boolean;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterLink({
  href = "#",
  accent = false,
  children = undefined,
  ...rest
}) {
  return (
    <StyledLink href={href} $accent={accent} {...rest}>
      {children}
    </StyledLink>
  );
}
