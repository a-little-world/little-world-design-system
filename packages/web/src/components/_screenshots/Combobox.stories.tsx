import React from 'react';

import Combobox from '../Combobox/Combobox';
import { InputHeight } from '../TextInput/TextInput';
import Frame from './Frame';

export default {
  title: 'Screenshots/Combobox',
  args: { disabled: false },
};

const noop = () => null;

const languageOptions = [
  { label: 'English', value: 'english' },
  { label: 'German', value: 'german' },
  { label: 'Spanish', value: 'spanish' },
  { label: 'French', value: 'french' },
  { label: 'Italian', value: 'italian' },
];

export const Single = ({ disabled }) => (
  <Frame>
    <Combobox
      id="cmb-single-placeholder"
      label="Language"
      placeholder="Search or select a language"
      options={languageOptions}
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-single-value"
      label="Native language"
      placeholder="Search or select a language"
      options={languageOptions}
      value="german"
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const Multiple = ({ disabled }) => (
  <Frame>
    <Combobox
      id="cmb-multiple-empty"
      label="Languages"
      placeholder="Search languages"
      options={languageOptions}
      multiple
      value={[]}
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-multiple-chips"
      label="Spoken languages"
      placeholder="Search languages"
      options={languageOptions}
      multiple
      value={['english', 'german']}
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-multiple-chip-limit"
      label="Spoken languages (chip limit)"
      placeholder="Search languages"
      options={languageOptions}
      multiple
      chipLimit={2}
      value={['english', 'german', 'spanish', 'french']}
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const LockedValue = ({ disabled }) => (
  <Frame>
    <Combobox
      id="cmb-locked-single"
      label="Locked language"
      placeholder="Search or select a language"
      options={languageOptions}
      lockedValue="english"
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-locked-multiple"
      label="Locked languages"
      placeholder="Search languages"
      options={languageOptions}
      multiple
      lockedValue={['english', 'german']}
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame>
    <Combobox
      id="cmb-error-single"
      label="Language"
      placeholder="Search or select a language"
      options={languageOptions}
      error="Please select a language"
      required
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-error-multiple"
      label="Spoken languages"
      placeholder="Search languages"
      options={languageOptions}
      multiple
      value={['english']}
      error="Please select at least two languages"
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const SmallHeight = ({ disabled }) => (
  <Frame>
    <Combobox
      id="cmb-small-placeholder"
      label="Language"
      placeholder="Search or select a language"
      options={languageOptions}
      height={InputHeight.Small}
      onValueChange={noop}
      disabled={disabled}
    />
    <Combobox
      id="cmb-small-value"
      label="Native language"
      placeholder="Search or select a language"
      options={languageOptions}
      value="french"
      height={InputHeight.Small}
      onValueChange={noop}
      disabled={disabled}
    />
  </Frame>
);
