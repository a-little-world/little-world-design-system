import React from 'react';

import Switch from '../Switch/Switch';
import Frame from './Frame';

export default {
  title: 'Screenshots/Switch',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame>
    <Switch
      id="switch-off"
      label="Email notifications"
      labelInline
      cannotError
      disabled={disabled}
    />
    <Switch
      id="switch-on"
      label="Push notifications"
      labelInline
      cannotError
      checked
      disabled={disabled}
    />
  </Frame>
);
