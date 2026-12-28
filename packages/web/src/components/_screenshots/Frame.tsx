import React from 'react';

type FrameProps = {
  children: React.ReactNode;
  hasDisabledState?: boolean;
  capture?: 'element' | 'viewport';
  width?: number;
};

const Frame = ({
  children,
  hasDisabledState = true,
  capture = 'element',
  width = 360,
}: FrameProps) => (
  <div
    id="shot"
    data-has-disabled-state={hasDisabledState}
    data-capture={capture}
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 24,
      width,
      boxSizing: 'border-box',
    }}
  >
    {children}
  </div>
);

export default Frame;
