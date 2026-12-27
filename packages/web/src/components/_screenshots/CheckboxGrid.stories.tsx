import React from 'react';

import CheckboxGrid from '../CheckboxGrid/CheckboxGrid';
import Frame from './Frame';

export default {
  title: 'Screenshots/CheckboxGrid',
  args: { disabled: false },
};

const days = [
  { key: 'mo', label: 'Monday' },
  { key: 'tu', label: 'Tuesday' },
  { key: 'we', label: 'Wednesday' },
  { key: 'th', label: 'Thursday' },
  { key: 'fr', label: 'Friday' },
];

const slots = [
  { value: '08_12', label: '8 to 12' },
  { value: '12_16', label: '12 to 16' },
  { value: '16_20', label: '16 to 20' },
];

const checkboxesByColumn = days.map(({ key }) =>
  slots.map(({ value, label }) => ({ name: label, value, key })),
);

export const Default = () => (
  <Frame hasDisabledState={false} width={760}>
    <CheckboxGrid
      name="availability"
      columnHeadings={['Time', ...days.map(({ label }) => label)]}
      rowHeadings={slots.map(({ label }) => label)}
      checkboxesByColumn={checkboxesByColumn}
      highlightCells={{ tu: ['12_16'], th: ['16_20'] }}
      legendText="Popular times"
      preSelected={{ mo: ['08_12'], tu: ['12_16', '16_20'] }}
      onSelection={() => null}
    />
  </Frame>
);
