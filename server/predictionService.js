const basePrices = {
  AAPL: 192.32,
  MSFT: 424.18,
  TSLA: 178.01,
  NVDA: 121.44,
  AMZN: 182.81,
  GOOGL: 174.62,
  META: 466.83,
  NFLX: 651.21
};

function seededNoise(symbol, day) {
  const seed = [...symbol].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return Math.sin(seed * 0.41 + day * 0.73) + Math.cos(seed * 0.13 + day * 0.37);
}

export function buildPriceSeries(symbolInput) {
  const symbol = symbolInput.toUpperCase();
  const start = basePrices[symbol] || 100 + (symbol.charCodeAt(0) % 40);
  const points = [];

  for (let index = 0; index < 45; index += 1) {
    const drift = index * (0.12 + (symbol.length % 4) * 0.03);
    const cyclicalMove = seededNoise(symbol, index) * 2.6;
    const price = Math.max(5, start + drift + cyclicalMove);

    points.push({
      day: index + 1,
      price: Number(price.toFixed(2))
    });
  }

  return points;
}

export function predictTrend(symbolInput) {
  const symbol = symbolInput.toUpperCase();
  const series = buildPriceSeries(symbol);
  const recent = series.slice(-10);
  const first = recent[0].price;
  const last = recent.at(-1).price;
  const momentum = ((last - first) / first) * 100;
  const volatility = recent.reduce((sum, point, index) => {
    if (index === 0) return sum;
    return sum + Math.abs(point.price - recent[index - 1].price);
  }, 0) / recent.length;

  const score = momentum - volatility * 0.12;
  const trend = score > 1.2 ? 'Bullish' : score < -1.2 ? 'Bearish' : 'Sideways';
  const confidence = Math.min(94, Math.max(56, Math.round(64 + Math.abs(score) * 8)));
  const projectedPrice = Number((last * (1 + score / 100)).toFixed(2));

  return {
    symbol,
    trend,
    confidence,
    currentPrice: last,
    projectedPrice,
    momentum: Number(momentum.toFixed(2)),
    volatility: Number(volatility.toFixed(2)),
    series,
    generatedAt: new Date().toISOString()
  };
}
