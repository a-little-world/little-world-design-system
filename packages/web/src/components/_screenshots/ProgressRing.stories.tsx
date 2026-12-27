import React from 'react';

import { HeartIcon } from '../Icon';
import ProgressRing, {
  ProgressRingAppearances,
  ProgressRingSizes,
  ProgressRingTones,
} from '../ProgressRing/ProgressRing';
import Frame from './Frame';

export default {
  title: 'Screenshots/ProgressRing',
  args: { disabled: false },
};

const sizes = Object.values(ProgressRingSizes);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    {children}
  </div>
);

export const Accent = () => (
  <Frame hasDisabledState={false} width={520}>
    <Row>
      {sizes.map(size => (
        <ProgressRing
          key={size}
          label="Progress"
          value={3}
          max={10}
          size={size}
          caption="sessions"
        />
      ))}
    </Row>
  </Frame>
);

export const Success = () => (
  <Frame hasDisabledState={false} width={520}>
    <Row>
      {sizes.map(size => (
        <ProgressRing
          key={size}
          label="Progress"
          value={10}
          max={10}
          size={size}
          tone={ProgressRingTones.Success}
          caption="done"
        />
      ))}
    </Row>
  </Frame>
);

export const Badges = () => (
  <Frame hasDisabledState={false}>
    <Row>
      <ProgressRing
        label="Badge in progress"
        value={7}
        max={10}
        size={ProgressRingSizes.Medium}
      >
        <HeartIcon />
      </ProgressRing>
      <ProgressRing
        label="Badge earned"
        size={ProgressRingSizes.Medium}
        appearance={ProgressRingAppearances.Complete}
      >
        <HeartIcon />
      </ProgressRing>
      <ProgressRing
        label="Badge earned"
        size={ProgressRingSizes.Medium}
        tone={ProgressRingTones.Success}
        appearance={ProgressRingAppearances.Complete}
      >
        <HeartIcon />
      </ProgressRing>
      <ProgressRing
        label="Badge locked"
        size={ProgressRingSizes.Medium}
        appearance={ProgressRingAppearances.Inactive}
      >
        <HeartIcon />
      </ProgressRing>
    </Row>
  </Frame>
);
