import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth } from '@/lib/auth';

/** Session if the caller is the single admin, else null. Shared by pages and API routes. */
export async function getAdminSession() {
  const session = await (await getAuth()).api.getSession({ headers: await headers() });
  return session && session.user.email === process.env.ADMIN_EMAIL ? session : null;
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect('/login');
  return session;
}
