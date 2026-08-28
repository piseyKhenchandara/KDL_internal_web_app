import { NextRequest, NextResponse } from 'next/server';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = '-5085838331';

export async function POST(req: NextRequest) {
  try {
    const { outletName, orderCode, regularItems, ringpullItems, totalCases, totalRingpull, role } = await req.json();

    // Build message
    const lines: string[] = [];
    lines.push(` ការកម្មង់ថ្មី-${role === 'depot' ? 'ដេប៉ូ' : 'ស្លេ'}`);
    lines.push(` ${outletName || '—'} (${orderCode})`);
    lines.push('');

    if (regularItems && regularItems.length > 0) {
      lines.push(' ការកម្មង់ធម្មតា:');
      regularItems.forEach((item: { name: string; qty: number; freeQty?: number }) => {
        lines.push(`  • ${item.name}: ${item.qty} កេស${item.freeQty ? ` (+${item.freeQty} ថែម)` : ''}`);
      });
      lines.push('');
    }

    if (ringpullItems && ringpullItems.length > 0) {
      lines.push(' ដូរក្រវិល:');
      ringpullItems.forEach((item: { name: string; qty: number }) => {
        lines.push(`  • ${item.name}: ${item.qty}`);
      });
      lines.push('');
    }

    lines.push(` សរុប: ${totalCases} កេស${totalRingpull > 0 ? ` + ${totalRingpull} កង់` : ''}`);
    lines.push(` ${new Date().toLocaleString('km-KH')}`);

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
