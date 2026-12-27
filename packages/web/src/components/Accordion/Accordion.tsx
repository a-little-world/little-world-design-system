import React from 'react';

import { AccordionBaseProps } from '@a-little-world/little-world-design-system-core';
import Text from '../Text/Text';
import { TextTypes } from '@a-little-world/little-world-design-system-core';
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
  TriggerIcon,
} from './styles';

export { AccordionContent };
export type { AccordionContentProps } from './styles';
export interface AccordionProps extends AccordionBaseProps {
  children?: React.ReactNode;
  className?: string;
  ContentWrapper?: React.ComponentType<{ children: React.ReactNode }>;
  defaultValue?: string;
  onToggle?: (isOpen: boolean) => void;
}

const Accordion: React.FC<AccordionProps> = ({
  className,
  ContentWrapper,
  defaultValue,
  headerType,
  headerColor,
  items,
}) => {
  return (
    <AccordionRoot
      className={className}
      type="single"
      collapsible
      defaultValue={defaultValue}
    >
      {items.map(({ content, disabled, header }) => (
        <AccordionItem value={header} key={header} disabled={disabled}>
          <AccordionHeader id={header}>
            <AccordionTrigger>
              <Text type={headerType || TextTypes.Heading6} color={headerColor}>
                {header}
              </Text>
              <TriggerIcon
                label="accordion toggle icon"
                width="14px"
                height="14px"
                color={headerColor}
              />
            </AccordionTrigger>
          </AccordionHeader>
          {ContentWrapper ? (
            <ContentWrapper>{content}</ContentWrapper>
          ) : (
            <AccordionContent>{content}</AccordionContent>
          )}
        </AccordionItem>
      ))}
    </AccordionRoot>
  );
};

export default Accordion;
