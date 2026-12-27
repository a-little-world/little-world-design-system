import React from 'react';

import Accordion from '../Accordion/Accordion';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Accordion',
  args: { disabled: false },
};

const items = [
  {
    header: 'How does matching work?',
    content: (
      <Text>We pair you with a learner based on your availability.</Text>
    ),
  },
  {
    header: 'Can I change my availability later?',
    content: <Text>Yes, update it any time in your profile settings.</Text>,
  },
  {
    header: 'Is Little World free?',
    content: <Text>Yes, it is free for volunteers and learners.</Text>,
  },
];

export const Default = ({ disabled }) => (
  <Frame width={520}>
    <Accordion
      items={items.map(item => ({ ...item, disabled }))}
      defaultValue="How does matching work?"
    />
  </Frame>
);
