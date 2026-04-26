// Contrato de entrada para tests unitarios del modelo Education.
export type EducationInput = {
  id?: number;
  institution: string;
  title: string;
  startDate: string | Date;
  endDate?: string | Date;
  candidateId?: number;
};

export type EducationExpectedData = {
  institution: string;
  title: string;
  startDate: Date;
  endDate?: Date;
  candidateId?: number;
};

export type EducationSuccessCase = {
  caso: string;
  input: EducationInput;
  expectedCreateData?: Omit<EducationExpectedData, 'candidateId'> & { candidateId?: number };
  expectedUpdateData?: EducationExpectedData;
  expectedWhereId?: number;
};

export type EducationErrorCase = {
  caso: string;
  motivo: string;
  input: EducationInput;
  operation: 'create' | 'update';
  error: Error;
};

// Builder base para crear escenarios legibles con overrides.
export const buildEducationInput = (overrides: Partial<EducationInput> = {}): EducationInput => ({
  institution: 'UPM',
  title: 'Ingenieria Informatica',
  startDate: '2020-01-01',
  endDate: '2024-01-01',
  candidateId: 1,
  ...overrides,
});

export const buildEducationExpectedData = (
  overrides: Partial<EducationExpectedData> = {}
): EducationExpectedData => ({
  institution: 'UPM',
  title: 'Ingenieria Informatica',
  startDate: new Date('2020-01-01'),
  endDate: new Date('2024-01-01'),
  candidateId: 1,
  ...overrides,
});

export const educationCreateInput = buildEducationInput();
export const educationCreateExpectedData = buildEducationExpectedData();

export const educationUpdateInput = buildEducationInput({
  id: 20,
  title: 'Master en IA',
});

export const educationWithoutCandidateIdInput = buildEducationInput({
  candidateId: undefined,
});

export const educationWithoutCandidateIdExpectedData = {
  institution: 'UPM',
  title: 'Ingenieria Informatica',
  startDate: new Date('2020-01-01'),
  endDate: new Date('2024-01-01'),
};

// Casos correctos reutilizables para save() en tests unitarios.
export const educationSuccessCases: EducationSuccessCase[] = [
  {
    caso: 'create con candidateId',
    input: buildEducationInput(),
    expectedCreateData: buildEducationExpectedData(),
  },
  {
    caso: 'create sin candidateId',
    input: educationWithoutCandidateIdInput,
    expectedCreateData: educationWithoutCandidateIdExpectedData,
  },
  {
    caso: 'update con id',
    input: educationUpdateInput,
    expectedUpdateData: buildEducationExpectedData({ title: 'Master en IA' }),
    expectedWhereId: 20,
  },
];

// Casos de error para verificar propagacion de excepciones de persistencia.
export const educationErrorCases: EducationErrorCase[] = [
  {
    caso: 'error en create propagado',
    motivo: 'falla de persistencia al crear education',
    input: buildEducationInput(),
    operation: 'create',
    error: new Error('create failed'),
  },
  {
    caso: 'error en update propagado',
    motivo: 'falla de persistencia al actualizar education',
    input: buildEducationInput({ id: 99 }),
    operation: 'update',
    error: new Error('update failed'),
  },
];
