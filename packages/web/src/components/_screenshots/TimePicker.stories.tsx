import React from 'react';

import TimePicker from '../TimePicker/TimePicker';
import Frame from './Frame';

export default {
  title: 'Screenshots/TimePicker',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame width={540}>
    <TimePicker
      id="tp-placeholder"
      label="Appointment time"
      placeholder="Select a time"
      disabled={disabled}
    />
    <TimePicker
      id="tp-value"
      label="Meeting time"
      defaultValue="09:30"
      disabled={disabled}
    />
  </Frame>
);

export const TwelveHour = ({ disabled }) => (
  <Frame width={540}>
    <TimePicker
      id="tp-12h-placeholder"
      label="Start time"
      use12Hour
      disabled={disabled}
    />
    <TimePicker
      id="tp-12h-value"
      label="End time"
      use12Hour
      defaultValue="14:45"
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame width={540}>
    <TimePicker
      id="tp-error-placeholder"
      label="Closing time"
      error="Please select a time"
      required
      disabled={disabled}
    />
    <TimePicker
      id="tp-error-value"
      label="Opening time"
      defaultValue="23:55"
      error="Please select a time before 22:00"
      disabled={disabled}
    />
  </Frame>
);
