const mockResumeCreate = jest.fn();

jest.mock('@prisma/client', () => {
  const actual = jest.requireActual('@prisma/client');

  return {
    ...actual,
    PrismaClient: jest.fn().mockImplementation(() => ({
      resume: {
        create: mockResumeCreate,
      },
    })),
  };
});

import { Resume } from '../../domain/models/Resume';
import {
  resumeErrorCases,
  resumeExpectedPrismaCreateData,
  resumePersistedResult,
  resumeSuccessCases,
} from '../fixtures/resume.fixture';

describe('Resume model - unit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(resumeSuccessCases)('$caso', async ({ kind, input }) => {
    mockResumeCreate.mockResolvedValue(resumePersistedResult);

    const resume = new Resume(input);

    if (kind === 'save') {
      const result = await resume.save();
      expect(mockResumeCreate).toHaveBeenCalledTimes(1);
      expect(result).toBeInstanceOf(Resume);
      expect(result.id).toBe(101);
      return;
    }

    if (kind === 'createPayload') {
      await resume.create();
      expect(mockResumeCreate).toHaveBeenCalledWith({
        data: {
          ...resumeExpectedPrismaCreateData,
          uploadDate: expect.any(Date),
        },
      });
      return;
    }

    const result = await resume.create();
    expect(result).toBeInstanceOf(Resume);
    expect(result.id).toBe(101);
    expect(result.candidateId).toBe(1);
    expect(result.filePath).toBe('/tmp/cv.pdf');
    expect(result.fileType).toBe('application/pdf');
  });

  it.each(resumeErrorCases)('caso erroneo -> $caso ($motivo)', async ({ input, expectedMessage }) => {
    const resume = new Resume(input);
    await expect(resume.save()).rejects.toThrow(expectedMessage);
  });
});
