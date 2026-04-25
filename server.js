const express = require('express');
const app = express();
app.use(express.json());

const TELEGRAM_TOKEN = '8713888809:AAGI1sed9X2czD-5Qc56XrXDWvRk9WJhQ4g';
const CHAT_ID = '1001054950';

app.post('/webhook', async (req, res) => {
  const data = req.body;
  
  const signal = data.signal || '';
  const price = data.price || '';
  const ticker = data.ticker || '';
  const time = data.time || '';

  let emoji = signal.includes('LONG') ? '🟢' : '🔴';
  
  const msg = `${emoji} *${signal}*\n📍 Ticker: ${ticker}\n💰 Price: ${price}\n⏰ Time: ${time}`;

  await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: msg,
      parse_mode: 'Markdown'
    })
  });

  res.json({ status: 'ok' });
});

app.listen(3000, () => console.log('Server running'));