import React from 'react';

import FieldGrid, { FieldGridColumns } from '../FieldGrid/FieldGrid';
import Select from '../Select/Select';
import TextInput from '../TextInput/TextInput';
import Frame from './Frame';

export default {
  title: 'Screenshots/FieldGrid',
  args: { disabled: false },
};

export const TwoColumns = () => (
  <Frame hasDisabledState={false} width={720}>
    <FieldGrid>
      <TextInput id="fg2-first" label="First name" defaultValue="Anna" />
      <TextInput id="fg2-last" label="Last name" defaultValue="Schmidt" />
      <TextInput id="fg2-email" label="Email" placeholder="name@example.com" />
      <TextInput id="fg2-city" label="City" placeholder="Berlin" />
    </FieldGrid>
  </Frame>
);

export const ThreeColumns = () => (
  <Frame hasDisabledState={false} width={720}>
    <FieldGrid columns={FieldGridColumns.Three}>
      <TextInput id="fg3-street" label="Street" defaultValue="Hauptstr. 1" />
      <TextInput id="fg3-postcode" label="Postcode" defaultValue="10115" />
      <TextInput id="fg3-city" label="City" defaultValue="Berlin" />
    </FieldGrid>
  </Frame>
);

export const FourColumns = () => (
  <Frame hasDisabledState={false} width={720}>
    <FieldGrid columns={FieldGridColumns.Four}>
      <TextInput id="fg4-day" label="Day" placeholder="DD" />
      <TextInput id="fg4-month" label="Month" placeholder="MM" />
      <TextInput id="fg4-year" label="Year" placeholder="YYYY" />
      <Select
        id="fg4-country"
        label="Country"
        placeholder="Country"
        onValueChange={() => null}
        options={[
          { label: 'Germany', value: 'de' },
          { label: 'Austria', value: 'at' },
        ]}
      />
    </FieldGrid>
  </Frame>
);
