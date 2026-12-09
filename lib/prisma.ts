import { PrismaD1 } from '@prisma/adapter-d1';
import { PrismaClient } from '@prisma/client';
import { getCloudflareContext } from '@opennextjs/cloudflare';

// The D1 binding only exists inside a request context on Workers, so the client is
// built lazily and cached per isolate.
let cached: PrismaClient | undefined;

export async function getPrisma() {
  if (!cached) {
    const { env } = await getCloudflareContext({ async: true });
    cached = new PrismaClient({ adapter: new PrismaD1(env.DB) });
  }
  return cached;
}
