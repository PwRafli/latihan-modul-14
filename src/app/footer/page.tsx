"use client";

import Link from "next/link";
import styled, { ThemeProvider } from "styled-components";
import {
  Navbar,
  Container,
  Section,
  Button,
  FooterWrapper,
  FooterLogo,
  FooterTitle,
  FooterLink,
  FooterText,
  FooterIcon,
  FooterDivider,
  FooterCopyright,
} from "@/app/lib";
import {
  theme,
  lightFooterTheme,
  darkFooterTheme,
  primaryFooterTheme,
} from "@/design-system/theme";

const PageShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors?.background || "#f8fafc"};
  color: ${({ theme }) => theme.colors?.text || "#0f172a"};
`;

const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii?.full || "9999px"};
  background-color: ${({ theme }) => theme.colors?.primarySoft || "#eff6ff"};
  color: ${({ theme }) => theme.colors?.primary || "#2563eb"};
  border: 1px solid ${({ theme }) => theme.colors?.primaryBorder || "#bfdbfe"};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  margin-bottom: 0.875rem;
`;

const PageTitle = styled.h1`
  margin: 0 0 0.625rem;
  font-size: clamp(1.75rem, 3vw, 2.375rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors?.text || "#0f172a"};
`;

const PageLead = styled.p`
  margin: 0;
  max-width: 62ch;
  font-size: 0.95rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors?.mutedText || "#64748b"};
`;

const ShowcaseStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const ShowcaseBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const BlockHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const BlockTitle = styled.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors?.text || "#0f172a"};
`;

const BlockMeta = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors?.mutedText || "#64748b"};
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr repeat(3, minmax(120px, 1fr));
  gap: 2rem;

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

const FOOTER_SHOWCASE_ITEMS = [
  {
    id: "light",
    heading: "1. Light Footer Theme",
    tokenHint: "lightFooterTheme · Crisp light minimalist palette",
    brand: "DS Studio Light",
    themeObject: lightFooterTheme,
  },
  {
    id: "dark",
    heading: "2. Dark Footer Theme",
    tokenHint: "darkFooterTheme · Clean slate dark minimalist palette",
    brand: "DS Studio Dark",
    themeObject: darkFooterTheme,
  },
  {
    id: "primary",
    heading: "3. Primary Footer Theme",
    tokenHint: "primaryFooterTheme · Modern blue gradient & accent palette",
    brand: "DS Studio Primary",
    themeObject: primaryFooterTheme,
  },
];

const COLUMNS = [
  {
    title: "Components",
    links: [
      { label: "Button Atom", href: "/#buttons" },
      { label: "Card Molecules", href: "/#cards" },
      { label: "Container Organism", href: "/#tokens" },
      { label: "Footer Organism", href: "/footer" },
    ],
  },
  {
    title: "Theming",
    links: [
      { label: "Light Theme", href: "#light" },
      { label: "Dark Theme", href: "#dark" },
      { label: "Primary Theme", href: "#primary" },
      { label: "Design Tokens", href: "/#tokens" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Home Showcase", href: "/" },
      { label: "Module 13 Spec", href: "#light" },
      { label: "Module 14 Exports", href: "/" },
    ],
  },
];

const SOCIALS = [
  { label: "GitHub", short: "GH", href: "#top" },
  { label: "X / Twitter", short: "X", href: "#top" },
  { label: "LinkedIn", short: "IN", href: "#top" },
  { label: "Dribbble", short: "DR", href: "#top" },
];

export default function FooterShowcasePage() {
  return (
    <ThemeProvider theme={theme}>
      <PageShell id="top">
        <Navbar
          brand="DS Studio"
          brandMark="DS"
          links={[
            { label: "Library Home", href: "/" },
            { label: "Light", href: "#light" },
            { label: "Dark", href: "#dark" },
            { label: "Primary", href: "#primary" },
          ]}
          actions={
            <Link href="/" style={{ textDecoration: "none" }}>
              <Button variant="outline" size="sm">
                Back to Home
              </Button>
            </Link>
          }
        />

        <Section surface="white" compact bordered>
          <Container>
            <Eyebrow>Module 13 · Styled Components ThemeProvider</Eyebrow>
            <PageTitle>Themed Footer Component Showcase</PageTitle>
            <PageLead>
              Each footer below uses the same reusable{" "}
              <code>FooterWrapper</code> organism and 7 styled sub-atoms (
              <code>FooterLogo</code>, <code>FooterTitle</code>,{" "}
              <code>FooterLink</code>, <code>FooterText</code>,{" "}
              <code>FooterIcon</code>, <code>FooterDivider</code>,{" "}
              <code>FooterCopyright</code>), dynamically themed via an isolated{" "}
              <code>&lt;ThemeProvider&gt;</code>.
            </PageLead>
          </Container>
        </Section>

        <Section surface="subtle">
          <Container>
            <ShowcaseStack>
              {FOOTER_SHOWCASE_ITEMS.map((item) => (
                <ShowcaseBlock key={item.id} id={item.id}>
                  <BlockHeader>
                    <BlockTitle>{item.heading}</BlockTitle>
                    <BlockMeta>{item.tokenHint}</BlockMeta>
                  </BlockHeader>

                  <ThemeProvider theme={item.themeObject}>
                    <FooterWrapper rounded variant="elevated">
                      <FooterGrid>
                        <BrandColumn>
                          <FooterLogo brand={item.brand} mark="DS" href="#top" />
                          <FooterText>
                            Minimalist, theme-driven footer architecture built
                            with styled-components and centralized design tokens.
                          </FooterText>
                          <SocialRow>
                            {SOCIALS.map((social) => (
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

                        {COLUMNS.map((column) => (
                          <LinkColumn key={column.title}>
                            <FooterTitle>{column.title}</FooterTitle>
                            <LinkList>
                              {column.links.map((link) => (
                                <li key={link.label}>
                                  <FooterLink href={link.href}>
                                    {link.label}
                                  </FooterLink>
                                </li>
                              ))}
                            </LinkList>
                          </LinkColumn>
                        ))}
                      </FooterGrid>

                      <FooterDivider />

                      <BottomBar>
                        <FooterCopyright owner={item.brand} />
                        <LegalLinks>
                          <FooterLink href="#top">Privacy</FooterLink>
                          <FooterLink href="#top">Terms</FooterLink>
                          <FooterLink href="#top" accent>
                            {item.themeObject.label}
                          </FooterLink>
                        </LegalLinks>
                      </BottomBar>
                    </FooterWrapper>
                  </ThemeProvider>
                </ShowcaseBlock>
              ))}
            </ShowcaseStack>
          </Container>
        </Section>
      </PageShell>
    </ThemeProvider>
  );
}
