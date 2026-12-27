import React from 'react';

import Separator from '../Separator/Separator';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Separator',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <Text>Above the line</Text>
    <Separator />
    <div style={{ display: 'flex', height: 20, alignItems: 'center' }}>
      <Text>Blog</Text>
      <Separator orientation="vertical" />
      <Text>Docs</Text>
      <Separator orientation="vertical" />
      <Text>Source</Text>
    </div>
  </Frame>
);
