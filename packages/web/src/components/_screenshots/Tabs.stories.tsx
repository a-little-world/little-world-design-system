import React from 'react';

import {
  TabsVariations,
  TextTypes,
} from '@a-little-world/little-world-design-system-core';
import Tabs from '../Tabs/Tabs';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Tabs',
  args: { disabled: false },
};

const items = [
  {
    value: 'account',
    label: 'Account',
    content: (
      <Text type={TextTypes.Body4}>
        Manage your account settings and email preferences.
      </Text>
    ),
  },
  {
    value: 'password',
    label: 'Password',
    content: (
      <Text type={TextTypes.Body4}>
        Change your password and security options here.
      </Text>
    ),
  },
  {
    value: 'notifications',
    label: 'Notifications',
    content: (
      <Text type={TextTypes.Body4}>
        Choose how we can reach you about updates.
      </Text>
    ),
  },
];

export const Pill = () => (
  <Frame hasDisabledState={false} width={520}>
    <Tabs
      ariaLabel="Settings sections"
      items={items}
      variation={TabsVariations.Pill}
    />
  </Frame>
);

export const Underline = () => (
  <Frame hasDisabledState={false} width={520}>
    <Tabs
      ariaLabel="Settings sections"
      items={items}
      variation={TabsVariations.Underline}
    />
  </Frame>
);
