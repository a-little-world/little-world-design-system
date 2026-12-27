import React from 'react';
import { TextTypes } from '@a-little-world/little-world-design-system-core';

import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Text',
  args: { disabled: false },
};

const headings = [
  TextTypes.Heading1,
  TextTypes.Heading2,
  TextTypes.Heading3,
  TextTypes.Heading4,
  TextTypes.Heading5,
  TextTypes.Heading6,
  TextTypes.Heading7,
];

const bodies = [
  TextTypes.Body1,
  TextTypes.Body2,
  TextTypes.Body3,
  TextTypes.Body4,
  TextTypes.Body5,
  TextTypes.Body6,
  TextTypes.Body7,
];

export const Headings = () => (
  <Frame hasDisabledState={false} width={520}>
    {headings.map(type => (
      <Text key={type} type={type}>
        {type} Little World
      </Text>
    ))}
  </Frame>
);

export const Body = () => (
  <Frame hasDisabledState={false} width={520}>
    {bodies.map(type => (
      <Text key={type} type={type}>
        {type} Conversations that connect people.
      </Text>
    ))}
    <Text bold>Body5 bold</Text>
    <Text center>Body5 centered</Text>
    <Text>
      {'Parsed: <highlight>highlighted</highlight> and <bold>bold</bold> text.'}
    </Text>
  </Frame>
);
