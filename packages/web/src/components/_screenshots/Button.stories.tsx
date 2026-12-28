import React from 'react';

import { TextTypes } from '@a-little-world/little-world-design-system-core';
import Button, {
  ButtonAppearance,
  ButtonSizes,
  ButtonVariations,
} from '../Button/Button';
import { ChevronRightIcon, InfoIcon, PhoneIcon, VideoIcon } from '../Icon';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Button',
  args: { disabled: false },
};

const row: React.CSSProperties = {
  display: 'flex',
  gap: 16,
  alignItems: 'center',
  flexWrap: 'wrap',
};

export const BasicPrimary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button disabled={disabled}>Save</Button>
      <Button disabled={disabled}>
        Continue <ChevronRightIcon label="continue" width={16} height={16} />
      </Button>
    </div>
    <Button size={ButtonSizes.Stretch} disabled={disabled}>
      Find a partner
    </Button>
  </Frame>
);

export const BasicSecondary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button appearance={ButtonAppearance.Secondary} disabled={disabled}>
        Cancel
      </Button>
      <Button appearance={ButtonAppearance.Secondary} disabled={disabled}>
        Continue <ChevronRightIcon label="continue" width={16} height={16} />
      </Button>
    </div>
    <Button
      appearance={ButtonAppearance.Secondary}
      size={ButtonSizes.Stretch}
      disabled={disabled}
    >
      Find a partner
    </Button>
  </Frame>
);

export const Option = ({ disabled }) => (
  <Frame>
    <Button
      variation={ButtonVariations.Option}
      size={ButtonSizes.Stretch}
      disabled={disabled}
    >
      I want to learn German
      <InfoIcon label="info" width={16} height={16} />
    </Button>
    <Button variation={ButtonVariations.Option} disabled={disabled}>
      Option
      <InfoIcon label="info" width={16} height={16} />
    </Button>
  </Frame>
);

export const StackedPrimary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button variation={ButtonVariations.Stacked} disabled={disabled}>
        <PhoneIcon label="phone icon" />
        Call partner
      </Button>
      <Button variation={ButtonVariations.Stacked} disabled={disabled}>
        <VideoIcon label="video icon" />
        Video call
      </Button>
    </div>
  </Frame>
);

export const StackedSecondary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button
        variation={ButtonVariations.Stacked}
        appearance={ButtonAppearance.Secondary}
        disabled={disabled}
      >
        <PhoneIcon label="phone icon" />
        Call partner
      </Button>
      <Button
        variation={ButtonVariations.Stacked}
        appearance={ButtonAppearance.Secondary}
        disabled={disabled}
      >
        <VideoIcon label="video icon" />
        Video call
      </Button>
    </div>
  </Frame>
);

export const CirclePrimary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button
        variation={ButtonVariations.Circle}
        size={ButtonSizes.Small}
        disabled={disabled}
      >
        <InfoIcon label="info small" width={16} height={16} />
      </Button>
      <Button
        variation={ButtonVariations.Circle}
        size={ButtonSizes.Medium}
        disabled={disabled}
      >
        <InfoIcon label="info medium" width={20} height={20} />
      </Button>
      <Button
        variation={ButtonVariations.Circle}
        size={ButtonSizes.Large}
        disabled={disabled}
      >
        <InfoIcon label="info large" width={24} height={24} />
      </Button>
    </div>
  </Frame>
);

export const CircleSecondary = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button
        variation={ButtonVariations.Circle}
        appearance={ButtonAppearance.Secondary}
        size={ButtonSizes.Small}
        disabled={disabled}
      >
        <InfoIcon label="info small" width={16} height={16} />
      </Button>
      <Button
        variation={ButtonVariations.Circle}
        appearance={ButtonAppearance.Secondary}
        size={ButtonSizes.Medium}
        disabled={disabled}
      >
        <InfoIcon label="info medium" width={20} height={20} />
      </Button>
      <Button
        variation={ButtonVariations.Circle}
        appearance={ButtonAppearance.Secondary}
        size={ButtonSizes.Large}
        disabled={disabled}
      >
        <InfoIcon label="info large" width={24} height={24} />
      </Button>
    </div>
  </Frame>
);

export const Icon = ({ disabled }) => (
  <Frame>
    <div style={row}>
      <Button variation={ButtonVariations.Icon} disabled={disabled}>
        <InfoIcon label="info" />
      </Button>
      <Button
        variation={ButtonVariations.Icon}
        size={ButtonSizes.Small}
        disabled={disabled}
      >
        <InfoIcon circular label="info small" />
      </Button>
      <Button
        variation={ButtonVariations.Icon}
        size={ButtonSizes.Medium}
        disabled={disabled}
      >
        <InfoIcon circular label="info medium" />
      </Button>
      <Button
        variation={ButtonVariations.Icon}
        size={ButtonSizes.Large}
        disabled={disabled}
      >
        <InfoIcon circular label="info large" />
      </Button>
    </div>
  </Frame>
);

export const Inline = ({ disabled }) => (
  <Frame>
    <span>
      <Text tag="span" type={TextTypes.Body4}>
        Forgot your password?{' '}
      </Text>
      <Button variation={ButtonVariations.Inline} disabled={disabled}>
        <Text type={TextTypes.Body4} tag="span">
          Reset it here.
        </Text>
      </Button>
    </span>
  </Frame>
);
