import React from 'react';

import Button from '../Button/Button';
import Card, { CardContent, CardFooter, CardHeader } from '../Card/Card';
import Modal from '../Modal/Modal';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Modal',
  args: { disabled: false },
};

const noop = () => undefined;

const MatchCard = () => (
  <Card>
    <CardHeader>New match</CardHeader>
    <CardContent $align="flex-end" $textAlign="center" $gap="40px">
      <Text>We've found a new match for you</Text>
      <Text>Click accept or decline to progress</Text>
    </CardContent>
    <CardFooter>
      <Button id="modal-confirm">Confirm</Button>
    </CardFooter>
  </Card>
);

export const Default = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Modal open onClose={noop} label="Plain modal">
      <Text>Plain modal content</Text>
    </Modal>
  </Frame>
);

export const WithCard = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Modal open onClose={noop} label="Match modal">
      <MatchCard />
    </Modal>
  </Frame>
);

export const Locked = () => (
  <Frame hasDisabledState={false} capture="viewport">
    <Modal open locked label="Locked modal">
      <MatchCard />
    </Modal>
  </Frame>
);
