import { validateCandidateData } from '../../application/validator';
import { validatorErrorCases, validatorSuccessCases } from '../fixtures/validator.fixture';

describe('validateCandidateData', () => {
  it.each(validatorSuccessCases)('caso valido -> $caso', ({ input }) => {
    expect(() => validateCandidateData(input)).not.toThrow();
  });

  it.each(
    validatorErrorCases.map((row) => ({
      ...row,
      titulo: row.motivo ? `${row.caso} (${row.motivo})` : row.caso,
    }))
  )('caso invalido -> $titulo', ({ input, expectedMessage }) => {
    expect(() => validateCandidateData(input)).toThrow(expectedMessage);
  });
});
