import * as RadixLabel from '@radix-ui/react-label';
import React from 'react';
import styled, { css } from 'styled-components';

import textParser from '../../utils/parser';
import { BODY_5_CSS } from '../Text/styles';
import InfoPopover from '../Popover/InfoPopover';

const StyledLabel = styled(RadixLabel.Root)<{
  $bold?: boolean;
  $inline?: boolean;
  $marginBottom?: string | number;
}>`
  ${BODY_5_CSS}
  width: fit-content;

  ${({ $bold, $inline, $marginBottom, theme }) => css`
    ${$bold && 'font-weight: bold;'}
    display: ${$inline ? 'inline-flex' : 'block'};
    margin-bottom: ${$marginBottom ?? theme.spacing.xxsmall};
    gap: ${theme.spacing.xxxsmall};
    align-items: center;
  `}
`;

const RequiredIndicator = styled.span`
  color: ${({ theme }) => theme.color.text.error};
  margin-left: 2px;
`;

type LabelProps = RadixLabel.LabelProps & {
  bold?: boolean;
  inline?: boolean;
  marginBottom?: string | number;
  required?: boolean;
  tooltipText?: string;
};

const Label: React.FC<LabelProps> = ({
  bold,
  className,
  children,
  inline,
  marginBottom,
  asChild,
  htmlFor,
  id,
  required,
  tooltipText,
}) => {
  return (
    <StyledLabel
      $bold={bold}
      $inline={Boolean(inline || tooltipText || required)}
      $marginBottom={inline ? '0px' : marginBottom}
      className={className}
      asChild={asChild}
      htmlFor={htmlFor}
      id={id}
    >
      {typeof children === 'string' ? textParser(children) : children}
      {required && <RequiredIndicator aria-hidden="true">*</RequiredIndicator>}
      {tooltipText && <InfoPopover text={tooltipText} />}
    </StyledLabel>
  );
};

export default Label;
