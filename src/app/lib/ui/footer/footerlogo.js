"use client";

import styled from "styled-components";

const LogoWrapper = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-size: ${({ $size }) => ($size === "lg" ? "1.25rem" : "1.0625rem")};
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text || theme.footer?.text || "#0f172a"};
  text-decoration: none;
  transition: opacity 150ms ease;

  &:hover {
    opacity: 0.9;
  }
`;

const LogoBadge = styled.span`
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  background-color: ${({ theme }) =>
    theme.accent || theme.footer?.accent || "#2563eb"};
  color: ${({ theme }) =>
    theme.name === "dark" || theme.name === "primary" ? "#0f172a" : "#ffffff"};
`;

export default function FooterLogo({
  brand = "DS Studio",
  mark = "DS",
  href = "#top",
  size = "md",
  ...rest
}) {
  return (
    <LogoWrapper href={href} $size={size} {...rest}>
      <LogoBadge aria-hidden="true">{mark}</LogoBadge>
      <span>{brand}</span>
    </LogoWrapper>
  );
}
