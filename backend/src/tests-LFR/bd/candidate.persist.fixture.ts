/** Fila de alta: datos minimos + email unico por ejecucion. */
export type CandidateAltaRow = {
  label: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
};

/** Fila de actualizacion: alta inicial + cambios a aplicar y comprobacion esperada. */
export type CandidateUpdateRow = {
  label: string;
  initial: Omit<CandidateAltaRow, 'label'>;
  patch: Partial<Pick<CandidateAltaRow, 'firstName' | 'lastName' | 'phone' | 'address'>>;
  expect: Partial<Pick<CandidateAltaRow, 'firstName' | 'lastName' | 'phone' | 'address'>>;
};

function runId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/** Batch de altas: cada test recibe este array y procesa todas las filas. */
export function buildCandidateAltaBatch(): CandidateAltaRow[] {
  const id = runId();
  return [
    {
      label: 'solo obligatorios',
      firstName: 'Pepe',
      lastName: 'Alta',
      email: `bd_alta_min_${id}@test.local`,
    },
    {
      label: 'con telefono y direccion',
      firstName: 'Luis',
      lastName: 'Alta',
      email: `bd_alta_full_${id}@test.local`,
      phone: '600111222',
      address: 'Calle Test 1',
    },
  ];
}

/** Batch de actualizaciones: cada fila crea un candidato y luego lo modifica. */
export function buildCandidateUpdateBatch(): CandidateUpdateRow[] {
  const id = runId();
  return [
    {
      label: 'actualiza telefono',
      initial: {
        firstName: 'Ana',
        lastName: 'Upd',
        email: `bd_upd_phone_${id}@test.local`,
        phone: '611000000',
      },
      patch: { phone: '622333444' },
      expect: { phone: '622333444' },
    },
    {
      label: 'actualiza nombre y direccion',
      initial: {
        firstName: 'Mario',
        lastName: 'Upd',
        email: `bd_upd_name_${id}@test.local`,
        address: 'Madrid',
      },
      patch: { firstName: 'Mario2', address: 'Barcelona' },
      expect: { firstName: 'Mario2', address: 'Barcelona' },
    },
  ];
}

/** Tablas para it.each: un runId por carga de modulo (emails unicos en la suite). */
export const candidateAltaBdCases = buildCandidateAltaBatch();
export const candidateUpdateBdCases = buildCandidateUpdateBatch();
