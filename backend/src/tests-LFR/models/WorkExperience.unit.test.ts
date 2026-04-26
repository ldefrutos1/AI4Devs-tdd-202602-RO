const mockWorkExperienceCreate = jest.fn();
const mockWorkExperienceUpdate = jest.fn();

jest.mock('@prisma/client', () => {
  const actual = jest.requireActual('@prisma/client');

  return {
    ...actual,
    PrismaClient: jest.fn().mockImplementation(() => ({
      workExperience: {
        create: mockWorkExperienceCreate,
        update: mockWorkExperienceUpdate,
      },
    })),
  };
});

import { WorkExperience } from '../../domain/models/WorkExperience';
import {
  buildWorkExperienceInput,
  workExperienceErrorCases,
  workExperienceSuccessCases,
} from '../fixtures/workExperience.fixture';

describe('WorkExperience model - unit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each(workExperienceSuccessCases)(
    'save() caso correcto -> $caso',
    async ({ input, expectedCreateData, expectedUpdateData, expectedWhereId }) => {
      mockWorkExperienceCreate.mockResolvedValue({ id: 1 });
      mockWorkExperienceUpdate.mockResolvedValue({ id: 30 });

      const workExperience = new WorkExperience(input);
      await workExperience.save();

      if (expectedWhereId) {
        expect(mockWorkExperienceUpdate).toHaveBeenCalledWith({
          where: { id: expectedWhereId },
          data: expectedUpdateData,
        });
        return;
      }

      expect(mockWorkExperienceCreate).toHaveBeenCalledWith({
        data: expectedCreateData,
      });
    }
  );

  it.each(workExperienceErrorCases)(
    'save() caso erroneo -> $caso ($motivo)',
    async ({ input, operation, error }) => {
      if (operation === 'update') {
        mockWorkExperienceUpdate.mockRejectedValue(error);
      } else {
        mockWorkExperienceCreate.mockRejectedValue(error);
      }

      const workExperience = new WorkExperience(input);

      await expect(workExperience.save()).rejects.toThrow(error.message);
    }
  );

  it('constructor convierte startDate y endDate a Date', () => {
    const workExperience = new WorkExperience(buildWorkExperienceInput());

    expect(workExperience.startDate).toBeInstanceOf(Date);
    expect(workExperience.endDate).toBeInstanceOf(Date);
  });
});
