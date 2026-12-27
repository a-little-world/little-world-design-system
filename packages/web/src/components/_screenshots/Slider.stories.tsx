import React, { useRef } from 'react';

import Slider from '../Slider/Slider';
import Frame from './Frame';

export default {
  title: 'Screenshots/Slider',
  args: { disabled: false },
};

export const Default = ({ disabled }) => {
  const inputRef = useRef<HTMLInputElement>(null!);
  return (
    <Frame width={560}>
      <Slider
        id="german-level"
        ariaLabel="German level"
        label="How good is your German?"
        inputRef={inputRef}
        defaultValue={[2]}
        steps={['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Fluent']}
        disabled={disabled}
      />
    </Frame>
  );
};
