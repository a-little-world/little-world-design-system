import React from 'react';

import MultiSelect, { MultiSelectVariants } from '../MultiSelect/MultiSelect';
import Frame from './Frame';

export default {
  title: 'Screenshots/MultiSelect',
  args: { disabled: false },
};

const noop = () => null;

const languageSelect = {
  ariaLabel: 'language skill',
  options: [
    { value: 'german', label: 'German' },
    { value: 'french', label: 'French' },
    { value: 'english', label: 'English' },
  ],
  placeholder: 'Select a language',
  label: 'Language',
  dataField: 'lang_skill',
  errors: [],
  values: [],
};

const levelSelect = {
  ariaLabel: 'language level',
  options: [
    { value: 'A1', label: 'A1' },
    { value: 'A2', label: 'A2' },
    { value: 'B1', label: 'B1' },
    { value: 'B2', label: 'B2' },
  ],
  placeholder: 'Select a level',
  label: 'Level',
  dataField: 'lang_level',
  errors: [],
  values: [],
};

const emptyFirst = languageSelect;
const emptySecond = levelSelect;
const filledFirst = { ...languageSelect, values: ['german', 'french'] };
const filledSecond = { ...levelSelect, values: ['B2', 'A2'] };
const lockedSecond = {
  ...levelSelect,
  lockedValue: 'B1',
  values: ['B1', 'A2'],
};
const erroredFirst = {
  ...languageSelect,
  values: ['german', ''],
  errors: ['', 'Please select a language'],
};
const erroredSecond = {
  ...levelSelect,
  values: ['', 'A1'],
  errors: ['Please select a level', ''],
};

export const Default = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      firstSelect={emptyFirst}
      secondSelect={emptySecond}
      onValueChange={noop}
    />
  </Frame>
);

export const WithValues = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      firstSelect={filledFirst}
      secondSelect={filledSecond}
      onValueChange={noop}
    />
  </Frame>
);

export const MaxRowsReached = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      maxSegments={2}
      firstSelect={filledFirst}
      secondSelect={filledSecond}
      onValueChange={noop}
    />
  </Frame>
);

export const LockedValue = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      firstSelect={filledFirst}
      secondSelect={lockedSecond}
      onValueChange={noop}
    />
  </Frame>
);

export const AllLocked = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      locked
      firstSelect={filledFirst}
      secondSelect={filledSecond}
      onValueChange={noop}
    />
  </Frame>
);

export const WithErrors = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      firstSelect={erroredFirst}
      secondSelect={erroredSecond}
      onValueChange={noop}
    />
  </Frame>
);

export const ComboboxVariant = () => (
  <Frame hasDisabledState={false} width={760}>
    <MultiSelect
      label="Languages you speak"
      addMoreLabel="Add more"
      variant={MultiSelectVariants.Combobox}
      firstSelect={filledFirst}
      secondSelect={filledSecond}
      onValueChange={noop}
    />
  </Frame>
);
