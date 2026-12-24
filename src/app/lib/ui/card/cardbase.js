"use client";

import styled from "styled-components";

const getVariantTokens = (theme, variant) =>
  theme.card?.variants?.[variant] ||
  theme.card?.variants?.default || {
    background: "#ffffff",
    border: "#e2e8f0",
    title: "#0f172a",
    text: "#64748b",
    badgeBg: "#f1f5f9",
    badgeText: "#334155",
    accent: "#2563eb",
  };

const CardWrapper = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: ${({ theme }) => theme.card?.padding || "1.5rem"};
  border-radius: ${({ theme }) => theme.card?.radius || "0.875rem"};
  background-color: ${({ theme, $variant }) =>
    getVariantTokens(theme, $variant).background};
  border: 1px solid
    ${({ theme, $variant }) => getVariantTokens(theme, $variant).border};
  border-style: ${({ $dashed }) => ($dashed ? "dashed" : "solid")};
  box-shadow: ${({ theme, $elevated }) =>
    $elevated ? theme.card?.shadow || "0 1px 2px rgba(15, 23, 42, 0.05)" : "none"};
  transition: transform 160ms ease, box-shadow 160ms ease,
    border-color 160ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) =>
      theme.card?.hoverShadow || "0 4px 12px rgba(15, 23, 42, 0.06)"};
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ theme, $variant }) => getVariantTokens(theme, $variant).title};
`;

const CardSubtitle = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme, $variant }) => getVariantTokens(theme, $variant).text};
`;

const CardBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  background-color: ${({ theme, $variant }) =>
    getVariantTokens(theme, $variant).badgeBg};
  color: ${({ theme, $variant }) =>
    getVariantTokens(theme, $variant).badgeText};
  border: 1px solid
    ${({ theme, $variant }) =>
      $variant === "outline"
        ? getVariantTokens(theme, $variant).border
        : "transparent"};
`;

const CardBody = styled.div`
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${({ theme, $variant }) => getVariantTokens(theme, $variant).text};
`;

const CardFooter = styled.div`
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid
    ${({ theme, $variant }) => getVariantTokens(theme, $variant).border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

/**
 * @param {{
 *   variant?: "default" | "utama" | "info" | "warning" | "success" | "outline";
 *   title?: string;
 *   subtitle?: string;
 *   badge?: string;
 *   footer?: import("react").ReactNode;
 *   elevated?: boolean;
 *   dashed?: boolean;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function CardBase({
  variant = "default",
  title = "",
  subtitle = "",
  badge = "",
  footer = undefined,
  elevated = true,
  dashed = false,
  children = undefined,
  ...rest
}) {
  return (
    <CardWrapper
      $variant={variant}
      $elevated={elevated}
      $dashed={dashed}
      {...rest}
    >
      {(title || subtitle || badge) && (
        <CardHeader>
          <CardTitleGroup>
            {title && <CardTitle $variant={variant}>{title}</CardTitle>}
            {subtitle && (
              <CardSubtitle $variant={variant}>{subtitle}</CardSubtitle>
            )}
          </CardTitleGroup>
          {badge && <CardBadge $variant={variant}>{badge}</CardBadge>}
        </CardHeader>
      )}
      {children && <CardBody $variant={variant}>{children}</CardBody>}
      {footer && <CardFooter $variant={variant}>{footer}</CardFooter>}
    </CardWrapper>
  );
}
