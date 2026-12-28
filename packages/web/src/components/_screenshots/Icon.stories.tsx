import React from 'react';
import { useTheme } from 'styled-components';
import { Gradients } from '@a-little-world/little-world-design-system-core';

import {
  BellIcon,
  CalendarIcon,
  CheckIcon,
  CloseIcon,
  HeartIcon,
  InfoIcon,
  MailIcon,
  MessageIcon,
  PhoneIcon,
  SettingsIcon,
  StarIcon,
  VideoIcon,
} from '../Icon';
import Frame from './Frame';

export default {
  title: 'Screenshots/Icon',
  args: { disabled: false },
};

const icons = [
  BellIcon,
  CalendarIcon,
  CheckIcon,
  CloseIcon,
  HeartIcon,
  InfoIcon,
  MailIcon,
  MessageIcon,
  PhoneIcon,
  SettingsIcon,
  StarIcon,
  VideoIcon,
];

const Row = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}
  >
    {children}
  </div>
);

export const Default = () => {
  const theme = useTheme();
  return (
    <Frame hasDisabledState={false} width={520}>
      <Row>
        {icons.map(IconComponent => (
          <IconComponent key={IconComponent.displayName} />
        ))}
      </Row>
      <Row>
        <HeartIcon gradient={Gradients.Blue} width={32} height={32} />
        <StarIcon gradient={Gradients.Orange} width={32} height={32} />
        <BellIcon color={theme.color.text.error} width={32} height={32} />
        <MessageIcon color={theme.color.text.link} width={32} height={32} />
        <PhoneIcon circular />
        <VideoIcon circular color={theme.color.text.link} />
      </Row>
    </Frame>
  );
};
