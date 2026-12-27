import React from 'react';

import InputError from '../InputError/InputError';
import Frame from './Frame';

export default {
  title: 'Screenshots/InputError',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <InputError id="ie-left" visible textAlign="left">
      Please enter a valid email address
    </InputError>
    <InputError id="ie-right" visible>
      This field is required
    </InputError>
  </Frame>
);
