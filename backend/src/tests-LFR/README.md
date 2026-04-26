# Backend Tests (Jest)

Carpeta principal de tests: `backend/src/tests-LFR`.

## Comandos utiles

Desde `backend/`:

- Ejecutar todos los tests:
  - `npm test`
- Ejecutar en modo watch:
  - `npm run test:watch`
- Ejecutar con cobertura:
  - `npm run test:coverage`
- Ejecutar para CI (no interactivo):
  - `npm run test:ci`
- Ejecutar un test especifico (ejemplo):
  - `npm test -- src/tests-LFR/models/Candidate.unit.test.ts`

## Nota Supertest (fileUploadService)

- Se construye multipart con `Buffer` en memoria (sin ficheros de fixture reales en el repo).
- Multer con `diskStorage` escribe en `../uploads/` cuando la subida es valida.
- El test elimina el `filePath` devuelto al finalizar cada caso exitoso.
- Comando:
  - `npm test -- src/tests-LFR/services/fileUploadService.unit.test.ts`
