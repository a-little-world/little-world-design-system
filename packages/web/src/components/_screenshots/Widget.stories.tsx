import React from 'react';

import Text from '../Text/Text';
import Widget, { WidgetSizes } from '../Widget/Widget';
import Frame from './Frame';

export default {
  title: 'Screenshots/Widget',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <Widget>
      <Text>Plain widget content</Text>
    </Widget>
    <Widget width={WidgetSizes.Medium} header="Header" footer="Footer">
      <Text>With header and footer</Text>
    </Widget>
  </Frame>
);
