import * as Accordion from '@radix-ui/react-accordion';
import React from 'react';
import styled from 'styled-components';

import { ChevronDownIcon } from '../Icon';

export interface AccordionContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const AccordionRoot = styled(Accordion.Root)`
  border: 1px solid ${({ theme }) => theme.color.border.subtle};
  border-radius: 8px;

  :root {
    --radix-accordion-content-width: 100%;
    --radix-collapsible-content-width: 100%;
  }
`;

export const AccordionItem = styled(Accordion.Item)`
  box-sizing: border-box;
  margin: 0;
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.color.border.subtle};
  padding: ${({ theme }) => theme.spacing.xxsmall}
    ${({ theme }) => theme.spacing.small};
  padding-bottom: 0px;

  &:last-child {
    border-top-width: 0px;
    border-bottom-width: 0px;
  }
`;

export const AccordionHeader = styled(Accordion.Header)`
  margin: 0;
  width: 100%;
`;

const AccordionContentStyled = styled(Accordion.Content)`
  width: 100%;
  background: ${({ theme }) => theme.color.surface.secondary};
  border-radius: 10px;
  gap: ${({ theme }) => theme.spacing.xxsmall};
  padding: ${({ theme }) => theme.spacing.small};
  margin-bottom: ${({ theme }) => theme.spacing.small};
  line-height: 1.5;
  display: flex;
  flex-direction: column;

  &[hidden] {
    display: none;
  }
`;

/** Explicit type so consumers can use without Radix type references */
export const AccordionContent: React.ComponentType<AccordionContentProps> =
  AccordionContentStyled as React.ComponentType<AccordionContentProps>;

export const TriggerIcon = styled(ChevronDownIcon)`
  flex-shrink: 0;
  margin-top: 6px;
  transition: transform 300ms cubic-bezier(0.87, 0, 0.13, 1);
`;

export const AccordionTrigger = styled(Accordion.Trigger)`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background: none;
  color: ${({ theme }) => theme.color.text.primary};
  padding: ${({ theme }) => theme.spacing.xxsmall} 0;
  padding-bottom: ${({ theme }) => theme.spacing.small};
  gap: ${({ theme }) => theme.spacing.small};
  width: 100%;
  border: none;
  text-align: left;

  &[data-state='open'] ${TriggerIcon} {
    transform: rotate(180deg);
  }

  &:disabled {
    color: ${({ theme }) => theme.color.text.disabled};
    cursor: not-allowed;
  }
`;
