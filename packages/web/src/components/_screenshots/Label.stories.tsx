import React from 'react';

import Label from '../Label/Label';
import Frame from './Frame';

export default {
  title: 'Screenshots/Label',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <Label htmlFor="lbl-regular">Regular label</Label>
    <Label htmlFor="lbl-bold" bold>
      Bold label
    </Label>
  </Frame>
);

export const WithTooltip = () => (
  <Frame hasDisabledState={false}>
    <Label
      htmlFor="lbl-tooltip"
      bold
      tooltipText="We only use this to match you."
    >
      Label with tooltip
    </Label>
  </Frame>
);

export const Required = () => (
  <Frame hasDisabledState={false}>
    <Label htmlFor="lbl-required" bold required>
      Required label
    </Label>
    <Label
      htmlFor="lbl-required-tooltip"
      bold
      required
      tooltipText="We only use this to match you."
    >
      Required label with tooltip
    </Label>
  </Frame>
);
