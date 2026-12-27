import React from 'react';

import Signature from '../Signature/Signature';
import Frame from './Frame';

export default {
  title: 'Screenshots/Signature',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame width={460}>
    <Signature label="Please sign below" disabled={disabled} />
  </Frame>
);
