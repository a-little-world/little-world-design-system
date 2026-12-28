import React from 'react';
import { BannerTypes } from '@a-little-world/little-world-design-system-core';
import { withMemoryRouter } from '../../storybook/helpers';
import Banner from './Banner';

export default {
  title: 'Components/Banner',
  component: Banner,
  decorators: [withMemoryRouter],
};

const baseArgs = {
  title: 'Helping young people stay connected',
  description:
    'Use the Little World community to keep conversations going and discover new activities together.',
  primaryCtaText: 'Open dashboard',
  primaryCtaUrl: '/dashboard',
  secondaryCtaText: 'Learn more',
  secondaryCtaUrl: '/learn-more',
  image:
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Parent and child smiling together',
};

export const Small = args => <Banner {...args} />;
Small.args = {
  ...baseArgs,
  type: BannerTypes.Small,
};

export const Large = args => <Banner {...args} />;
Large.args = {
  ...baseArgs,
  type: BannerTypes.Large,
};
