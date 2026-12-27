import React from 'react';

import Button, { ButtonVariations } from '../Button/Button';
import { QuestionIcon } from '../Icon';
import Tooltip from '../Tooltip/Tooltip';
import Frame from './Frame';

export default {
  title: 'Screenshots/Tooltip',
  args: { disabled: false },
};

export const Default = ({ disabled }) => (
  <Frame capture="viewport">
    <div style={{ paddingTop: 200, paddingLeft: 260 }}>
      <Tooltip
        open
        text="This is a descriptor tooltip"
        trigger={
          <Button
            id="tooltip-trigger"
            variation={ButtonVariations.Icon}
            disabled={disabled}
          >
            <QuestionIcon label="more information" />
          </Button>
        }
      />
    </div>
  </Frame>
);
