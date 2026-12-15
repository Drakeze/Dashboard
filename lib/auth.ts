import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import type { PrismaClient } from '@prisma/client';
import { getPrisma } from '@/lib/prisma';

function createAuth(prisma: PrismaClient) {
  return betterAuth({
    database: prismaAdapter(prisma, { provider: 'sqlite' }),
    emailAndPassword: {
      enabled: true,
    },
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
    databaseHooks: {
      user: {
        create: {
          // Single-admin app: only ADMIN_EMAIL may ever register. Fails closed if it is unset.
          before: async (user) => {
            if (!process.env.ADMIN_EMAIL || user.email !== process.env.ADMIN_EMAIL) return false;
          },
        },
      },
    },
  });
}

let cached: ReturnType<typeof createAuth> | undefined;

export async function getAuth() {
  return (cached ??= createAuth(await getPrisma()));
}
