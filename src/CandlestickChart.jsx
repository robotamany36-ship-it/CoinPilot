
import { useEffect, useRef, useState } from 'react'
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  ColorType
} from 'lightweight-charts'

let exchangeInfoPromise = null

const usdtRateCache = new Map()
const RATE_CACHE_TIME = 60 * 1000
const CANDLE_LIMIT = 500
const VISIBLE_CANDLES = 100

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}

async function getExchangeInfo() {
  if (!exchangeInfoPromise) {
    exchangeInfoPromise = fetchJson(
      'https://data-api.binance.vision/api/v3/exchangeInfo'
    ).catch((error) => {
      exchangeInfoPromise = null
      throw error
    })
  }

  return exchangeInfoPromise
}

async function getUsdtToCurrencyRate(currency) {
  const targetCurrency = currency.toLowerCase()
  const cached = usdtRateCache.get(targetCurrency)

  if (cached && Date.now() < cached.expiresAt) {
    return cached.promise
  }

  const promise = (async () => {
    const apiKey = import.meta.env.VITE_COINGECKO_API_KEY
    const headers = {}

    if (apiKey) {
      headers['x-cg-demo-api-key'] = apiKey
    }

    const params = new URLSearchParams({
      ids: 'tether',
      vs_currencies: targetCurrency
    })

    const data = await fetchJson(
      `https://api.coingecko.com/api/v3/simple/price?${params}`,
      { headers }
    )

    const rate = Number(data?.tether?.[targetCurrency])

    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error('Invalid USDT conversion rate.')
    }

    return rate
  })().catch((error) => {
    usdtRateCache.delete(targetCurrency)
    throw error
  })

  usdtRateCache.set(targetCurrency, {
    promise,
    expiresAt: Date.now() + RATE_CACHE_TIME
  })

  return promise
}

function getIntervalSettings(interval) {
  const settings = {
    '1m': {
      binance: '1m',
      bybit: '1',
      okx: '1m',
      kucoin: '1min'
    },
    '5m': {
      binance: '5m',
      bybit: '5',
      okx: '5m',
      kucoin: '5min'
    },
    '15m': {
      binance: '15m',
      bybit: '15',
      okx: '15m',
      kucoin: '15min'
    },
    '30m': {
      binance: '30m',
      bybit: '30',
      okx: '30m',
      kucoin: '30min'
    },
    '1h': {
      binance: '1h',
      bybit: '60',
      okx: '1H',
      kucoin: '1hour'
    },
    '4h': {
      binance: '4h',
      bybit: '240',
      okx: '4H',
      kucoin: '4hour'
    },
    '1d': {
      binance: '1d',
      bybit: 'D',
      okx: '1D',
      kucoin: '1day'
    },
    '1w': {
      binance: '1w',
      bybit: 'W',
      okx: '1W',
      kucoin: '1week'
    },
    '1M': {
      binance: '1M',
      bybit: 'M',
      okx: '1M',
      kucoin: '1month'
    }
  }

  return settings[interval] || settings['1h']
}

function validateCandle(candle) {
  const { time, open, high, low, close } = candle

  return (
    Number.isFinite(time) &&
    Number.isFinite(open) &&
    Number.isFinite(high) &&
    Number.isFinite(low) &&
    Number.isFinite(close) &&
    time > 0 &&
    open > 0 &&
    high > 0 &&
    low > 0 &&
    close > 0 &&
    high >= Math.max(open, close, low) &&
    low <= Math.min(open, close, high)
  )
}

function normalizeCandles(rows, provider, multiplier = 1) {
  if (!Array.isArray(rows)) {
    throw new Error('Invalid candle response.')
  }

  const unique = new Map()

  for (const row of rows) {
    if (!Array.isArray(row)) continue

    let time
    let open
    let high
    let low
    let close
    let volume

    if (
      provider === 'Binance' ||
      provider === 'Bybit' ||
      provider === 'OKX'
    ) {
      time = Number(row[0]) / 1000
      open = Number(row[1])
      high = Number(row[2])
      low = Number(row[3])
      close = Number(row[4])
      volume = Number(row[5])
    } else if (provider === 'KuCoin') {
      time = Number(row[0])
      open = Number(row[1])
      close = Number(row[2])
      high = Number(row[3])
      low = Number(row[4])
      volume = Number(row[5])
    } else {
      continue
    }

    const candle = {
      time: Math.floor(time),
      open: open * multiplier,
      high: high * multiplier,
      low: low * multiplier,
      close: close * multiplier
    }

    if (
      !validateCandle(candle) ||
      !Number.isFinite(volume) ||
      volume < 0
    ) {
      continue
    }

    unique.set(candle.time, {
      candle,
      volume,
      isUp: close >= open
    })
  }

  const sorted = [...unique.values()].sort(
    (a, b) => a.candle.time - b.candle.time
  )

  if (sorted.length === 0) {
    throw new Error('No valid candles were returned.')
  }

  return {
    candles: sorted.map((item) => item.candle),
    volumes: sorted.map((item) => ({
      time: item.candle.time,
      value: item.volume,
      color: item.isUp
        ? 'rgba(34, 197, 94, 0.45)'
        : 'rgba(239, 68, 68, 0.45)'
    }))
  }
}

async function getBinanceCandles(symbol, quote, interval) {
  const info = await getExchangeInfo()

  const tradingPair = info.symbols.find((item) => (
    item.baseAsset === symbol &&
    item.quoteAsset === quote &&
    item.status === 'TRADING' &&
    item.isSpotTradingAllowed
  ))

  if (!tradingPair) {
    throw new Error(`No ${symbol}/${quote} pair.`)
  }

  const params = new URLSearchParams({
    symbol: tradingPair.symbol,
    interval: getIntervalSettings(interval).binance,
    limit: String(CANDLE_LIMIT)
  })

  const data = await fetchJson(
    `https://data-api.binance.vision/api/v3/klines?${params}`
  )

  return {
    ...normalizeCandles(data, 'Binance'),
    provider: 'Binance',
    pair: tradingPair.symbol
  }
}

async function getBybitCandles(symbol, quote, interval) {
  const pair = `${symbol}${quote}`

  const params = new URLSearchParams({
    category: 'spot',
    symbol: pair,
    interval: getIntervalSettings(interval).bybit,
    limit: String(CANDLE_LIMIT)
  })

  const result = await fetchJson(
    `https://api.bybit.com/v5/market/kline?${params}`
  )

  if (result.retCode !== 0 || !result.result?.list?.length) {
    throw new Error(result.retMsg || `No ${pair} pair.`)
  }

  return {
    ...normalizeCandles(result.result.list, 'Bybit'),
    provider: 'Bybit',
    pair
  }
}

async function getOkxCandles(symbol, quote, interval) {
  const pair = `${symbol}-${quote}`

  const params = new URLSearchParams({
    instId: pair,
    bar: getIntervalSettings(interval).okx,
    limit: '300'
  })

  const result = await fetchJson(
    `https://www.okx.com/api/v5/market/candles?${params}`
  )

  if (result.code !== '0' || !result.data?.length) {
    throw new Error(result.msg || `No ${pair} pair.`)
  }

  return {
    ...normalizeCandles(result.data, 'OKX'),
    provider: 'OKX',
    pair
  }
}

async function getKucoinCandles(symbol, quote, interval) {
  const pair = `${symbol}-${quote}`

  const params = new URLSearchParams({
    symbol: pair,
    type: getIntervalSettings(interval).kucoin
  })

  const result = await fetchJson(
    `https://api.kucoin.com/api/v1/market/candles?${params}`
  )

  if (result.code !== '200000' || !result.data?.length) {
    throw new Error(result.msg || `No ${pair} pair.`)
  }

  return {
    ...normalizeCandles(result.data, 'KuCoin'),
    provider: 'KuCoin',
    pair
  }
}

// CoinGecko does not guarantee minute-level OHLC data.
// We only use its 4-hour data for 4h and 1d charts.
function aggregateCandles(candles, intervalSeconds) {
  const groups = new Map()

  for (const candle of candles) {
    const bucket = Math.floor(
      candle.time / intervalSeconds
    ) * intervalSeconds

    const existing = groups.get(bucket)

    if (!existing) {
      groups.set(bucket, {
        time: bucket,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close
      })
    } else {
      existing.high = Math.max(existing.high, candle.high)
      existing.low = Math.min(existing.low, candle.low)
      existing.close = candle.close
    }
  }

  return [...groups.values()].sort(
    (a, b) => a.time - b.time
  )
}

async function getCoinGeckoCandles(coin, currency, interval) {
  if (!coin) {
    throw new Error('CoinGecko coin ID is unavailable.')
  }

  if (
    interval !== '4h' &&
    interval !== '1d'
  ) {
    throw new Error(
      `CoinGecko does not provide reliable ${interval} candles.`
    )
  }

  const apiKey = import.meta.env.VITE_COINGECKO_API_KEY
  const headers = {}

  if (apiKey) {
    headers['x-cg-demo-api-key'] = apiKey
  }

  const params = new URLSearchParams({
    vs_currency: currency.toLowerCase(),
    days: '30'
  })

  const rows = await fetchJson(
    `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(coin)}/ohlc?${params}`,
    { headers }
  )

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('CoinGecko has no historical candle data.')
  }

  const rawCandles = rows.map((row) => ({
    time: Math.floor(Number(row[0]) / 1000),
    open: Number(row[1]),
    high: Number(row[2]),
    low: Number(row[3]),
    close: Number(row[4])
  })).filter(validateCandle)

  if (rawCandles.length === 0) {
    throw new Error('CoinGecko returned invalid candles.')
  }

  const sorted = rawCandles.sort(
    (a, b) => a.time - b.time
  )

  const unique = new Map()

  sorted.forEach((candle) => {
    unique.set(candle.time, candle)
  })

  const sourceCandles = [...unique.values()]

  const candles = interval === '1d'
    ? aggregateCandles(sourceCandles, 86400)
    : sourceCandles

  if (candles.length === 0) {
    throw new Error('No usable CoinGecko candles.')
  }

  return {
    candles,
    volumes: [],
    provider: 'CoinGecko',
    pair: `${coin}/${currency.toUpperCase()}`,
    converted: false
  }
}

async function loadFromProviders(coin, symbol, currency, interval) {
  if (!symbol) {
    throw new Error('Cryptocurrency symbol is unavailable.')
  }

  const baseSymbol = symbol.toUpperCase()
  const targetCurrency = currency.toUpperCase()

  const quotes = [
    targetCurrency,
    ...(targetCurrency === 'USDT' ? [] : ['USDT'])
  ]

  const providers = [
    { name: 'Binance', load: getBinanceCandles },
    { name: 'Bybit', load: getBybitCandles },
    { name: 'OKX', load: getOkxCandles },
    { name: 'KuCoin', load: getKucoinCandles }
  ]

  const errors = []

  for (const provider of providers) {
    for (const quote of quotes) {
      try {
        const result = await provider.load(
          baseSymbol,
          quote,
          interval
        )

        const converted = (
          quote === 'USDT' &&
          targetCurrency !== 'USDT'
        )

        if (converted) {
          const multiplier = await getUsdtToCurrencyRate(currency)

          result.candles = result.candles.map((candle) => ({
            ...candle,
            open: candle.open * multiplier,
            high: candle.high * multiplier,
            low: candle.low * multiplier,
            close: candle.close * multiplier
          }))
        }

        result.pair = `${baseSymbol}/${quote}`
        result.converted = converted

        return result
      } catch (error) {
        errors.push(
          `${provider.name} ${quote}: ${error.message}`
        )
      }
    }
  }

  try {
    const result = await getCoinGeckoCandles(
      coin,
      currency,
      interval
    )

    result.converted = false
    return result
  } catch (error) {
    errors.push(`CoinGecko: ${error.message}`)
  }

  throw new Error(errors.join(' | '))
}

export default function CandlestickChart({
  coin,
  symbol,
  currency,
  interval
}) {
  const containerRef = useRef(null)
  const chartRef = useRef(null)
  const candleSeriesRef = useRef(null)
  const volumeSeriesRef = useRef(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [live, setLive] = useState(false)
  const [dataSource, setDataSource] = useState('')
  const [dataNote, setDataNote] = useState('')

  // Create chart once.
  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    const chart = createChart(container, {
      width: container.clientWidth || 600,
      height: container.clientHeight || 390,

      layout: {
        background: {
          type: ColorType.Solid,
          color: '#080d0a'
        },
        textColor: '#aab4ad',
        fontFamily: 'Arial, sans-serif'
      },

      grid: {
        vertLines: { color: '#18251d' },
        horzLines: { color: '#18251d' }
      },

      rightPriceScale: {
        borderColor: '#263a2e',
        scaleMargins: {
          top: 0.08,
          bottom: 0.22
        }
      },

      timeScale: {
        borderColor: '#263a2e',
        timeVisible: true,
        secondsVisible: false,
        barSpacing: 8,
        minBarSpacing: 3,
        rightOffset: 5
      },

      crosshair: {
        vertLine: {
          color: '#6b8f76',
          width: 1,
          style: 2
        },
        horzLine: {
          color: '#6b8f76',
          width: 1,
          style: 2
        }
      },

      handleScroll: true,
      handleScale: true
    })

    const candles = chart.addSeries(CandlestickSeries, {
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
      priceLineVisible: true,
      lastValueVisible: true
    })

    const volume = chart.addSeries(HistogramSeries, {
      priceFormat: {
        type: 'volume'
      },
      priceScaleId: ''
    })

    volume.priceScale().applyOptions({
      scaleMargins: {
        top: 0.82,
        bottom: 0
      }
    })

    chartRef.current = chart
    candleSeriesRef.current = candles
    volumeSeriesRef.current = volume

    const resizeObserver = new ResizeObserver(() => {
      if (!chartRef.current || !containerRef.current) return

      chartRef.current.applyOptions({
        width: container.clientWidth || 600,
        height: container.clientHeight || 390
      })
    })

    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      chart.remove()

      chartRef.current = null
      candleSeriesRef.current = null
      volumeSeriesRef.current = null
    }
  }, [])

  // Load historical data when coin, currency or interval changes.
  useEffect(() => {
    let cancelled = false
    let socket = null

    async function loadCandles() {
      setLoading(true)
      setError('')
      setLive(false)
      setDataSource('')
      setDataNote('')

      candleSeriesRef.current?.setData([])
      volumeSeriesRef.current?.setData([])

      try {
        const result = await loadFromProviders(
          coin,
          symbol,
          currency,
          interval
        )

        if (cancelled) return

        candleSeriesRef.current?.setData(result.candles)
        volumeSeriesRef.current?.setData(result.volumes)

        const total = result.candles.length

        if (total > 1) {
          chartRef.current?.timeScale().setVisibleLogicalRange({
            from: Math.max(0, total - VISIBLE_CANDLES),
            to: total - 1
          })
        } else {
          chartRef.current?.timeScale().fitContent()
        }

        setDataSource(result.provider)
        setLoading(false)

        if (result.converted) {
          setDataNote(
            `Prices converted from USDT to ${currency.toUpperCase()} using the current conversion rate. Historical prices are not converted using historical exchange rates; volume remains in the base cryptocurrency.`
          )
        } else if (result.provider === 'CoinGecko') {
          setDataNote(
            'Historical data from CoinGecko. The source does not provide trading volume. Minute-level intervals are not available from this fallback.'
          )
        } else {
          setDataNote(
            `Historical candles and volume from ${result.provider} · ${result.pair}`
          )
        }

        // Binance live stream is optional.
        // A WebSocket error must not invalidate loaded historical candles.
        if (
          result.provider === 'Binance' &&
          !result.converted
        ) {
          try {
            const info = await getExchangeInfo()

            if (cancelled) return

            const tradingPair = info.symbols.find((item) => (
              item.baseAsset === symbol.toUpperCase() &&
              item.quoteAsset === currency.toUpperCase() &&
              item.status === 'TRADING' &&
              item.isSpotTradingAllowed
            ))

            if (!tradingPair || cancelled) return

            const streamInterval =
              getIntervalSettings(interval).binance

            const streamUrl =
              `wss://data-stream.binance.vision/ws/` +
              `${tradingPair.symbol.toLowerCase()}@kline_${streamInterval}`

            socket = new WebSocket(streamUrl)

            socket.onopen = () => {
              if (!cancelled) setLive(true)
            }

            socket.onmessage = (event) => {
              if (cancelled) return

              try {
                const message = JSON.parse(event.data)
                const k = message.k

                if (!k) return

                const candle = {
                  time: Math.floor(Number(k.t) / 1000),
                  open: Number(k.o),
                  high: Number(k.h),
                  low: Number(k.l),
                  close: Number(k.c)
                }

                if (!validateCandle(candle)) return

                candleSeriesRef.current?.update(candle)

                volumeSeriesRef.current?.update({
                  time: candle.time,
                  value: Number(k.v),
                  color:
                    candle.close >= candle.open
                      ? 'rgba(34, 197, 94, 0.45)'
                      : 'rgba(239, 68, 68, 0.45)'
                })
              } catch {
                // Ignore malformed WebSocket messages.
              }
            }

            socket.onclose = () => {
              if (!cancelled) setLive(false)
            }

            socket.onerror = () => {
              if (!cancelled) setLive(false)
            }
          } catch {
            if (!cancelled) setLive(false)
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load market data.')
          setLoading(false)
        }
      }
    }

    loadCandles()

    return () => {
      cancelled = true

      if (socket) {
        socket.close()
      }
    }
  }, [coin, symbol, currency, interval])

  return (
    <div className="candlestick-chart">
      <div className="candlestick-status">
        <span>
          {loading
            ? 'Loading market data...'
            : error
              ? 'Market data unavailable'
              : live
                ? '● Live market data'
                : dataSource
                  ? `${dataSource} · Historical data`
                  : 'Historical market data'}
        </span>

        <span>
          {currency.toUpperCase()} · {interval}
        </span>
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {dataNote && (
        <p className="chart-data-note">
          {dataNote}
        </p>
      )}

      <div
        ref={containerRef}
        className="candlestick-chart-container"
      />

      <div className="chart-attribution">
        Market data: {dataSource || 'Multiple sources'} · Charting by{' '}
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noreferrer"
        >
          TradingView
        </a>
      </div>
    </div>
  )
}




