import React, { useRef } from 'react';

import { RadioGroupVariations } from '@a-little-world/little-world-design-system-core';
import RadioGroup from '../RadioGroup/RadioGroup';
import Frame from './Frame';

export default {
  title: 'Screenshots/RadioGroup',
  args: { disabled: false },
};

const itemsFor = (prefix: string) => [
  { value: 'morning', id: `${prefix}-morning`, label: 'Morning' },
  { value: 'afternoon', id: `${prefix}-afternoon`, label: 'Afternoon' },
  { value: 'evening', id: `${prefix}-evening`, label: 'Evening' },
];

const Story = ({ disabled, prefix, width = 360, ...props }) => {
  const inputRef = useRef<HTMLInputElement>(null!);
  return (
    <Frame width={width}>
      <RadioGroup
        id={prefix}
        label="When do you prefer to meet?"
        items={itemsFor(prefix)}
        defaultValue="afternoon"
        inputRef={inputRef}
        disabled={disabled}
        {...props}
      />
    </Frame>
  );
};

export const ClassicHorizontal = ({ disabled }) => (
  <Story disabled={disabled} prefix="classic-h" width={520} />
);

export const ClassicVertical = ({ disabled }) => (
  <Story disabled={disabled} prefix="classic-v" orientation="vertical" />
);

export const PillHorizontal = ({ disabled }) => (
  <Story
    disabled={disabled}
    prefix="pill-h"
    type={RadioGroupVariations.Pill}
    width={520}
  />
);

export const PillVertical = ({ disabled }) => (
  <Story
    disabled={disabled}
    prefix="pill-v"
    type={RadioGroupVariations.Pill}
    orientation="vertical"
  />
);

export const Inline = ({ disabled }) => (
  <Story disabled={disabled} prefix="inline" inline width={560} />
);
