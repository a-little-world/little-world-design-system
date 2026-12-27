import React from 'react';

import TextInput, { InputHeight } from '../TextInput/TextInput';
import Frame from './Frame';

export default {
  title: 'Screenshots/TextInput',
  args: { disabled: false },
};

export const Text = ({ disabled }) => (
  <Frame width={540}>
    <TextInput
      id="ti-text-value"
      label="First name"
      defaultValue="Anna"
      disabled={disabled}
    />
    <TextInput
      id="ti-text-placeholder"
      label="Last name"
      placeholder="Enter your last name"
      disabled={disabled}
    />
  </Frame>
);

export const Password = ({ disabled }) => (
  <Frame width={540}>
    <TextInput
      id="ti-password-value"
      label="Password"
      type="password"
      defaultValue="secret123"
      disabled={disabled}
    />
    <TextInput
      id="ti-password-placeholder"
      label="Confirm password"
      type="password"
      placeholder="Repeat your password"
      disabled={disabled}
    />
  </Frame>
);

export const Telephone = ({ disabled }) => (
  <Frame width={540}>
    <TextInput
      id="ti-tel-value"
      label="Phone number"
      type="tel"
      defaultValue="4915112345678"
      disabled={disabled}
    />
    <TextInput
      id="ti-tel-empty"
      label="Alternative number"
      type="tel"
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame width={540}>
    <TextInput
      id="ti-error-value"
      label="Email address"
      type="email"
      defaultValue="anna@example"
      error="Please enter a valid email address"
      disabled={disabled}
    />
    <TextInput
      id="ti-error-placeholder"
      label="Email address"
      type="email"
      placeholder="name@example.com"
      error="This field is required"
      required
      disabled={disabled}
    />
  </Frame>
);

export const SmallHeight = ({ disabled }) => (
  <Frame width={540}>
    <TextInput
      id="ti-small-value"
      label="City"
      height={InputHeight.Small}
      defaultValue="Berlin"
      disabled={disabled}
    />
    <TextInput
      id="ti-small-placeholder"
      label="Postcode"
      height={InputHeight.Small}
      placeholder="10115"
      disabled={disabled}
    />
  </Frame>
);
