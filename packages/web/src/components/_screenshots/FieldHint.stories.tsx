import React from 'react';

import FieldHint from '../FieldHint/FieldHint';
import Frame from './Frame';

export default {
  title: 'Screenshots/FieldHint',
  args: { disabled: false },
};

export const WithIcon = () => (
  <Frame hasDisabledState={false}>
    <FieldHint
      id="fh-icon"
      text="We use this to personalise your experience."
    />
  </Frame>
);

export const WithoutIcon = () => (
  <Frame hasDisabledState={false}>
    <FieldHint
      id="fh-no-icon"
      text="Passwords must be at least 8 characters."
      withIcon={false}
    />
  </Frame>
);
