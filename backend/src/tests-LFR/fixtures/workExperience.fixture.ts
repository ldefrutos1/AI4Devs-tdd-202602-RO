// Contrato de entrada para tests unitarios del modelo WorkExperience.
export type WorkExperienceInput = {
  id?: number;
  company: string;
  position: string;
  description?: string;
  startDate: string | Date;
  endDate?: string | Date;
  candidateId?: number;
};

export type WorkExperienceExpectedData = {
  company: string;
  position: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  candidateId?: number;
};

export type WorkExperienceSuccessCase = {
  caso: string;
  input: WorkExperienceInput;
  expectedCreateData?: Omit<WorkExperienceExpectedData, 'candidateId'> & { candidateId?: number };
  expectedUpdateData?: WorkExperienceExpectedData;
  expectedWhereId?: number;
};

export type WorkExperienceErrorCase = {
  caso: string;
  motivo: string;
  input: WorkExperienceInput;
  operation: 'create' | 'update';
  error: Error;
};

// Builder base para crear escenarios legibles con overrides.
export const buildWorkExperienceInput = (
  overrides: Partial<WorkExperienceInput> = {}
): WorkExperienceInput => ({
  company: 'ACME',
  position: 'Backend Developer',
  description: 'API development',
  startDate: '2022-02-01',
  endDate: '2024-01-01',
  candidateId: 1,
  ...overrides,
});

export const buildWorkExperienceExpectedData = (
  overrides: Partial<WorkExperienceExpectedData> = {}
): WorkExperienceExpectedData => ({
  company: 'ACME',
  position: 'Backend Developer',
  description: 'API development',
  startDate: new Date('2022-02-01'),
  endDate: new Date('2024-01-01'),
  candidateId: 1,
  ...overrides,
});

export const workExperienceCreateInput = buildWorkExperienceInput();
export const workExperienceCreateExpectedData = buildWorkExperienceExpectedData();

export const workExperienceUpdateInput = buildWorkExperienceInput({
  id: 30,
  position: 'Senior Backend Developer',
});

export const workExperienceWithoutCandidateIdInput = buildWorkExperienceInput({
  candidateId: undefined,
});

export const workExperienceWithoutCandidateIdExpectedData = {
  company: 'ACME',
  position: 'Backend Developer',
  description: 'API development',
  startDate: new Date('2022-02-01'),
  endDate: new Date('2024-01-01'),
};

// Casos correctos reutilizables para save() en tests unitarios.
export const workExperienceSuccessCases: WorkExperienceSuccessCase[] = [
  {
    caso: 'create con candidateId',
    input: workExperienceCreateInput,
    expectedCreateData: workExperienceCreateExpectedData,
  },
  {
    caso: 'create sin candidateId',
    input: workExperienceWithoutCandidateIdInput,
    expectedCreateData: workExperienceWithoutCandidateIdExpectedData,
  },
  {
    caso: 'update con id',
    input: workExperienceUpdateInput,
    expectedUpdateData: buildWorkExperienceExpectedData({ position: 'Senior Backend Developer' }),
    expectedWhereId: 30,
  },
];

// Casos de error para verificar propagacion de excepciones de persistencia.
export const workExperienceErrorCases: WorkExperienceErrorCase[] = [
  {
    caso: 'error en create propagado',
    motivo: 'falla de persistencia al crear workExperience',
    input: buildWorkExperienceInput(),
    operation: 'create',
    error: new Error('create failed'),
  },
  {
    caso: 'error en update propagado',
    motivo: 'falla de persistencia al actualizar workExperience',
    input: buildWorkExperienceInput({ id: 99 }),
    operation: 'update',
    error: new Error('update failed'),
  },
];
