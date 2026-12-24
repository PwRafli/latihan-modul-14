"use client";

import styled from "styled-components";

const StyledDivider = styled.hr`
  width: 100%;
  border: 0;
  border-top: 1px solid
    ${({ theme }) => theme.border || theme.footer?.border || "#e2e8f0"};
  margin: ${({ $spacing }) => $spacing || "2rem 0 1.5rem"};
`;

export default function FooterDivider({ spacing = "", ...rest }) {
  return <StyledDivider $spacing={spacing} {...rest} />;
}
