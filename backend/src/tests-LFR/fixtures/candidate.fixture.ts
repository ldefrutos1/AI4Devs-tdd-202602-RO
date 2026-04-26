// Contrato comun para datos de entrada del agregado Candidate en tests unitarios.
export type CandidateInput = {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education: unknown[];
  workExperience: unknown[];
  resumes: unknown[];
};

export type CandidateExpectedData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
};

export type CandidateCreateCase = {
  caseName: string;
  input: CandidateInput;
  expectedData: CandidateExpectedData;
};

// Builders base: centralizan valores validos por defecto y facilitan overrides por escenario.
export const buildCandidateInput = (overrides: Partial<CandidateInput> = {}): CandidateInput => ({
  firstName: 'Ana',
  lastName: 'Lopez',
  email: 'ana@example.com',
  phone: '600123456',
  address: 'Madrid',
  education: [],
  workExperience: [],
  resumes: [],
  ...overrides,
});

export const buildCandidateExpectedData = (
  overrides: Partial<CandidateExpectedData> = {}
): CandidateExpectedData => ({
  firstName: 'Ana',
  lastName: 'Lopez',
  email: 'ana@example.com',
  phone: '600123456',
  address: 'Madrid',
  ...overrides,
});

// Casos parametrizados para save() sin id (alta).
export const candidateCreateWithoutIdCases: CandidateCreateCase[] = [
  {
    caseName: 'alta con telefono y direccion',
    input: buildCandidateInput(),
    expectedData: buildCandidateExpectedData(),
  },
  {
    caseName: 'alta sin telefono',
    input: buildCandidateInput({
      firstName: 'Mario',
      lastName: 'Garcia',
      email: 'mario@example.com',
      phone: undefined,
      address: 'Valencia',
    }),
    expectedData: {
      firstName: 'Mario',
      lastName: 'Garcia',
      email: 'mario@example.com',
      address: 'Valencia',
    },
  },
  {
    caseName: 'alta sin direccion',
    input: buildCandidateInput({
      firstName: 'Lucia',
      lastName: 'Perez',
      email: 'lucia@example.com',
      phone: '611222333',
      address: undefined,
    }),
    expectedData: {
      firstName: 'Lucia',
      lastName: 'Perez',
      email: 'lucia@example.com',
      phone: '611222333',
    },
  },
  {
    caseName: 'alta solo con campos obligatorios',
    input: buildCandidateInput({
      firstName: 'Pablo',
      lastName: 'Santos',
      email: 'pablo@example.com',
      phone: undefined,
      address: undefined,
    }),
    expectedData: {
      firstName: 'Pablo',
      lastName: 'Santos',
      email: 'pablo@example.com',
    },
  },
];

export const candidateUpdateBase = buildCandidateInput({
  id: 10,
  phone: undefined,
  address: undefined,
});

// Entrada con colecciones anidadas para validar el mapeo a nested create de Prisma.
export const candidateNestedInput = buildCandidateInput({
  education: [
    {
      institution: 'UPM',
      title: 'Ing',
      startDate: new Date('2020-01-01'),
      endDate: new Date('2022-01-01'),
    },
  ],
  workExperience: [
    {
      company: 'ACME',
      position: 'Dev',
      description: 'Backend',
      startDate: new Date('2022-02-01'),
      endDate: new Date('2024-01-01'),
    },
  ],
  resumes: [
    {
      filePath: '/tmp/cv.pdf',
      fileType: 'application/pdf',
    },
  ],
});

// Payload esperado exactamente como lo consume prisma.candidate.create(data).
export const candidateNestedExpectedCreateData = {
  ...buildCandidateExpectedData(),
  educations: {
    create: [
      {
        institution: 'UPM',
        title: 'Ing',
        startDate: new Date('2020-01-01'),
        endDate: new Date('2022-01-01'),
      },
    ],
  },
  workExperiences: {
    create: [
      {
        company: 'ACME',
        position: 'Dev',
        description: 'Backend',
        startDate: new Date('2022-02-01'),
        endDate: new Date('2024-01-01'),
      },
    ],
  },
  resumes: {
    create: [
      {
        filePath: '/tmp/cv.pdf',
        fileType: 'application/pdf',
      },
    ],
  },
};

// Resultado tipico de findUnique para validar transformacion a instancia Candidate.
export const candidateFindOneExistingResult = buildCandidateInput({
  id: 7,
});
