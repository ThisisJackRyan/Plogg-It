import { createPloggClient } from '@plogg/supabase';
import { NextResponse } from 'next/server';
import { env } from '@/lib/env';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Keep-alive ping for the Supabase project. Free-tier projects auto-pause
 * after ~7 days without requests, so a daily Vercel cron hits this route to
 * register DB activity and prevent the pause. Uses the anon client (no Clerk
 * session on cron requests); any request that reaches PostgREST counts as
 * activity, even if RLS returns no rows.
 */
export async function GET(request: Request) {
  // When CRON_SECRET is set, Vercel Cron sends it as a Bearer token. Reject
  // anything else so the endpoint can't be spammed publicly. If unset, allow.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const supabase = createPloggClient({
    url: env.SUPABASE_URL,
    anonKey: env.SUPABASE_ANON_KEY,
  });

  const { error } = await supabase.from('hotspots').select('id').limit(1);

  if (error) {
    return NextResponse.json(
      { ok: false, error: error.message, code: error.code },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, pingedAt: new Date().toISOString() });
}
