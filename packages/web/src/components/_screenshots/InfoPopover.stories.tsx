import React from 'react';

import Button, { ButtonVariations } from '../Button/Button';
import { QuestionIcon } from '../Icon';
import InfoPopover from '../Popover/InfoPopover';
import Frame from './Frame';

export default {
  title: 'Screenshots/InfoPopover',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <div style={{ paddingTop: 260, paddingLeft: 260 }}>
      <InfoPopover
        defaultOpen
        text="An avatar is a drawn profile picture you can use instead of a real photo. You can change it at any time."
        trigger={
          <Button id="info-popover-trigger" variation={ButtonVariations.Icon}>
            <QuestionIcon label="more information" />
          </Button>
        }
      />
    </div>
  </Frame>
);
