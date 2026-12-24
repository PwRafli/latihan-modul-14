"use client";

import styled from "styled-components";

const StyledContainer = styled.div`
  width: 100%;
  max-width: ${({ theme, $size }) =>
    theme.container?.maxWidth?.[$size] ||
    theme.container?.maxWidth?.lg ||
    "1120px"};
  margin-inline: auto;
  padding-inline: ${({ theme, $paddingX }) =>
    $paddingX || theme.container?.paddingX || "1.5rem"};
`;

/**
 * @param {{
 *   size?: "sm" | "md" | "lg" | "xl";
 *   paddingX?: string;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function Container({
  size = "lg",
  paddingX = "",
  children = undefined,
  ...rest
}) {
  return (
    <StyledContainer $size={size} $paddingX={paddingX} {...rest}>
      {children}
    </StyledContainer>
  );
}
