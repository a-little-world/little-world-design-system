import React from 'react';

import ProgressBar, {
  ProgressBarSizes,
  ProgressBarVariations,
} from '../ProgressBar/ProgressBar';
import Frame from './Frame';

export default {
  title: 'Screenshots/ProgressBar',
  args: { disabled: false },
};

export const Basic = () => (
  <Frame hasDisabledState={false} width={520}>
    <ProgressBar max={10} value={0} />
    <ProgressBar max={10} value={4} />
    <ProgressBar max={10} value={10} size={ProgressBarSizes.Large} />
    <ProgressBar max={300} value={400} allowOverflow />
    <ProgressBar max={10} value={6} fullWidth hideLabel />
  </Frame>
);

export const Scale = () => (
  <Frame hasDisabledState={false} width={760}>
    <ProgressBar
      variation={ProgressBarVariations.Scale}
      max={300}
      value={0}
      label="Call minutes"
    />
    <ProgressBar
      variation={ProgressBarVariations.Scale}
      max={300}
      value={165}
      label="Call minutes"
      title="Call minutes"
      showValue
      scoreRest="of 300 minutes"
      endLabel="300 Min"
    />
    <ProgressBar
      variation={ProgressBarVariations.Scale}
      size={ProgressBarSizes.Small}
      max={300}
      value={90}
      label="Call minutes"
      endLabel="300 Min"
      showValueInBar
    />
    <ProgressBar
      variation={ProgressBarVariations.Scale}
      max={300}
      value={270}
      label="Call minutes"
      endLabel="300 Min"
      showValueInBar
    />
    <ProgressBar
      variation={ProgressBarVariations.Scale}
      max={300}
      value={300}
      label="Call minutes"
      endLabel="300 Min"
    />
  </Frame>
);
