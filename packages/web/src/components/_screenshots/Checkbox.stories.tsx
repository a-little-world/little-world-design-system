import React from 'react';
import { useTheme } from 'styled-components';

import Checkbox, { CheckboxButton } from '../Checkbox/Checkbox';
import Frame from './Frame';

export default {
  title: 'Screenshots/Checkbox',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame>
    <Checkbox id="cb-unchecked" label="Unchecked" disabled={disabled} />
    <Checkbox id="cb-checked" label="Checked" checked disabled={disabled} />
  </Frame>
);

export const ButtonVariant = ({ disabled }) => {
  const theme = useTheme();
  return (
    <Frame>
      <CheckboxButton
        id="cbb-unchecked"
        label="Unchecked"
        color={theme.color.surface.selected}
        disabled={disabled}
      />
      <CheckboxButton
        id="cbb-checked"
        label="Checked"
        checked
        color={theme.color.surface.selected}
        disabled={disabled}
      />
    </Frame>
  );
};
