import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import request from 'supertest';
import { uploadFile } from '../../application/services/fileUploadService';
import {
  fileUploadAcceptedCases,
  fileUploadRejectedMimeCases,
  type UploadAcceptedCase,
  type UploadRejectedCase,
} from '../fixtures/fileUpload.fixture';

const makeUploadApp = () => {
  const app = express();
  app.post('/upload', uploadFile);
  return app;
};

const uploadsDir = path.resolve(process.cwd(), '../uploads');

describe('fileUploadService (Supertest, multipart en memoria)', () => {
  const app = makeUploadApp();
  const filesToUnlink: string[] = [];

  beforeAll(async () => {
    await fs.mkdir(uploadsDir, { recursive: true });
  });

  afterEach(async () => {
    for (const p of filesToUnlink) {
      await fs.unlink(p).catch(() => undefined);
    }
    filesToUnlink.length = 0;
  });

  it.each<UploadAcceptedCase>(fileUploadAcceptedCases)(
    '200 y JSON con filePath cuando MIME es $caso',
    async ({ filename, contentType, buffer }) => {
      const res = await request(app)
        .post('/upload')
        .attach('file', buffer(), { filename, contentType });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('filePath');
      expect(res.body).toHaveProperty('fileType', contentType);
      if (typeof res.body.filePath === 'string') {
        filesToUnlink.push(res.body.filePath);
      }
    }
  );

  it.each<UploadRejectedCase>(fileUploadRejectedMimeCases)(
    '400 cuando MIME no permitido ($caso)',
    async ({ filename, contentType, buffer }) => {
      const res = await request(app)
        .post('/upload')
        .attach('file', buffer(), { filename, contentType });

      expect(res.status).toBe(400);
      expect(res.body?.error).toBe('Invalid file type, only PDF and DOCX are allowed!');
    }
  );

  it('500 LIMIT_FILE_SIZE cuando el archivo supera 10MB', async () => {
    const size = 10 * 1024 * 1024 + 1;
    const big = Buffer.alloc(size, 0x41);

    const res = await request(app)
      .post('/upload')
      .attach('file', big, { filename: 'big.pdf', contentType: 'application/pdf' });

    expect(res.status).toBe(500);
    expect(String(res.body?.error ?? '')).toMatch(/File too large|LIMIT_FILE_SIZE|too large/i);
  });
});
