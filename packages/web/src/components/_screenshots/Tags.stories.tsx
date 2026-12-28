import React from 'react';

import {
  TagAppearance,
  TagSizes,
} from '@a-little-world/little-world-design-system-core';
import { Tag } from '../Tags/Tags';
import Frame from './Frame';

export default {
  title: 'Screenshots/Tags',
  args: { disabled: false },
};

const row: React.CSSProperties = {
  display: 'flex',
  gap: 12,
  alignItems: 'center',
  flexWrap: 'wrap',
};

const appearances = [
  { appearance: TagAppearance.outline, label: 'Outline' },
  { appearance: TagAppearance.filled, label: 'Filled' },
  { appearance: TagAppearance.error, label: 'Error' },
  { appearance: TagAppearance.success, label: 'Success' },
];

const TagRow = ({ size }) => (
  <div style={row}>
    {appearances.map(({ appearance, label }) => (
      <Tag key={label} appearance={appearance} size={size}>
        {label}
      </Tag>
    ))}
  </div>
);

export const Large = () => (
  <Frame hasDisabledState={false} width={520}>
    <TagRow size={TagSizes.large} />
  </Frame>
);

export const Small = () => (
  <Frame hasDisabledState={false} width={520}>
    <TagRow size={TagSizes.small} />
  </Frame>
);
