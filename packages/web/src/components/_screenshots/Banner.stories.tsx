import React from 'react';
import { MemoryRouter } from 'react-router-dom';

import Banner, { BannerTypes } from '../Banner/Banner';
import Frame from './Frame';

export default {
  title: 'Screenshots/Banner',
  args: { disabled: false },
};

const image =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23F28D00'/><stop offset='1' stop-color='%2336A9E0'/></linearGradient></defs><rect width='400' height='300' fill='url(%23g)'/></svg>";

const content = {
  title: 'Stay connected',
  description: 'Keep conversations going and discover new activities together.',
  primaryCtaText: 'Open dashboard',
  primaryCtaUrl: '/dashboard',
  secondaryCtaText: 'Learn more',
  secondaryCtaUrl: '/learn-more',
};

export const Small = () => (
  <MemoryRouter>
    <Frame hasDisabledState={false} width={760}>
      <Banner {...content} type={BannerTypes.Small} />
      <Banner
        {...content}
        type={BannerTypes.Small}
        image={image}
        imageAlt="Gradient"
      />
    </Frame>
  </MemoryRouter>
);

export const Large = () => (
  <MemoryRouter>
    <Frame hasDisabledState={false} width={760}>
      <Banner {...content} type={BannerTypes.Large} />
      <Banner
        {...content}
        type={BannerTypes.Large}
        image={image}
        imageAlt="Gradient"
      />
    </Frame>
  </MemoryRouter>
);
