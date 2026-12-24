"use client";

import styled from "styled-components";

const StyledSection = styled.section`
  padding-block: ${({ $compact }) => ($compact ? "2rem" : "3.5rem")};
  background-color: ${({ theme, $surface }) =>
    $surface === "subtle"
      ? theme.colors?.background || "#f8fafc"
      : $surface === "white"
        ? theme.colors?.white || "#ffffff"
        : "transparent"};
  border-bottom: ${({ theme, $bordered }) =>
    $bordered ? `1px solid ${theme.colors?.border || "#e2e8f0"}` : "none"};
`;

/**
 * @param {{
 *   surface?: "transparent" | "subtle" | "white";
 *   compact?: boolean;
 *   bordered?: boolean;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function Section({
  surface = "transparent",
  compact = false,
  bordered = false,
  children = undefined,
  ...rest
}) {
  return (
    <StyledSection
      $surface={surface}
      $compact={compact}
      $bordered={bordered}
      {...rest}
    >
      {children}
    </StyledSection>
  );
}
