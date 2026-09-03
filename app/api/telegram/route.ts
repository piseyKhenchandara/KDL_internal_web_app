import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = '-1003899035583';

export async function POST(req: NextRequest) {
  try {
    const { orderId, outletName, orderCode, regularItems, ringpullItems, totalCases, totalRingpull, role, saleName } = await req.json();

    // Build message matching the real group template format
    const lines: string[] = [];

    // Person name (who is ordering)
    const personName = role === 'depot' ? 'បងសុភាព' : (saleName || '—');
    lines.push(personName);

    // Order type label
    lines.push('Order ថែម');

    // For sale: show outlet/shop name + sale rep underneath
    if (role !== 'depot' && outletName) {
      lines.push(outletName);
      if (saleName) {
        lines.push(`(${saleName})`);
      }
    }

    // Regular items (water/beverage cases)
    if (regularItems && regularItems.length > 0) {
      regularItems.forEach((item: { name: string; qty: number; freeQty?: number }) => {
        lines.push(`ដូរ ${item.name} ${item.qty}${item.freeQty ? ` (+${item.freeQty} ថែម)` : ''}`);
      });
    }

    // Ringpull items
    if (ringpullItems && ringpullItems.length > 0) {
      ringpullItems.forEach((item: { name: string; qty: number }) => {
        lines.push(`ដូរ ${item.name} ${item.qty}`);
      });
    }

    lines.push('');
    lines.push(`#${orderId}`);

    const message = lines.join('\n');

    // Send to Telegram
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();

    if (!data.ok) {
      return NextResponse.json({ success: false, error: data.description }, { status: 400 });
    }

    return NextResponse.json({ success: true, messageId: data.result.message_id });
  } catch (error) {
    console.error('Telegram error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send message' }, { status: 500 });
  }
}

// Webhook to receive Telegram reactions (emojis)
export async function GET(req: NextRequest) {
  // This endpoint can be used to set up the webhook or check status
  return NextResponse.json({
    message: 'Telegram webhook endpoint. Use POST to receive updates.',
    webhookUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/telegram/webhook`
  });
}
