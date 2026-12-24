"use client";

import styled from "styled-components";

const StyledCopyright = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme }) =>
    theme.muted || theme.mutedText || theme.footer?.muted || "#64748b"};
`;

/**
 * @param {{
 *   year?: number;
 *   owner?: string;
 *   children?: import("react").ReactNode;
 * } & Record<string, any>} props
 */
export default function FooterCopyright({
  year = new Date().getFullYear(),
  owner = "DS Studio",
  children = undefined,
  ...rest
}) {
  return (
    <StyledCopyright {...rest}>
      {children || `© ${year} ${owner}. All rights reserved.`}
    </StyledCopyright>
  );
}
