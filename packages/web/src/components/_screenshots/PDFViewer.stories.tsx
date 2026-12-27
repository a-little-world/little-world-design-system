import React from 'react';

import PDFViewer from '../PDFViewer/PDFViewer';
import Frame from './Frame';

export default {
  title: 'Screenshots/PDFViewer',
  args: { disabled: false },
};

const makeSamplePdfUrl = (): string => {
  const pageText = 'BT /F1 24 Tf 72 720 Td (Sample PDF) Tj ET';
  const objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Kids[3 0 R]/Count 1>>',
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 4 0 R>>>>/Contents 5 0 R>>',
    '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>',
    `<</Length ${pageText.length}>>stream\n${pageText}\nendstream`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((body, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj${body}endobj\n`;
    return offset;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets
    .map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`)
    .join('');
  pdf += `trailer<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xrefStart}\n%%EOF`;

  return URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
};

const SAMPLE_PDF = makeSamplePdfUrl();

export const Default = () => (
  <Frame hasDisabledState={false} width={860}>
    <PDFViewer src={SAMPLE_PDF} title="Sample PDF" height={500} />
  </Frame>
);

export const NoToolbar = () => (
  <Frame hasDisabledState={false} width={860}>
    <PDFViewer
      src={SAMPLE_PDF}
      title="PDF without toolbar"
      height={500}
      showToolbar={false}
    />
  </Frame>
);
