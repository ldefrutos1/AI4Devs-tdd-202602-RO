/** Contenido minimo en buffer (no hace falta PDF real; el filtro usa el MIME del multipart). */
export const uploadBodyPdf = () => Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');

export const uploadBodyDocx = () => Buffer.from('PK\x03\x04fake-docx-bytes');

export type UploadAcceptedCase = {
  caso: string;
  filename: string;
  contentType: string;
  buffer: () => Buffer;
};

export const fileUploadAcceptedCases: UploadAcceptedCase[] = [
  {
    caso: 'application/pdf',
    filename: 'cv.pdf',
    contentType: 'application/pdf',
    buffer: uploadBodyPdf,
  },
  {
    caso: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    filename: 'cv.docx',
    contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    buffer: uploadBodyDocx,
  },
];

export type UploadRejectedCase = {
  caso: string;
  filename: string;
  contentType: string;
  buffer: () => Buffer;
};

export const fileUploadRejectedMimeCases: UploadRejectedCase[] = [
  {
    caso: 'image/png',
    filename: 'foto.png',
    contentType: 'image/png',
    buffer: () => Buffer.from([0x89, 0x50, 0x4e, 0x47]),
  },
  {
    caso: 'application/octet-stream',
    filename: 'bin.bin',
    contentType: 'application/octet-stream',
    buffer: () => Buffer.from('exe'),
  },
];
