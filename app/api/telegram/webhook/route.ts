import { NextRequest, NextResponse } from 'next/server';
import { setReactionStatus } from '@/lib/reactionStore';

export const dynamic = 'force-dynamic';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

const ACCEPTED_EMOJIS = new Set(['✅', '👍', '🆗', '👌', '❤️', '🔥']);
const REJECTED_EMOJIS = new Set(['❌', '👎', '🚫', '💔']);

// Receives Telegram updates (reactions, messages, etc.)
export async function POST(req: NextRequest) {
  try {
    const update = await req.json();

    if (update.message_reaction) {
      const { message_id, new_reaction } = update.message_reaction as {
        message_id: number;
        new_reaction: { type: string; emoji?: string }[];
      };

      let status: 'accepted' | 'rejected' | null = null;

      for (const reaction of new_reaction) {
        const emoji = reaction.emoji ?? '';
        if (ACCEPTED_EMOJIS.has(emoji)) {
          status = 'accepted';
          break;
        }
        if (REJECTED_EMOJIS.has(emoji) && status == null) {
          status = 'rejected';
        }
      }

      if (status) {
        setReactionStatus(message_id, status);
        console.log(`Order message ${message_id} → ${status}`);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ ok: false, error: 'Webhook processing failed' }, { status: 500 });
  }
}

// Register webhook with Telegram (call this once after deploy: GET /api/telegram/webhook)
export async function GET() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (!appUrl) {
    return NextResponse.json({ success: false, error: 'NEXT_PUBLIC_APP_URL not set' }, { status: 500 });
  }

  const webhookUrl = `${appUrl}/api/telegram/webhook`;
  const setupUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook`;

  try {
    const res = await fetch(setupUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: webhookUrl,
        allowed_updates: ['message', 'message_reaction'],
      }),
    });
    const data = await res.json();
    return NextResponse.json({ success: data.ok, webhookUrl, telegramResponse: data });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to set webhook' }, { status: 500 });
  }
}
