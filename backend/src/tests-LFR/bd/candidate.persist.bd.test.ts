import path from 'node:path';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { Candidate } from '../../domain/models/Candidate';
import { candidateAltaBdCases, candidateUpdateBdCases } from './candidate.persist.fixture';
import { deleteCandidateCascade } from './prismaCleanup';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const prisma = new PrismaClient();
const candidateIdsCreated: number[] = [];

async function cleanupTrackedCandidates(): Promise<void> {
  const ids = [...candidateIdsCreated];
  candidateIdsCreated.length = 0;
  for (const id of ids) {
    await deleteCandidateCascade(prisma, id);
  }
}

const runBd = Boolean(process.env.DATABASE_URL);

(runBd ? describe : describe.skip)('Candidate persistencia en BD', () => {
  afterEach(async () => {
    await cleanupTrackedCandidates();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it.each(candidateAltaBdCases)(
    'alta BD -> $label',
    async (row) => {
      const candidate = new Candidate({
        firstName: row.firstName,
        lastName: row.lastName,
        email: row.email,
        phone: row.phone,
        address: row.address,
        education: [],
        workExperience: [],
        resumes: [],
      });

      const saved = await candidate.save();
      expect(saved).toHaveProperty('id');
      const id = (saved as { id: number }).id;
      candidateIdsCreated.push(id);

      const fromDb = await prisma.candidate.findUnique({ where: { id } });
      expect(fromDb).not.toBeNull();
      expect(fromDb?.firstName).toBe(row.firstName);
      expect(fromDb?.lastName).toBe(row.lastName);
      expect(fromDb?.email).toBe(row.email);
      expect(fromDb?.phone ?? null).toBe(row.phone ?? null);
      expect(fromDb?.address ?? null).toBe(row.address ?? null);
    }
  );

  it.each(candidateUpdateBdCases)(
    'actualizacion BD -> $label',
    async (row) => {
      const create = new Candidate({
        firstName: row.initial.firstName,
        lastName: row.initial.lastName,
        email: row.initial.email,
        phone: row.initial.phone,
        address: row.initial.address,
        education: [],
        workExperience: [],
        resumes: [],
      });

      const created = await create.save();
      const id = (created as { id: number }).id;
      candidateIdsCreated.push(id);

      const toUpdate = new Candidate({
        id,
        firstName: row.patch.firstName ?? row.initial.firstName,
        lastName: row.initial.lastName,
        email: row.initial.email,
        phone: row.patch.phone ?? row.initial.phone,
        address: row.patch.address ?? row.initial.address,
        education: [],
        workExperience: [],
        resumes: [],
      });

      await toUpdate.save();

      const fromDb = await prisma.candidate.findUnique({ where: { id } });
      expect(fromDb?.firstName).toBe(row.expect.firstName ?? row.initial.firstName);
      expect(fromDb?.lastName).toBe(row.initial.lastName);
      expect(fromDb?.email).toBe(row.initial.email);
      if (row.expect.phone !== undefined) {
        expect(fromDb?.phone).toBe(row.expect.phone);
      }
      if (row.expect.address !== undefined) {
        expect(fromDb?.address).toBe(row.expect.address);
      }
    }
  );
});
