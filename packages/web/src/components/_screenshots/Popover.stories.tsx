import React from 'react';
import styled from 'styled-components';

import Button, { ButtonVariations } from '../Button/Button';
import { DotsIcon } from '../Icon';
import Popover, { PopoverSizes } from '../Popover/Popover';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Popover',
  args: { disabled: false },
};

const StyledOption = styled(Button)`
  font-size: 16px;
  font-weight: normal;
  justify-content: flex-start;

  &:not(:last-of-type) {
    margin-bottom: 16px;
  }
`;

const OptionsPopover = ({
  id,
  width,
  showCloseButton = false,
}: {
  id: string;
  width: PopoverSizes;
  showCloseButton?: boolean;
}) => (
  <Frame hasDisabledState={false} capture="viewport">
    <div style={{ paddingTop: 120, paddingLeft: 200 }}>
      <Popover
        defaultOpen
        width={width}
        showCloseButton={showCloseButton}
        trigger={
          <Button id={`${id}-trigger`} variation={ButtonVariations.Icon}>
            <DotsIcon label="more options" />
          </Button>
        }
      >
        <StyledOption id={`${id}-edit`} variation={ButtonVariations.Option}>
          Edit profile
        </StyledOption>
        <StyledOption id={`${id}-unmatch`} variation={ButtonVariations.Option}>
          Unmatch
        </StyledOption>
      </Popover>
    </div>
  </Frame>
);

export const Small = () => (
  <OptionsPopover id="popover-small" width={PopoverSizes.Small} />
);

export const Medium = () => (
  <OptionsPopover id="popover-medium" width={PopoverSizes.Medium} />
);

export const Large = () => (
  <OptionsPopover id="popover-large" width={PopoverSizes.Large} />
);

export const Auto = () => (
  <OptionsPopover id="popover-auto" width={PopoverSizes.Auto} />
);

export const WithCloseButton = () => (
  <OptionsPopover
    id="popover-close"
    width={PopoverSizes.Medium}
    showCloseButton
  />
);

export const AsTooltip = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <div style={{ paddingTop: 200, paddingLeft: 200 }}>
      <Popover
        defaultOpen
        asTooltip
        side="top"
        width={PopoverSizes.Medium}
        trigger={
          <Button
            id="popover-tooltip-trigger"
            variation={ButtonVariations.Icon}
          >
            <DotsIcon label="more options" />
          </Button>
        }
      >
        <Text>Short helper text shown in tooltip style.</Text>
      </Popover>
    </div>
  </Frame>
);
