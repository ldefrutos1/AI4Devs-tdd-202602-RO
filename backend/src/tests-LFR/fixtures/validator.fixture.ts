/**
 * Casos de prueba para validateCandidateData.
 * Para anadir validaciones: amplia buildValidCandidatePayload / helpers y
 * anade filas a validatorSuccessCases o validatorErrorCases (it.each las ejecuta).
 */

export type ValidatorSuccessCase = {
  caso: string;
  input: Record<string, unknown>;
};

export type ValidatorErrorCase = {
  caso: string;
  /** Texto libre para el titulo del test (opcional). */
  motivo?: string;
  input: Record<string, unknown>;
  expectedMessage: string;
};

/** Candidato valido base (sin id). Sin arrays opcionales salvo que se fusionen en el caso. */
export const buildValidCandidatePayload = (
  overrides: Record<string, unknown> = {}
): Record<string, unknown> => ({
  firstName: 'Maria',
  lastName: 'Garcia',
  email: 'maria.garcia@example.com',
  phone: '612345678',
  address: 'Calle Mayor 1',
  ...overrides,
});

export const validEducationRow = () => ({
  institution: 'Universidad Politecnica',
  title: 'Grado en Informatica',
  startDate: '2020-09-01',
  endDate: '2024-06-30',
});

export const validWorkExperienceRow = () => ({
  company: 'Acme Corp',
  position: 'Developer',
  description: 'Backend APIs',
  startDate: '2024-01-01',
});

export const validCvPayload = () => ({
  filePath: '/uploads/cv.pdf',
  fileType: 'application/pdf',
});

/** Casos que no deben lanzar (ampliar aqui nuevos escenarios validos). */
export const validatorSuccessCases: ValidatorSuccessCase[] = [
  {
    caso: 'payload minimo valido sin arrays ni cv',
    input: buildValidCandidatePayload(),
  },
  {
    caso: 'sin telefono ni direccion opcionales',
    input: buildValidCandidatePayload({ phone: undefined, address: undefined }),
  },
  {
    caso: 'con educations workExperiences y cv',
    input: buildValidCandidatePayload({
      educations: [validEducationRow()],
      workExperiences: [validWorkExperienceRow()],
      cv: validCvPayload(),
    }),
  },
  {
    caso: 'cv objeto vacio se ignora',
    input: buildValidCandidatePayload({ cv: {} }),
  },
  {
    caso: 'con id omite todas las validaciones',
    input: { id: 1, firstName: '', email: 'no-es-email' },
  },
];

/** Casos que deben lanzar con mensaje concreto (ampliar aqui nuevos fallos). */
export const validatorErrorCases: ValidatorErrorCase[] = [
  {
    caso: 'firstName demasiado corto',
    motivo: 'regla longitud minima nombre',
    input: buildValidCandidatePayload({ firstName: 'A' }),
    expectedMessage: 'Invalid name',
  },
  {
    caso: 'firstName con caracteres no permitidos',
    input: buildValidCandidatePayload({ firstName: 'Ana123' }),
    expectedMessage: 'Invalid name',
  },
  {
    caso: 'lastName vacio',
    input: buildValidCandidatePayload({ lastName: '' }),
    expectedMessage: 'Invalid name',
  },
  {
    caso: 'email invalido',
    input: buildValidCandidatePayload({ email: 'sin-arroba' }),
    expectedMessage: 'Invalid email',
  },
  {
    caso: 'telefono invalido cuando se envia',
    input: buildValidCandidatePayload({ phone: '123456789' }),
    expectedMessage: 'Invalid phone',
  },
  {
    caso: 'direccion demasiado larga',
    input: buildValidCandidatePayload({ address: 'x'.repeat(101) }),
    expectedMessage: 'Invalid address',
  },
  {
    caso: 'education institution invalida',
    input: buildValidCandidatePayload({
      educations: [{ ...validEducationRow(), institution: '' }],
    }),
    expectedMessage: 'Invalid institution',
  },
  {
    caso: 'education title demasiado largo',
    input: buildValidCandidatePayload({
      educations: [{ ...validEducationRow(), title: 'x'.repeat(101) }],
    }),
    expectedMessage: 'Invalid title',
  },
  {
    caso: 'education startDate invalida',
    input: buildValidCandidatePayload({
      educations: [{ ...validEducationRow(), startDate: '01-01-2020' }],
    }),
    expectedMessage: 'Invalid date',
  },
  {
    caso: 'education endDate invalida si viene',
    input: buildValidCandidatePayload({
      educations: [{ ...validEducationRow(), endDate: 'bad-date' }],
    }),
    expectedMessage: 'Invalid end date',
  },
  {
    caso: 'workExperience company invalida',
    input: buildValidCandidatePayload({
      workExperiences: [{ ...validWorkExperienceRow(), company: '' }],
    }),
    expectedMessage: 'Invalid company',
  },
  {
    caso: 'workExperience position invalida',
    input: buildValidCandidatePayload({
      workExperiences: [{ ...validWorkExperienceRow(), position: '' }],
    }),
    expectedMessage: 'Invalid position',
  },
  {
    caso: 'workExperience description demasiado larga',
    input: buildValidCandidatePayload({
      workExperiences: [{ ...validWorkExperienceRow(), description: 'x'.repeat(201) }],
    }),
    expectedMessage: 'Invalid description',
  },
  {
    caso: 'workExperience startDate invalida',
    input: buildValidCandidatePayload({
      workExperiences: [{ ...validWorkExperienceRow(), startDate: '2024/01/01' }],
    }),
    expectedMessage: 'Invalid date',
  },
  {
    caso: 'cv sin filePath',
    input: buildValidCandidatePayload({ cv: { fileType: 'application/pdf' } }),
    expectedMessage: 'Invalid CV data',
  },
  {
    caso: 'cv sin fileType',
    input: buildValidCandidatePayload({ cv: { filePath: '/a.pdf' } }),
    expectedMessage: 'Invalid CV data',
  },
];
