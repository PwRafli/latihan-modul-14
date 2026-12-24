"use client";

import { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import {
  Button,
  CardDefault,
  CardUtama,
  CardInfo,
  CardWarning,
  CardSuccess,
  CardOutline,
  Container,
  Section,
  Navbar,
  FooterUtama,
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

const MainContent = styled.main`
  flex: 1;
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
  margin-bottom: 1rem;
`;

const HeroTitle = styled.h1`
  margin: 0 0 0.75rem;
  font-size: clamp(1.875rem, 3.2vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: ${({ theme }) => theme.colors?.text || "#0f172a"};
`;

const HeroLead = styled.p`
  margin: 0 0 1.75rem;
  max-width: 60ch;
  font-size: 1rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors?.mutedText || "#64748b"};
`;

const SectionHeading = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  margin: 0 0 0.25rem;
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors?.text || "#0f172a"};
`;

const SectionDescription = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors?.mutedText || "#64748b"};
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const TokenRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Swatch = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii?.md || "0.625rem"};
  background-color: ${({ theme }) => theme.colors?.white || "#ffffff"};
  border: 1px solid ${({ theme }) => theme.colors?.border || "#e2e8f0"};
  font-size: 0.8125rem;
`;

const SwatchDot = styled.span<{ $color: string }>`
  width: 1rem;
  height: 1rem;
  border-radius: 9999px;
  background-color: ${({ $color }) => $color};
  border: 1px solid rgba(15, 23, 42, 0.12);
`;

const FooterThemeStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ThemeLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors?.mutedText || "#64748b"};
`;

const FOOTER_THEME_OPTIONS = [
  { key: "light", label: "Light Footer", value: lightFooterTheme },
  { key: "dark", label: "Dark Footer", value: darkFooterTheme },
  { key: "primary", label: "Primary Footer", value: primaryFooterTheme },
] as const;

type FooterThemeKey = (typeof FOOTER_THEME_OPTIONS)[number]["key"];

export default function Home() {
  const [selectedFooterTheme, setSelectedFooterTheme] =
    useState<FooterThemeKey>("light");

  const activeFooterTheme =
    FOOTER_THEME_OPTIONS.find((item) => item.key === selectedFooterTheme)
      ?.value ?? lightFooterTheme;

  return (
    <ThemeProvider theme={theme}>
      <PageShell id="top">
        <Navbar
          brand="DS Studio"
          brandMark="DS"
          links={[
            { label: "Tokens", href: "#tokens" },
            { label: "Buttons", href: "#buttons" },
            { label: "Cards", href: "#cards" },
            { label: "Footers", href: "#footers", active: true },
            { label: "Footer Page", href: "/footer" },
          ]}
          actions={
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                const next: Record<FooterThemeKey, FooterThemeKey> = {
                  light: "dark",
                  dark: "primary",
                  primary: "light",
                };
                setSelectedFooterTheme((prev) => next[prev]);
              }}
            >
              Cycle Footer Theme
            </Button>
          }
        />

        <MainContent>
          <Section surface="white" bordered>
            <Container>
              <Eyebrow>Module 13 &amp; 14 · Atomic Design + Theming</Eyebrow>
              <HeroTitle>Modular UI Component Library</HeroTitle>
              <HeroLead>
                A single-source-of-truth component library built with Atomic
                Design, barrel exports in <code>@/app/lib</code>, and
                consolidated styled-components theming from{" "}
                <code>@/design-system/theme</code>.
              </HeroLead>
              <ButtonRow>
                <Button variant="primary" size="md">
                  Get Started
                </Button>
                <Button variant="outline" size="md">
                  Browse Components
                </Button>
                <Button variant="ghost" size="md">
                  View Tokens
                </Button>
              </ButtonRow>
            </Container>
          </Section>

          <Section id="tokens" surface="subtle" compact bordered>
            <Container>
              <SectionHeading>
                <div>
                  <SectionTitle>Design Tokens</SectionTitle>
                  <SectionDescription>
                    Centralized color tokens from{" "}
                    <code>src/design-system/theme.js</code>.
                  </SectionDescription>
                </div>
              </SectionHeading>
              <TokenRow>
                {[
                  { name: "Primary", color: theme.colors.primary },
                  { name: "Info", color: theme.colors.info },
                  { name: "Warning", color: theme.colors.warning },
                  { name: "Success", color: theme.colors.success },
                  { name: "Text", color: theme.colors.text },
                  { name: "Border", color: theme.colors.border },
                ].map((token) => (
                  <Swatch key={token.name}>
                    <SwatchDot $color={token.color} />
                    <span>{token.name}</span>
                  </Swatch>
                ))}
              </TokenRow>
            </Container>
          </Section>

          <Section id="buttons" surface="white" bordered>
            <Container>
              <SectionHeading>
                <div>
                  <SectionTitle>Atoms · Buttons</SectionTitle>
                  <SectionDescription>
                    Themed button variants using transient props to avoid DOM
                    attribute warnings.
                  </SectionDescription>
                </div>
              </SectionHeading>
              <ButtonRow>
                <Button variant="primary" size="sm">
                  Small Primary
                </Button>
                <Button variant="primary" size="md">
                  Primary
                </Button>
                <Button variant="secondary" size="md">
                  Secondary
                </Button>
                <Button variant="outline" size="md">
                  Outline
                </Button>
                <Button variant="ghost" size="md">
                  Ghost
                </Button>
                <Button variant="primary" size="lg">
                  Large CTA
                </Button>
              </ButtonRow>
            </Container>
          </Section>

          <Section id="cards" surface="subtle" bordered>
            <Container>
              <SectionHeading>
                <div>
                  <SectionTitle>Molecules · Cards</SectionTitle>
                  <SectionDescription>
                    Six semantic card variants re-exported from{" "}
                    <code>@/app/lib</code>.
                  </SectionDescription>
                </div>
              </SectionHeading>
              <CardGrid>
                <CardDefault
                  title="Card Default"
                  subtitle="Neutral surface"
                  badge="Default"
                >
                  Clean baseline container for standard content blocks and
                  documentation notes.
                </CardDefault>

                <CardUtama
                  title="Card Utama"
                  subtitle="Highlighted primary"
                  badge="Utama"
                >
                  Draws attention to featured modules, key actions, or primary
                  system highlights.
                </CardUtama>

                <CardInfo
                  title="Card Info"
                  subtitle="Informational status"
                  badge="Info"
                >
                  Communicates helpful guidance, tips, or neutral system context
                  cleanly.
                </CardInfo>

                <CardWarning
                  title="Card Warning"
                  subtitle="Attention required"
                  badge="Warning"
                >
                  Highlights cautionary notices or configuration steps that need
                  careful review.
                </CardWarning>

                <CardSuccess
                  title="Card Success"
                  subtitle="Positive confirmation"
                  badge="Success"
                >
                  Confirms completed migrations, verified builds, and passing
                  quality checks.
                </CardSuccess>

                <CardOutline
                  title="Card Outline"
                  subtitle="Minimal wireframe"
                  badge="Outline"
                  dashed
                >
                  Lightweight transparent container suited for placeholders and
                  secondary groupings.
                </CardOutline>
              </CardGrid>
            </Container>
          </Section>

          <Section id="footers" surface="white">
            <Container>
              <SectionHeading>
                <div>
                  <SectionTitle>Organism · Themed Footer (Module 13)</SectionTitle>
                  <SectionDescription>
                    Interactive <code>ThemeProvider</code> switcher using{" "}
                    <code>FooterUtama</code> and its 7 themed sub-atoms.
                  </SectionDescription>
                </div>
                <ButtonRow>
                  {FOOTER_THEME_OPTIONS.map((option) => (
                    <Button
                      key={option.key}
                      variant={
                        selectedFooterTheme === option.key
                          ? "primary"
                          : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedFooterTheme(option.key)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </ButtonRow>
              </SectionHeading>

              <FooterThemeStack>
                <div>
                  <ThemeLabel>
                    <span>Active Interactive Preview</span>
                    <span>{activeFooterTheme.label}</span>
                  </ThemeLabel>
                  <ThemeProvider theme={activeFooterTheme}>
                    <FooterUtama rounded compact />
                  </ThemeProvider>
                </div>

                <div>
                  <ThemeLabel>
                    <span>All Footer Theme Variants</span>
                    <span>Light · Dark · Primary</span>
                  </ThemeLabel>
                  <FooterThemeStack>
                    {FOOTER_THEME_OPTIONS.map((option) => (
                      <ThemeProvider key={option.key} theme={option.value}>
                        <FooterUtama
                          brand={`DS Studio · ${option.value.label}`}
                          rounded
                          compact
                        />
                      </ThemeProvider>
                    ))}
                  </FooterThemeStack>
                </div>
              </FooterThemeStack>
            </Container>
          </Section>
        </MainContent>

        <ThemeProvider theme={activeFooterTheme}>
          <FooterUtama />
        </ThemeProvider>
      </PageShell>
    </ThemeProvider>
  );
}
