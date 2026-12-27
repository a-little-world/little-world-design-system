import React from 'react';

import CallWidget from '../Widget/CallWidget';
import Frame from './Frame';

export default {
  title: 'Screenshots/CallWidget',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <CallWidget header="Outgoing call" description="12 minutes" isOutgoing />
    <CallWidget header="Incoming call" description="45 minutes" />
    <CallWidget header="Call" description="12 minutes" isOutgoing isPreview />
  </Frame>
);

export const Missed = () => (
  <Frame hasDisabledState={false}>
    <CallWidget header="Missed call" description="Tap to call back" isMissed />
    <CallWidget
      header="Missed call"
      description="No answer"
      isMissed
      isOutgoing
    />
    <CallWidget header="Missed call" description="" isMissed isPreview />
  </Frame>
);
