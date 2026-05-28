# Asset Dashboard Proxy

股價與匯率查詢後端，供個人資產儀表板使用。

## API

### 查詢股價
```
GET /api/quote?symbol=2330.TW
GET /api/quote?symbol=AAPL
```

回傳：
```json
{
  "symbol": "2330.TW",
  "price": 980.0,
  "currency": "TWD",
  "exchange": "TAI",
  "previousClose": 975.0,
  "change": 5.0,
  "changePct": "0.51"
}
```

### 查詢 USD/TWD 匯率
```
GET /api/fx
```

回傳：
```json
{
  "pair": "USDTWD",
  "rate": 32.15
}
```
