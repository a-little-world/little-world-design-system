import React from 'react';

import MultiSelection from '../MultiSelection/MultiSelection';
import Frame from './Frame';

export default {
  title: 'Screenshots/MultiSelection',
  args: { disabled: false },
};

const options = [
  { tag: 'Cooking', value: 'cooking' },
  { tag: 'Music', value: 'music' },
  { tag: 'Travel', value: 'travel' },
  { tag: 'Sports', value: 'sports' },
];

const preSelected = ['music', 'travel'];

export const WithBackground = () => (
  <Frame hasDisabledState={false} width={520}>
    <MultiSelection
      id="interests-bg"
      label="Select your interests"
      options={options}
      preSelected={preSelected}
      onSelection={() => null}
    />
  </Frame>
);

export const WithoutBackground = () => (
  <Frame hasDisabledState={false} width={520}>
    <MultiSelection
      id="interests-plain"
      label="Select your interests"
      options={options}
      preSelected={preSelected}
      withBackground={false}
      onSelection={() => null}
    />
  </Frame>
);
