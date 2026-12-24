"use client";

import styled from "styled-components";
import FooterWrapper from "./footerwrapper";
import FooterLogo from "./footerlogo";
import FooterTitle from "./footertitle";
import FooterLink from "./footerlink";
import FooterText from "./footertext";
import FooterIcon from "./footericon";
import FooterDivider from "./footerdivider";
import FooterCopyright from "./footercopyright";

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr repeat(3, minmax(120px, 1fr));
  gap: 2.25rem;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
`;

const LinkColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const LinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-top: 0.25rem;
`;

const BottomBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const LegalLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
`;

const DEFAULT_COLUMNS = [
  {
    title: "Library",
    links: [
      { label: "Buttons", href: "/#buttons" },
      { label: "Cards", href: "/#cards" },
      { label: "Containers", href: "/#tokens" },
      { label: "Footer Demo", href: "/footer" },
    ],
  },
  {
    title: "Design System",
    links: [
      { label: "Color Tokens", href: "/#tokens" },
      { label: "Typography", href: "/#tokens" },
      { label: "Theming", href: "/footer" },
      { label: "Atomic Structure", href: "/#top" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/#top" },
      { label: "Module 13 Footer", href: "/footer" },
      { label: "Module 14 Library", href: "/#top" },
    ],
  },
];

const DEFAULT_SOCIALS = [
  { label: "GitHub", short: "GH", href: "/footer" },
  { label: "X / Twitter", short: "X", href: "/footer" },
  { label: "LinkedIn", short: "IN", href: "/footer" },
  { label: "Dribbble", short: "DR", href: "/footer" },
];

/**
 * Complete themed Footer organism built on top of FooterWrapper and all 7 Footer sub-atoms.
 *
 * @param {{
 *   brand?: string;
 *   brandMark?: string;
 *   description?: string;
 *   columns?: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
 *   socials?: Array<{ label: string; short: string; href: string }>;
 *   owner?: string;
 *   rounded?: boolean;
 *   compact?: boolean;
 * } & Record<string, any>} props
 */
export default function FooterUtama({
  brand = "DS Studio",
  brandMark = "DS",
  description = "A modular Next.js UI library built with Atomic Design, styled-components theming, and clean barrel exports.",
  columns = DEFAULT_COLUMNS,
  socials = DEFAULT_SOCIALS,
  owner = "DS Studio",
  rounded = false,
  compact = false,
  ...rest
}) {
  return (
    <FooterWrapper rounded={rounded} compact={compact} {...rest}>
      <FooterGrid>
        <BrandColumn>
          <FooterLogo brand={brand} mark={brandMark} />
          <FooterText>{description}</FooterText>
          <SocialRow>
            {socials.map((social) => (
              <FooterIcon
                key={social.label}
                href={social.href}
                label={social.label}
              >
                {social.short}
              </FooterIcon>
            ))}
          </SocialRow>
        </BrandColumn>

        {columns.map((column) => (
          <LinkColumn key={column.title}>
            <FooterTitle>{column.title}</FooterTitle>
            <LinkList>
              {column.links.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </LinkList>
          </LinkColumn>
        ))}
      </FooterGrid>

      <FooterDivider />

      <BottomBar>
        <FooterCopyright owner={owner} />
        <LegalLinks>
          <FooterLink href="/footer">Privacy Policy</FooterLink>
          <FooterLink href="/footer">Terms of Service</FooterLink>
          <FooterLink href="/footer" accent>
            Design Tokens v1.0
          </FooterLink>
        </LegalLinks>
      </BottomBar>
    </FooterWrapper>
  );
}
