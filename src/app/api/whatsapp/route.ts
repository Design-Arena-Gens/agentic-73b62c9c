import { NextRequest } from 'next/server';
import { extractIncomingMessage, sendWhatsAppText } from '@/lib/whatsapp';
import { generateReply } from '@/lib/agent';

// GET: Webhook verification (Meta calls this during setup)
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token && challenge) {
    if (token === process.env.WHATSAPP_VERIFY_TOKEN) {
      return new Response(challenge, { status: 200 });
    }
    return new Response('Forbidden', { status: 403 });
  }

  return new Response('OK', { status: 200 });
}

// POST: Incoming message
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const msg = extractIncomingMessage(body);
    if (!msg) {
      return Response.json({ ok: true });
    }

    const reply = generateReply(msg.text);
    await sendWhatsAppText(msg.from, reply.text);

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ ok: true });
  }
}
