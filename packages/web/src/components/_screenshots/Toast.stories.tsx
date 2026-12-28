import { ToastBaseProps } from '@a-little-world/little-world-design-system-core';
import React from 'react';

import { Logo } from '../Icon';
import Toast from '../Toast/Toast';
import { ToastProvider, ToastViewport } from '../Toast/styles';
import Frame from './Frame';

export default {
  title: 'Screenshots/Toast',
  args: { disabled: false },
};

const noop = () => undefined;

const ToastShot = ({ toasts }: { toasts: ToastBaseProps[] }) => (
  <Frame hasDisabledState={false} capture="viewport">
    <ToastProvider duration={Infinity}>
      <ToastViewport />
      {toasts.map(props => (
        <Toast
          key={props.title ?? props.description}
          duration={Infinity}
          {...props}
        />
      ))}
    </ToastProvider>
  </Frame>
);

const fullToast: ToastBaseProps = {
  icon: <Logo label="Little World logo" />,
  headline: 'Little World',
  timestamp: '10:30',
  title: 'New message',
  description: 'Anna sent you a message.',
  actionText: 'Reply',
  actionAltText: 'Reply to message',
  onActionClick: noop,
};

export const Full = () => <ToastShot toasts={[fullToast]} />;

export const DefaultIcon = () => (
  <ToastShot
    toasts={[
      {
        headline: 'Reminder',
        timestamp: '09:00',
        title: 'Call starts soon',
        description: 'Your call with Anna starts in 10 minutes.',
      },
    ]}
  />
);

export const TitleAndDescription = () => (
  <ToastShot
    toasts={[
      { title: 'Profile saved', description: 'Your changes were saved.' },
    ]}
  />
);

export const WithAction = () => (
  <ToastShot
    toasts={[
      {
        title: 'Note deleted',
        description: 'The note was moved to trash.',
        actionText: 'Undo',
        actionAltText: 'Undo delete',
        onActionClick: noop,
      },
    ]}
  />
);

export const NoCloseButton = () => (
  <ToastShot
    toasts={[
      {
        title: 'Connection restored',
        description: 'You are back online.',
        showClose: false,
      },
    ]}
  />
);

export const CustomWidth = () => (
  <ToastShot
    toasts={[
      {
        title: 'Upload complete',
        description: 'All three files were uploaded successfully.',
        width: '560px',
      },
    ]}
  />
);

export const Stacked = () => (
  <ToastShot
    toasts={[
      fullToast,
      { title: 'Profile saved', description: 'Your changes were saved.' },
      {
        title: 'Note deleted',
        description: 'The note was moved to trash.',
        actionText: 'Undo',
        actionAltText: 'Undo delete',
        onActionClick: noop,
      },
    ]}
  />
);
