import React from 'react';

import DatePicker from '../DatePicker/DatePicker';
import Frame from './Frame';

export default {
  title: 'Screenshots/DatePicker',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame width={540}>
    <DatePicker
      id="dp-placeholder"
      label="Appointment date"
      placeholder="Select a date"
      disabled={disabled}
    />
    <DatePicker
      id="dp-value"
      label="Date of birth"
      defaultValue={new Date(1990, 5, 15)}
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame width={540}>
    <DatePicker
      id="dp-error-placeholder"
      label="Start date"
      placeholder="Select a date"
      error="Please select a start date"
      required
      disabled={disabled}
    />
    <DatePicker
      id="dp-error-value"
      label="Contract start date"
      defaultValue={new Date(2020, 0, 1)}
      error="Please select a valid start date"
      disabled={disabled}
    />
  </Frame>
);
