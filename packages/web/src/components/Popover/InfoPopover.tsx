import { PopoverContentProps, PopoverProps } from '@radix-ui/react-popover';
import React from 'react';
import styled from 'styled-components';

import Popover, { PopoverSizes } from './Popover';
import Button, { ButtonSizes, ButtonVariations } from '../Button/Button';
import { QuestionIcon } from '../Icon';
import Text from '../Text/Text';
import { TextTypes } from '@a-little-world/little-world-design-system-core';

type Props = {
  text: string;
  trigger?: React.ReactNode;
} & PopoverProps &
  PopoverContentProps;

const DEFAULT_SIDE_OFFSET = 4; //px

const QuestionTrigger = styled(Button)`
  color: ${({ theme }) => theme.color.border.bold};
`;

const InfoPopover: React.FC<Props> = ({
  defaultOpen,
  open,
  side = 'top',
  sideOffset = DEFAULT_SIDE_OFFSET,
  trigger = (
    <QuestionTrigger variation={ButtonVariations.Icon} size={ButtonSizes.Small}>
      <QuestionIcon label="questionIcon" />
    </QuestionTrigger>
  ),
  text,
  ...rest
}) => (
  <Popover
    asTooltip
    defaultOpen={defaultOpen}
    open={open}
    side={side}
    sideOffset={sideOffset}
    showCloseButton
    trigger={trigger}
    width={PopoverSizes.Large}
    {...rest}
  >
    <Text type={TextTypes.Body5}>{text}</Text>
  </Popover>
);

export default InfoPopover;
