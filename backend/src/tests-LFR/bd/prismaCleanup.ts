import { PrismaClient } from '@prisma/client';

/** Borra hijos y candidato en orden seguro por FKs del schema. */
export async function deleteCandidateCascade(prisma: PrismaClient, candidateId: number): Promise<void> {
  await prisma.resume.deleteMany({ where: { candidateId } });
  await prisma.workExperience.deleteMany({ where: { candidateId } });
  await prisma.education.deleteMany({ where: { candidateId } });
  await prisma.candidate.deleteMany({ where: { id: candidateId } });
}
