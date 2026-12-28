import React, { useEffect, useRef } from 'react';

import FileUploader from '../FileUploader/FileUploader';
import Frame from './Frame';

export default {
  title: 'Screenshots/FileUploader',
  args: { disabled: false },
};

export const Empty = ({ disabled }) => (
  <Frame width={520}>
    <FileUploader
      hint="PDF, JPG or PNG up to 5MB"
      maxFiles={3}
      disabled={disabled}
    />
  </Frame>
);

const presetFiles = [
  new File(['cv'], 'curriculum-vitae.pdf', {
    type: 'application/pdf',
    lastModified: 0,
  }),
  new File(['cert'], 'language-certificate.pdf', {
    type: 'application/pdf',
    lastModified: 0,
  }),
];

// files are internal state; inject via the hidden input
export const WithFiles = ({ disabled }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const input = wrapperRef.current?.querySelector('input[type="file"]');
    if (!(input instanceof HTMLInputElement)) return;
    const dataTransfer = new DataTransfer();
    presetFiles.forEach(file => dataTransfer.items.add(file));
    input.files = dataTransfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, []);

  return (
    <Frame width={520}>
      <div ref={wrapperRef}>
        <FileUploader maxFiles={3} disabled={disabled} />
      </div>
    </Frame>
  );
};
