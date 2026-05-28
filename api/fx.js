export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/USDTWD=X?interval=1d&range=1d`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    const price = data?.chart?.result?.[0]?.meta?.regularMarketPrice;

    if (!price) {
      return res.status(404).json({ error: 'FX rate not found' });
    }

    res.status(200).json({
      pair: 'USDTWD',
      rate: Math.round(price * 100) / 100
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
