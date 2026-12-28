import React from 'react';

import PieChart from '../ChartLibrary/PieChart';
import Frame from './Frame';

export default {
  title: 'Screenshots/PieChart',
  args: { disabled: false },
};

const CATEGORY_DATA = [
  { label: 'Design', value: 35 },
  { label: 'Dev', value: 50 },
  { label: 'QA', value: 15 },
];

const EMPTY_DATA = [
  { label: 'Design', value: 0 },
  { label: 'Dev', value: 0 },
];

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <PieChart data={CATEGORY_DATA} title="Team Distribution" width={472} />
  </Frame>
);

export const NoLegend = () => (
  <Frame hasDisabledState={false} width={520}>
    <PieChart
      data={CATEGORY_DATA}
      title="Team Distribution"
      width={472}
      showLegend={false}
    />
  </Frame>
);

export const Empty = () => (
  <Frame hasDisabledState={false} width={520}>
    <PieChart data={EMPTY_DATA} title="No Data Yet" width={472} />
  </Frame>
);
