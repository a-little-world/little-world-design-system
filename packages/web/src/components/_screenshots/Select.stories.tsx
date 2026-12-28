import React from 'react';

import Select from '../Select/Select';
import { InputHeight } from '../TextInput/TextInput';
import Frame from './Frame';

export default {
  title: 'Screenshots/Select',
  args: { disabled: false },
};

const noop = () => null;

const languageOptions = [
  { label: 'English', value: 'english' },
  { label: 'German', value: 'german' },
  { label: 'Spanish', value: 'spanish' },
  { label: 'French', value: 'french' },
];

export const Default = ({ disabled }) => (
  <Frame>
    <Select
      id="sel-placeholder"
      label="Language"
      placeholder="Select a language"
      options={languageOptions}
      onValueChange={noop}
      disabled={disabled}
    />
    <Select
      id="sel-value"
      label="Native language"
      placeholder="Select a language"
      options={languageOptions}
      value="german"
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const LockedValue = ({ disabled }) => (
  <Frame>
    <Select
      id="sel-locked"
      label="Locked language"
      placeholder="Select a language"
      options={languageOptions}
      lockedValue="english"
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame>
    <Select
      id="sel-error-placeholder"
      label="Language"
      placeholder="Select a language"
      options={languageOptions}
      error="Please select a language"
      required
      onValueChange={noop}
      disabled={disabled}
    />
    <Select
      id="sel-error-value"
      label="Native language"
      placeholder="Select a language"
      options={languageOptions}
      value="spanish"
      error="This language is not supported yet"
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const SmallHeight = ({ disabled }) => (
  <Frame>
    <Select
      id="sel-small-placeholder"
      label="Language"
      placeholder="Select a language"
      options={languageOptions}
      height={InputHeight.Small}
      onValueChange={noop}
      disabled={disabled}
    />
    <Select
      id="sel-small-value"
      label="Native language"
      placeholder="Select a language"
      options={languageOptions}
      value="french"
      height={InputHeight.Small}
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);
