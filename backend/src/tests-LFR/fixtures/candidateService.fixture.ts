/**
 * Datos y tablas para probar addCandidate (candidateService).
 * Nuevos flujos: anade builders aqui y filas en addCandidateHappyCases / addCandidateErrorCases.
 */

export const buildMinimalCandidateData = (overrides: Record<string, unknown> = {}) => ({
  firstName: 'Ana',
  lastName: 'Lopez',
  email: 'ana.servicio@test.local',
  phone: '612345678',
  address: 'Calle Uno',
  ...overrides,
});

export type AddCandidateHappyCase = {
  caso: string;
  data: Record<string, unknown>;
  /** Numero esperado de llamadas a Education.save */
  educationSaves: number;
  /** Numero esperado de llamadas a WorkExperience.save */
  workSaves: number;
  /** Si se debe llamar a Resume.save */
  resumeSave: boolean;
};

export const addCandidateHappyCases: AddCandidateHappyCase[] = [
  {
    caso: 'solo candidato sin colecciones',
    data: buildMinimalCandidateData(),
    educationSaves: 0,
    workSaves: 0,
    resumeSave: false,
  },
  {
    caso: 'con educations',
    data: buildMinimalCandidateData({
      educations: [
        { institution: 'UPM', title: 'Grado', startDate: '2020-09-01' },
        { institution: 'UB', title: 'Master', startDate: '2022-09-01', endDate: '2024-06-01' },
      ],
    }),
    educationSaves: 2,
    workSaves: 0,
    resumeSave: false,
  },
  {
    caso: 'con workExperiences',
    data: buildMinimalCandidateData({
      workExperiences: [
        {
          company: 'ACME',
          position: 'Dev',
          description: 'APIs',
          startDate: '2023-01-01',
          endDate: '2024-01-01',
        },
      ],
    }),
    educationSaves: 0,
    workSaves: 1,
    resumeSave: false,
  },
  {
    caso: 'con cv',
    data: buildMinimalCandidateData({
      cv: { filePath: '/tmp/cv.pdf', fileType: 'application/pdf' },
    }),
    educationSaves: 0,
    workSaves: 0,
    resumeSave: true,
  },
];

export type AddCandidateErrorKind = 'validation' | 'p2002' | 'generic';

export type AddCandidateErrorCase = {
  caso: string;
  motivo?: string;
  kind: AddCandidateErrorKind;
  data: Record<string, unknown>;
  expected: string | RegExp;
};

export const addCandidateErrorCases: AddCandidateErrorCase[] = [
  {
    caso: 'fallo validacion',
    motivo: 'validateCandidateData lanza antes de persistir',
    kind: 'validation',
    data: buildMinimalCandidateData(),
    expected: /Invalid email|Error/,
  },
  {
    caso: 'email duplicado',
    motivo: 'Prisma P2002 en candidate.save',
    kind: 'p2002',
    data: buildMinimalCandidateData(),
    expected: 'The email already exists in the database',
  },
  {
    caso: 'error inesperado en save',
    motivo: 'se propaga tal cual si no es P2002',
    kind: 'generic',
    data: buildMinimalCandidateData(),
    expected: 'db connection lost',
  },
];
