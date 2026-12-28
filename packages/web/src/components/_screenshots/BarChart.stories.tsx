import React from 'react';

import BarChart from '../ChartLibrary/BarChart';
import Frame from './Frame';

export default {
  title: 'Screenshots/BarChart',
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

const CUSTOM_COLOR_DATA = [
  { label: 'Design', value: 35, color: '#0EA5E9' },
  { label: 'Dev', value: 50, color: '#F97316' },
  { label: 'QA', value: 15, color: '#84CC16' },
];

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <BarChart data={SALES_DATA} title="Monthly Sales" width={472} />
  </Frame>
);

export const NoValuesNoLegend = () => (
  <Frame hasDisabledState={false} width={520}>
    <BarChart
      data={SALES_DATA}
      title="Monthly Sales"
      width={472}
      showValues={false}
      showLegend={false}
    />
  </Frame>
);

export const CustomColors = () => (
  <Frame hasDisabledState={false} width={520}>
    <BarChart data={CUSTOM_COLOR_DATA} title="Team Distribution" width={472} />
  </Frame>
);
