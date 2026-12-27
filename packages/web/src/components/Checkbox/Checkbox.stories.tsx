import React from 'react';
import Checkbox, { CheckboxButton } from './Checkbox';

export default {
  component: Checkbox,
  title: 'Components/Checkbox',
};

export const Default = args => {
  return <Checkbox {...args} />;
};

export const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <Checkbox id="disabled-unchecked" label="Unchecked" disabled />
    <Checkbox id="disabled-checked" label="Checked" checked disabled />
    <CheckboxButton id="disabled-button" label="Checkbox button" disabled />
    <CheckboxButton
      id="disabled-button-checked"
      label="Checked checkbox button"
      checked
      disabled
    />
  </div>
);
