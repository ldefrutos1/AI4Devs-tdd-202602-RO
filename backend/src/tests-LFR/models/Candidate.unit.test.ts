const mockCandidateCreate = jest.fn();
const mockCandidateUpdate = jest.fn();
const mockCandidateFindUnique = jest.fn();

jest.mock('@prisma/client', () => {
  const actual = jest.requireActual('@prisma/client');

  return {
    ...actual,
    PrismaClient: jest.fn().mockImplementation(() => ({
      candidate: {
        create: mockCandidateCreate,
        update: mockCandidateUpdate,
        findUnique: mockCandidateFindUnique,
      },
    })),
  };
});

import { Candidate } from '../../domain/models/Candidate';
import { Prisma } from '@prisma/client';
import {
  buildCandidateExpectedData,
  buildCandidateInput,
  candidateCreateWithoutIdCases,
  candidateFindOneExistingResult,
  candidateNestedInput,
  candidateNestedExpectedCreateData,
  candidateUpdateBase,
} from '../fixtures/candidate.fixture';
// Los datos de prueba se centralizan en fixtures/builders para mantener este archivo enfocado en comportamiento.

describe('Candidate model - unit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each(candidateCreateWithoutIdCases)('save() sin id -> $caseName', async ({ input, expectedData }) => {
    mockCandidateCreate.mockResolvedValue({ id: 1, firstName: input.firstName });

    const candidate = new Candidate(input);

    await candidate.save();

    expect(mockCandidateCreate).toHaveBeenCalledTimes(1);
    expect(mockCandidateCreate).toHaveBeenCalledWith({
      data: expectedData,
    });
  });

  it('save() con id llama prisma.candidate.update con where.id', async () => {
    mockCandidateUpdate.mockResolvedValue({ id: 10 });

    const candidate = new Candidate(candidateUpdateBase);

    await candidate.save();

    expect(mockCandidateUpdate).toHaveBeenCalledTimes(1);
    expect(mockCandidateUpdate).toHaveBeenCalledWith({
      where: { id: 10 },
      data: {
        firstName: candidateUpdateBase.firstName,
        lastName: candidateUpdateBase.lastName,
        email: candidateUpdateBase.email,
      },
    });
  });

  it('mapea arrays education/workExperience/resumes al formato nested create', async () => {
    mockCandidateCreate.mockResolvedValue({ id: 1 });

    const candidate = new Candidate(candidateNestedInput);

    await candidate.save();

    expect(mockCandidateCreate).toHaveBeenCalledWith({
      data: candidateNestedExpectedCreateData,
    });
  });

  it('omite campos undefined en candidateData', async () => {
    mockCandidateCreate.mockResolvedValue({ id: 1 });

    const candidate = new Candidate(
      buildCandidateInput({
        phone: undefined,
        address: undefined,
      })
    );

    await candidate.save();

    expect(mockCandidateCreate).toHaveBeenCalledWith({
      data: {
        firstName: buildCandidateExpectedData().firstName,
        lastName: buildCandidateExpectedData().lastName,
        email: buildCandidateExpectedData().email,
      },
    });
  });

  it('en update, error P2025 devuelve mensaje de registro no encontrado', async () => {
    const prismaError = new Error('Record not found') as Error & { code: string };
    prismaError.code = 'P2025';
    mockCandidateUpdate.mockRejectedValue(prismaError);

    const candidate = new Candidate(buildCandidateInput({ id: 999 }));

    await expect(candidate.save()).rejects.toThrow(
      'No se pudo encontrar el registro del candidato con el ID proporcionado.'
    );
  });

  it('error de inicializacion Prisma devuelve mensaje de conexion', async () => {
    const initError = new Prisma.PrismaClientInitializationError('db down', 'test-client');
    mockCandidateCreate.mockRejectedValue(initError);

    const candidate = new Candidate(buildCandidateInput());

    await expect(candidate.save()).rejects.toThrow(
      'No se pudo conectar con la base de datos. Por favor, asegúrese de que el servidor de base de datos esté en ejecución.'
    );
  });

  it('findOne(id) devuelve null si no existe', async () => {
    mockCandidateFindUnique.mockResolvedValue(null);

    const result = await Candidate.findOne(111);

    expect(mockCandidateFindUnique).toHaveBeenCalledWith({ where: { id: 111 } });
    expect(result).toBeNull();
  });

  it('findOne(id) devuelve instancia de Candidate si existe', async () => {
    mockCandidateFindUnique.mockResolvedValue(candidateFindOneExistingResult);

    const result = await Candidate.findOne(7);

    expect(result).toBeInstanceOf(Candidate);
    expect(result?.id).toBe(7);
    expect(result?.email).toBe('ana@example.com');
  });
});
