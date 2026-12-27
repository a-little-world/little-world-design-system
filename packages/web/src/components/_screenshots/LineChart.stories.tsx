import React from 'react';

import LineChart from '../ChartLibrary/LineChart';
import Frame from './Frame';

export default {
  title: 'Screenshots/LineChart',
  args: { disabled: false },
};

const SALES_DATA = [
  { label: 'Jan', value: 42 },
  { label: 'Feb', value: 78 },
  { label: 'Mar', value: 55 },
  { label: 'Apr', value: 91 },
  { label: 'May', value: 63 },
  { label: 'Jun', value: 110 },
];

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <LineChart data={SALES_DATA} title="Sales Trend" width={472} />
  </Frame>
);

export const WithValues = () => (
  <Frame hasDisabledState={false} width={520}>
    <LineChart data={SALES_DATA} title="Sales Trend" width={472} showValues />
  </Frame>
);

export const NoLegend = () => (
  <Frame hasDisabledState={false} width={520}>
    <LineChart
      data={SALES_DATA}
      title="Sales Trend"
      width={472}
      showLegend={false}
    />
  </Frame>
);
