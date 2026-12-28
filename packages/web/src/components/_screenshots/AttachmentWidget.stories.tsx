import React from 'react';

import AttachmentWidget from '../Widget/AttachmentWidget';
import Frame from './Frame';

export default {
  title: 'Screenshots/AttachmentWidget',
  args: { disabled: false },
};

const image =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23F28D00'/><stop offset='1' stop-color='%2336A9E0'/></linearGradient></defs><rect width='320' height='200' fill='url(%23g)'/></svg>";

export const File = () => (
  <Frame hasDisabledState={false}>
    <AttachmentWidget attachmentTitle="report.pdf" attachmentLink="#" />
    <AttachmentWidget
      attachmentTitle="notes.docx"
      attachmentLink="#"
      caption="Meeting notes"
    />
    <AttachmentWidget attachmentTitle="report.pdf" isPreview />
  </Frame>
);

export const Image = () => (
  <Frame hasDisabledState={false}>
    <AttachmentWidget imageSrc={image} caption="Our trip" />
    <AttachmentWidget imageSrc={image} isPreview />
  </Frame>
);
