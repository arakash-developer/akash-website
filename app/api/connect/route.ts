import { NextRequest, NextResponse } from 'next/server';
import { connections } from '../../../lib/mongo';

// Lets the phone find "its" PC without pasting a link: the PC (signed in with a Google
// account) posts its LAN address here every so often; the phone (signed in with the same
// account) reads it back. The real security is still the ?key= in the link itself -- this
// is just a directory, the same way the old "paste the link" step was.
const STALE_MS = 5 * 60 * 1000;

export async function POST(req: NextRequest) {
  let body: any;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const email = String(body?.email || '').trim().toLowerCase();
  const link = String(body?.link || '').trim();
  if (!email || !/^https?:\/\/.+\?.*key=/.test(link)) {
    return NextResponse.json({ error: 'email and link are required' }, { status: 400 });
  }
  const col = await connections();
  await col.updateOne({ email }, { $set: { email, link, updatedAt: new Date() } }, { upsert: true });
  return NextResponse.json({ ok: true });
}

export async function GET(req: NextRequest) {
  const email = (req.nextUrl.searchParams.get('email') || '').trim().toLowerCase();
  if (!email) return NextResponse.json({ error: 'email is required' }, { status: 400 });
  const col = await connections();
  const doc = await col.findOne({ email });
  if (!doc || Date.now() - new Date(doc.updatedAt).getTime() > STALE_MS) {
    return NextResponse.json({ link: null });
  }
  return NextResponse.json({ link: doc.link });
}
