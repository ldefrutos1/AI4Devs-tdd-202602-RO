const mockEducationCreate = jest.fn();
const mockEducationUpdate = jest.fn();

jest.mock('@prisma/client', () => {
  const actual = jest.requireActual('@prisma/client');

  return {
    ...actual,
    PrismaClient: jest.fn().mockImplementation(() => ({
      education: {
        create: mockEducationCreate,
        update: mockEducationUpdate,
      },
    })),
  };
});

import { Education } from '../../domain/models/Education';
import {
  buildEducationInput,
  educationErrorCases,
  educationSuccessCases,
} from '../fixtures/education.fixture';

describe('Education model - unit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each(educationSuccessCases)(
    'save() caso correcto -> $caso',
    async ({ input, expectedCreateData, expectedUpdateData, expectedWhereId }) => {
    mockEducationCreate.mockResolvedValue({ id: 1 });
    mockEducationUpdate.mockResolvedValue({ id: 20 });

    const education = new Education(input);
    await education.save();

    if (expectedWhereId) {
      expect(mockEducationUpdate).toHaveBeenCalledWith({
        where: { id: expectedWhereId },
        data: expectedUpdateData,
      });
      return;
    }

    expect(mockEducationCreate).toHaveBeenCalledWith({
      data: expectedCreateData,
    });
  });

  it.each(educationErrorCases)('save() caso erroneo -> $caso ($motivo)', async ({ input, operation, error }) => {
    if (operation === 'update') {
      mockEducationUpdate.mockRejectedValue(error);
    } else {
      mockEducationCreate.mockRejectedValue(error);
    }

    const education = new Education(input);

    await expect(education.save()).rejects.toThrow(error.message);
  });

  it('constructor convierte startDate y endDate a Date', () => {
    const education = new Education(buildEducationInput());

    expect(education.startDate).toBeInstanceOf(Date);
    expect(education.endDate).toBeInstanceOf(Date);
  });
});
