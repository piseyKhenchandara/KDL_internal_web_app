import { NextRequest, NextResponse } from 'next/server';
import { getReactionStatus, setReactionStatus, getLastOffset, setLastOffset } from '@/lib/reactionStore';

export const dynamic = 'force-dynamic';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ACCEPTED = new Set(['✅', '👍', '🆗', '👌', '❤️', '🔥']);
const REJECTED = new Set(['❌', '👎', '🚫', '💔']);

// Simple in-flight lock to prevent 409 conflicts
let inflight: Promise<number> | null = null;

async function fetchReactions(): Promise<number> {
  // If a call is already in progress, wait for it and return 0
  if (inflight) {
    await inflight;
    return 0;
  }

  inflight = (async () => {
    try {
      const offset = getLastOffset();
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          limit: 100,
          ...(offset > 0 && { offset }),
          allowed_updates: ['message_reaction'],
        }),
      });

      const data = await res.json();
      console.log('[check-reactions] getUpdates raw:', JSON.stringify(data).slice(0, 500));

      if (!data.ok) return 0;

      let maxUpdateId = 0;
      let processed = 0;

      for (const update of data.result) {
        if (update.update_id > maxUpdateId) maxUpdateId = update.update_id;

        if (!update.message_reaction) continue;

        const { message_id, new_reaction } = update.message_reaction as {
          message_id: number;
          new_reaction: { type: string; emoji?: string }[];
        };

        let status: 'accepted' | 'rejected' | null = null;
        for (const r of new_reaction) {
          const emoji = r.emoji ?? '';
          if (ACCEPTED.has(emoji)) { status = 'accepted'; break; }
          if (REJECTED.has(emoji) && status == null) { status = 'rejected'; }
        }

        if (status) {
          setReactionStatus(message_id, status);
          processed++;
          console.log(`[check-reactions] message ${message_id} → ${status}`);
        }
      }

      if (maxUpdateId > 0) setLastOffset(maxUpdateId + 1);
      return processed;
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const messageId = searchParams.get('messageId');
  const debug = searchParams.get('debug') === '1';

  if (!messageId) {
    return NextResponse.json({ error: 'messageId required' }, { status: 400 });
  }

  const id = parseInt(messageId, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: 'messageId must be a number' }, { status: 400 });
  }

  const processed = await fetchReactions();
  const status = getReactionStatus(id);

  if (debug) {
    return NextResponse.json({ success: true, messageId: id, status, processed });
  }

  return NextResponse.json({ success: true, messageId: id, status });
}
