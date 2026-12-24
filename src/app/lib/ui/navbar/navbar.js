"use client";

import styled from "styled-components";

const NavBarRoot = styled.header`
  position: ${({ $sticky }) => ($sticky ? "sticky" : "relative")};
  top: 0;
  z-index: 40;
  width: 100%;
  background-color: ${({ theme }) =>
    theme.navbar?.background || "rgba(255, 255, 255, 0.88)"};
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.navbar?.border || "#e2e8f0"};
`;

const NavInner = styled.div`
  max-width: ${({ theme }) => theme.container?.maxWidth?.lg || "1120px"};
  margin-inline: auto;
  padding-inline: ${({ theme }) => theme.container?.paddingX || "1.5rem"};
  height: ${({ theme }) => theme.navbar?.height || "4rem"};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
`;

const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.navbar?.text || "#0f172a"};
  text-decoration: none;
`;

const BrandMark = styled.span`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: ${({ theme }) => theme.radii?.sm || "0.375rem"};
  background-color: ${({ theme }) => theme.navbar?.accent || "#2563eb"};
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.25rem;

  @media (max-width: 640px) {
    display: none;
  }
`;

const NavLinkItem = styled.a`
  font-size: 0.875rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ theme, $active }) =>
    $active
      ? theme.navbar?.accent || "#2563eb"
      : theme.navbar?.mutedText || "#64748b"};
  text-decoration: none;
  transition: color 150ms ease;

  &:hover {
    color: ${({ theme }) => theme.navbar?.text || "#0f172a"};
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

/**
 * @param {{
 *   brand?: string;
 *   brandMark?: string;
 *   links?: Array<{ label: string; href?: string; active?: boolean }>;
 *   actions?: import("react").ReactNode;
 *   sticky?: boolean;
 * } & Record<string, any>} props
 */
export default function Navbar({
  brand = "DS Studio",
  brandMark = "DS",
  links = [],
  actions = undefined,
  sticky = true,
  ...rest
}) {
  return (
    <NavBarRoot $sticky={sticky} {...rest}>
      <NavInner>
        <Brand href="#top">
          <BrandMark aria-hidden="true">{brandMark}</BrandMark>
          <span>{brand}</span>
        </Brand>

        {links.length > 0 && (
          <NavLinks aria-label="Primary navigation">
            {links.map((item) => (
              <NavLinkItem
                key={item.href || item.label}
                href={item.href || "#"}
                $active={Boolean(item.active)}
              >
                {item.label}
              </NavLinkItem>
            ))}
          </NavLinks>
        )}

        {actions && <NavActions>{actions}</NavActions>}
      </NavInner>
    </NavBarRoot>
  );
}
