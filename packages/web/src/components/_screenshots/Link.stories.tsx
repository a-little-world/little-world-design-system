import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import {
  ButtonAppearance,
  ButtonSizes,
} from '@a-little-world/little-world-design-system-core';

import Link from '../Link/Link';
import Frame from './Frame';

export default {
  title: 'Screenshots/Link',
  args: { disabled: false },
};

const sizes = [ButtonSizes.Small, ButtonSizes.Medium, ButtonSizes.Large];

const Row = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}
  >
    {children}
  </div>
);

export const Text = ({ disabled }) => (
  <MemoryRouter>
    <Frame>
      <Link id="link-href" href="#" disabled={disabled}>
        Anchor link
      </Link>
      <Link id="link-to" to="/profile" disabled={disabled}>
        Router link
      </Link>
      <Link id="link-bold" to="/profile" bold disabled={disabled}>
        Bold link
      </Link>
      <Link
        id="link-no-decoration"
        to="/profile"
        textDecoration={false}
        disabled={disabled}
      >
        No underline effect
      </Link>
    </Frame>
  </MemoryRouter>
);

const ButtonLinks = ({
  appearance,
  disabled,
}: {
  appearance: ButtonAppearance;
  disabled: boolean;
}) => (
  <MemoryRouter>
    <Frame width={520}>
      <Row>
        {sizes.map(size => (
          <Link
            key={size}
            id={`link-${appearance}-${size}`}
            to="/dashboard"
            buttonAppearance={appearance}
            buttonSize={size}
            disabled={disabled}
          >
            {size}
          </Link>
        ))}
      </Row>
    </Frame>
  </MemoryRouter>
);

export const ButtonPrimary = ({ disabled }) => (
  <ButtonLinks appearance={ButtonAppearance.Primary} disabled={disabled} />
);

export const ButtonSecondary = ({ disabled }) => (
  <ButtonLinks appearance={ButtonAppearance.Secondary} disabled={disabled} />
);
