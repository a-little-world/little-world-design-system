import React from 'react';

import { ManOnRocketImage } from '../Illustrations';
import TextContent, { ContentTypes } from '../TextContent/TextContent';
import Frame from './Frame';

export default {
  title: 'Screenshots/TextContent',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false} width={520}>
    <TextContent
      content={[
        { text: 'Heading', type: ContentTypes.Heading },
        { text: 'Title', type: ContentTypes.Title },
        { text: 'Subtitle', type: ContentTypes.Subtitle },
        {
          text: 'A paragraph of body text explaining how the programme works.',
          type: ContentTypes.Paragraph,
        },
        { text: 'Emphasized sentence', type: ContentTypes.Emphasize },
        {
          type: ContentTypes.List,
          listItems: ['Pick a time', 'Meet your match', 'Start talking'],
        },
        {
          type: ContentTypes.OrderedList,
          listItems: ['Sign up', 'Verify email', 'Complete profile'],
        },
        {
          type: ContentTypes.Image,
          Image: ManOnRocketImage,
          imageWidth: '50%',
          imageMaxWidth: '160px',
        },
      ]}
    />
  </Frame>
);
