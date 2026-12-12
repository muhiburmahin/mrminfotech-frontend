import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

const API_BASE_URL =
  process.env.INTERNAL_API_URL?.replace(/\/$/, '') ||
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ||
  'http://localhost:5000/api/v1';

const ALL_TAGS = [
  'homepage',
  'site-settings',
  'company',
  'products',
  'services',
  'projects',
  'case-studies',
  'blog',
  'team',
  'testimonials',
  'faqs',
  'careers',
  'navigation',
] as const;

async function isAuthorized(req: NextRequest): Promise<boolean> {
  // 1. Optional shared secret for webhook/CI revalidation
  const secret = process.env.REVALIDATE_SECRET;
  const providedSecret = req.headers.get('x-revalidate-secret');
  if (secret && providedSecret && providedSecret === secret) {
    return true;
  }

  // 2. Verify active Admin session cookie or Bearer token against backend /auth/me
  const cookieHeader = req.headers.get('cookie') || '';
  const authHeader = req.headers.get('authorization') || '';
  if (!cookieHeader && !authHeader) return false;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAuthorized(req))) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized cache revalidation request' },
      { status: 401 },
    );
  }

  try {
    const body = await req.json().catch(() => ({} as { tags?: string[]; paths?: string[] }));
    const tags = Array.isArray(body?.tags) && body.tags.length > 0 ? body.tags : [...ALL_TAGS];

    for (const tag of tags) {
      revalidateTag(tag, 'max');
    }

    const paths = Array.isArray(body?.paths) && body.paths.length > 0
      ? body.paths
      : [
          '/',
          '/about',
          '/services',
          '/services/[slug]',
          '/products',
          '/products/[slug]',
          '/projects',
          '/projects/[slug]',
          '/blog',
          '/blog/[slug]',
          '/team',
          '/careers',
          '/careers/[slug]',
          '/contact',
          '/start-project',
        ];

    revalidatePath('/', 'layout');
    for (const p of paths) {
      revalidatePath(p, p.includes('[') ? 'page' : undefined);
    }

    return NextResponse.json({
      success: true,
      revalidatedTags: tags,
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
