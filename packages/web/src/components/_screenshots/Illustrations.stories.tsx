import React from 'react';

import {
  ConfettiImage,
  FriendshipImage,
  ManOnRocketImage,
  PaperPlaneImage,
} from '../Illustrations';
import Frame from './Frame';

export default {
  title: 'Screenshots/Illustrations',
  args: { disabled: false },
};

const illustrations = [
  ConfettiImage,
  FriendshipImage,
  ManOnRocketImage,
  PaperPlaneImage,
];

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {illustrations.map(Illustration => (
        <Illustration
          key={Illustration.displayName}
          width="100%"
          height={140}
        />
      ))}
    </div>
  </Frame>
);
