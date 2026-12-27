import React from 'react';
import { StatusTypes } from '@a-little-world/little-world-design-system-core';

import StatusMessage, {
  Alert,
  FormMessage,
} from '../StatusMessage/StatusMessage';
import Frame from './Frame';

export default {
  title: 'Screenshots/StatusMessage',
  args: { disabled: false },
};

const messages = {
  [StatusTypes.Error]: 'Something went wrong. Please try again.',
  [StatusTypes.Success]: 'Your changes have been saved.',
  [StatusTypes.Info]: 'Your match will be ready soon.',
  [StatusTypes.Warning]: 'Your session expires in 5 minutes.',
};

const Variants = ({ type }: { type: StatusTypes }) => (
  <Frame hasDisabledState={false} width={440}>
    <FormMessage type={type} visible>
      {messages[type]}
    </FormMessage>
    <StatusMessage type={type} visible withBorder>
      {messages[type]}
    </StatusMessage>
    <Alert type={type} visible withBorder fullWidth>
      {messages[type]}
    </Alert>
  </Frame>
);

export const Error = () => <Variants type={StatusTypes.Error} />;
export const Success = () => <Variants type={StatusTypes.Success} />;
export const Info = () => <Variants type={StatusTypes.Info} />;
export const Warning = () => <Variants type={StatusTypes.Warning} />;
