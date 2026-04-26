// Contrato de entrada para tests unitarios del modelo Resume.
export type ResumeInput = {
  id?: number;
  candidateId: number;
  filePath: string;
  fileType: string;
};

// Builder base para crear escenarios legibles con overrides.
export const buildResumeInput = (overrides: Partial<ResumeInput> = {}): ResumeInput => ({
  candidateId: 1,
  filePath: '/tmp/cv.pdf',
  fileType: 'application/pdf',
  ...overrides,
});

export const resumeCreateInput = buildResumeInput();

export const resumePersistedResult = {
  id: 101,
  candidateId: 1,
  filePath: '/tmp/cv.pdf',
  fileType: 'application/pdf',
  uploadDate: new Date('2026-01-01'),
};

/** Payload esperado en prisma.resume.create (uploadDate se asigna en runtime). */
export const resumeExpectedPrismaCreateData = {
  candidateId: 1,
  filePath: '/tmp/cv.pdf',
  fileType: 'application/pdf',
};

export type ResumeSuccessCase = {
  caso: string;
  kind: 'save' | 'createPayload' | 'createResult';
  input: ResumeInput;
};

// Casos correctos: save sin id, create (payload y resultado).
export const resumeSuccessCases: ResumeSuccessCase[] = [
  { caso: 'save sin id persiste', kind: 'save', input: resumeCreateInput },
  { caso: 'create llama prisma con payload', kind: 'createPayload', input: resumeCreateInput },
  { caso: 'create devuelve instancia persistida', kind: 'createResult', input: resumeCreateInput },
];

export type ResumeErrorCase = {
  caso: string;
  motivo: string;
  input: ResumeInput;
  expectedMessage: string;
};

// Casos erroneos: actualizacion no permitida cuando existe id.
export const resumeErrorCases: ResumeErrorCase[] = [
  {
    caso: 'save con id existente',
    motivo: 'el modelo no permite actualizar curriculum ya persistido',
    input: buildResumeInput({ id: 10 }),
    expectedMessage: 'No se permite la actualización de un currículum existente.',
  },
];
