import React from 'react';

import Button, { ButtonAppearance } from '../Button/Button';
import Card, {
  CardContent,
  CardFooter,
  CardHeader,
  CardSizes,
} from '../Card/Card';
import Text from '../Text/Text';
import Frame from './Frame';

export default {
  title: 'Screenshots/Card',
  args: { disabled: false },
};

const CardBody = ({ title }: { title: string }) => (
  <>
    <CardHeader>{title}</CardHeader>
    <CardContent>
      <Text>Anna would like to meet you for a weekly conversation.</Text>
    </CardContent>
    <CardFooter align="space-between">
      <Button appearance={ButtonAppearance.Secondary}>Decline</Button>
      <Button>Accept</Button>
    </CardFooter>
  </>
);

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <Card>
      <CardBody title="New match" />
    </Card>
    <Card>
      <Text>Plain card without sub-elements.</Text>
    </Card>
  </Frame>
);

export const Sizes = () => (
  <Frame hasDisabledState={false} width={776}>
    <Card width={CardSizes.Small}>
      <CardBody title="Small" />
    </Card>
    <Card width={CardSizes.Medium}>
      <CardBody title="Medium" />
    </Card>
    <Card width={CardSizes.Large}>
      <CardBody title="Large" />
    </Card>
  </Frame>
);
