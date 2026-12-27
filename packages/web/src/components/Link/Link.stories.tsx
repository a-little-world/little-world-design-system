import React from 'react';

import Link from './Link';
import { ButtonAppearance } from '../Button/Button';

export default {
  component: Link,
  title: 'Components/Link',
};

export const Default = args => <Link {...args}>Blah Blah</Link>;

Default.args = {
  href: 'www.little-world.com',
};

export const Disabled = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Link href="#" disabled>
      Disabled link
    </Link>
    <Link href="#" buttonAppearance={ButtonAppearance.Primary} disabled>
      Disabled button link
    </Link>
  </div>
);
