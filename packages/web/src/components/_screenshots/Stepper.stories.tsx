import React from 'react';

import Stepper, { StepperSizes } from '../Stepper/Stepper';
import Frame from './Frame';

export default {
  title: 'Screenshots/Stepper',
  args: { disabled: false },
};

const steps = [
  { id: 'account', label: 'Account', description: 'Create login' },
  { id: 'profile', label: 'Profile', description: 'About you' },
  { id: 'availability', label: 'Availability', description: 'Pick times' },
  { id: 'done', label: 'Done', description: 'Start matching' },
];

const sizes = Object.values(StepperSizes);

export const Horizontal = () => (
  <Frame hasDisabledState={false} width={640}>
    {sizes.map(size => (
      <Stepper
        key={size}
        orientation="horizontal"
        size={size}
        steps={steps}
        activeStepIndex={2}
      />
    ))}
  </Frame>
);

export const Vertical = () => (
  <Frame hasDisabledState={false} width={760}>
    <div style={{ display: 'flex', gap: 24 }}>
      {sizes.map(size => (
        <Stepper
          key={size}
          orientation="vertical"
          size={size}
          steps={steps}
          activeStepIndex={2}
        />
      ))}
    </div>
  </Frame>
);

export const Clickable = ({ disabled }) => (
  <Frame width={640}>
    <Stepper
      orientation="horizontal"
      steps={steps}
      activeStepIndex={2}
      onSelectStep={() => null}
      disabled={disabled}
    />
  </Frame>
);
