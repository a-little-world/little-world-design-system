import React from 'react';

import { DialogSize } from '@a-little-world/little-world-design-system-core';
import Button, { ButtonAppearance } from '../Button/Button';
import Dialog from '../Modal/Dialog';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Dialog',
  args: { disabled: false },
};

const noop = () => undefined;

const Body = () => (
  <Text>Are you sure you want to delete this note? This cannot be undone.</Text>
);

const Footer = () => (
  <>
    <Button id="dialog-cancel" appearance={ButtonAppearance.Secondary}>
      Cancel
    </Button>
    <Button id="dialog-confirm">Delete</Button>
  </>
);

export const Default = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog open onClose={noop} label="Dialog">
      <Body />
    </Dialog>
  </Frame>
);

export const WithTitle = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog open onClose={noop} title="Delete note">
      <Body />
    </Dialog>
  </Frame>
);

export const WithFooter = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog open onClose={noop} title="Delete note" footer={<Footer />}>
      <Body />
    </Dialog>
  </Frame>
);

export const Small = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog
      open
      onClose={noop}
      title="Small dialog"
      size={DialogSize.Small}
      footer={<Footer />}
    >
      <Body />
    </Dialog>
  </Frame>
);

export const Large = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog
      open
      onClose={noop}
      title="Large dialog"
      size={DialogSize.Large}
      footer={<Footer />}
    >
      <Body />
    </Dialog>
  </Frame>
);

export const Fullscreen = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog
      open
      onClose={noop}
      title="Fullscreen dialog"
      size={DialogSize.Fullscreen}
      footer={<Footer />}
    >
      <Body />
    </Dialog>
  </Frame>
);

export const Locked = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Dialog open locked title="Locked dialog" footer={<Footer />}>
      <Body />
    </Dialog>
  </Frame>
);
