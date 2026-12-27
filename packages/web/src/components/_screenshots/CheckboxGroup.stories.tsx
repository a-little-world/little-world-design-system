import React from 'react';

import CheckboxGroup from '../CheckboxGroup/CheckboxGroup';
import Frame from './Frame';

export default {
  title: 'Screenshots/CheckboxGroup',
  args: { disabled: false },
};

const options = [
  { label: 'German', value: 'german' },
  { label: 'English', value: 'english' },
  { label: 'Arabic', value: 'arabic' },
  { label: 'Ukrainian', value: 'ukrainian' },
];

export const Horizontal = () => (
  <Frame hasDisabledState={false} width={520}>
    <CheckboxGroup
      name="languages-horizontal"
      heading="Which languages do you speak?"
      options={options}
      preSelected={['english', 'arabic']}
      onSelection={() => null}
    />
  </Frame>
);

export const Vertical = () => (
  <Frame hasDisabledState={false}>
    <CheckboxGroup
      name="languages-vertical"
      heading="What are your interests?"
      options={[
        { label: 'Cooking', value: 'cooking' },
        { label: 'Music', value: 'music' },
        { label: 'Travel', value: 'travel' },
      ]}
      preSelected={['music']}
      orientation="vertical"
      onSelection={() => null}
    />
  </Frame>
);
