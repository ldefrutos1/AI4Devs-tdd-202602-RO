const mockValidateCandidateData = jest.fn();
const mockCandidateSave = jest.fn();
const mockEducationSave = jest.fn();
const mockWorkExperienceSave = jest.fn();
const mockResumeSave = jest.fn();

jest.mock('../../application/validator', () => ({
  validateCandidateData: (...args: unknown[]) => mockValidateCandidateData(...args),
}));

jest.mock('../../domain/models/Candidate', () => ({
  Candidate: jest.fn().mockImplementation(() => ({
    education: [],
    workExperience: [],
    resumes: [],
    save: mockCandidateSave,
  })),
}));

jest.mock('../../domain/models/Education', () => ({
  Education: jest.fn().mockImplementation(() => ({
    candidateId: undefined as number | undefined,
    save: mockEducationSave,
  })),
}));

jest.mock('../../domain/models/WorkExperience', () => ({
  WorkExperience: jest.fn().mockImplementation(() => ({
    candidateId: undefined as number | undefined,
    save: mockWorkExperienceSave,
  })),
}));

jest.mock('../../domain/models/Resume', () => ({
  Resume: jest.fn().mockImplementation(() => ({
    candidateId: undefined as number | undefined,
    save: mockResumeSave,
  })),
}));

import { Candidate } from '../../domain/models/Candidate';
import { Education } from '../../domain/models/Education';
import { WorkExperience } from '../../domain/models/WorkExperience';
import { Resume } from '../../domain/models/Resume';
import { addCandidate } from '../../application/services/candidateService';
import {
  addCandidateErrorCases,
  addCandidateHappyCases,
} from '../fixtures/candidateService.fixture';

describe('candidateService - addCandidate', () => {
  const savedId = 99;

  beforeEach(() => {
    jest.clearAllMocks();
    mockValidateCandidateData.mockImplementation(() => undefined);
    mockCandidateSave.mockResolvedValue({ id: savedId });
    mockEducationSave.mockResolvedValue({});
    mockWorkExperienceSave.mockResolvedValue({});
    mockResumeSave.mockResolvedValue({});
  });

  it.each(addCandidateHappyCases)(
    'flujo feliz -> $caso',
    async ({ data, educationSaves, workSaves, resumeSave }) => {
      const result = await addCandidate(data);

      expect(mockValidateCandidateData).toHaveBeenCalledWith(data);
      expect(Candidate).toHaveBeenCalledWith(data);
      expect(mockCandidateSave).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ id: savedId });

      expect(mockEducationSave).toHaveBeenCalledTimes(educationSaves);
      expect(Education).toHaveBeenCalledTimes(educationSaves);

      expect(mockWorkExperienceSave).toHaveBeenCalledTimes(workSaves);
      expect(WorkExperience).toHaveBeenCalledTimes(workSaves);

      expect(mockResumeSave).toHaveBeenCalledTimes(resumeSave ? 1 : 0);
      expect(Resume).toHaveBeenCalledTimes(resumeSave ? 1 : 0);
    }
  );

  it.each(
    addCandidateErrorCases.map((row) => ({
      ...row,
      titulo: row.motivo ? `${row.caso} (${row.motivo})` : row.caso,
    }))
  )('error -> $titulo', async ({ kind, data, expected }) => {
    if (kind === 'validation') {
      mockValidateCandidateData.mockImplementation(() => {
        throw new Error('Invalid email');
      });
    } else if (kind === 'p2002') {
      const err = new Error('Unique') as Error & { code: string };
      err.code = 'P2002';
      mockCandidateSave.mockRejectedValue(err);
    } else {
      mockCandidateSave.mockRejectedValue(new Error('db connection lost'));
    }

    await expect(addCandidate(data)).rejects.toThrow(expected);

    if (kind === 'validation') {
      expect(mockCandidateSave).not.toHaveBeenCalled();
    }
  });
});
