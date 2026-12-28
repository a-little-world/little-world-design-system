import React from 'react';

import Loading, { LoadingSizes, LoadingType } from '../Loading/Loading';
import Frame from './Frame';

export default {
  title: 'Screenshots/Loading',
  args: { disabled: false },
};

const sizes = Object.values(LoadingSizes);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
    {children}
  </div>
);

export const Ring = () => (
  <Frame hasDisabledState={false} width={520}>
    <Row>
      {sizes.map(size => (
        <Loading key={size} type={LoadingType.Ring} size={size} inline />
      ))}
    </Row>
  </Frame>
);

export const Logo = () => (
  <Frame hasDisabledState={false} width={520}>
    <Row>
      {sizes.map(size => (
        <Loading key={size} type={LoadingType.Logo} size={size} inline />
      ))}
    </Row>
  </Frame>
);
