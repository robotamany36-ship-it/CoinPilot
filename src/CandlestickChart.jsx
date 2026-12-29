
import { useEffect, useRef, useState } from 'react'
import { translate } from './translations'
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  ColorType
} from 'lightweight-charts'

const CANDLE_LIMIT = 500
const MIN_CHART_HEIGHT = 280
const RATE_CACHE = new Map()

const INTERVALS = {
  '1m': { bybit: '1', binance: '1m' },
  '5m': { bybit: '5', binance: '5m' },
  '15m': { bybit: '15', binance: '15m' },
  '30m': { bybit: '30', binance: '30m' },
  '1h': { bybit: '60', binance: '1h' },
  '4h': { bybit: '240', binance: '4h' },
  '1d': { bybit: 'D', binance: '1d' },
  '1w': { bybit: 'W', binance: '1w' },
  '1M': { bybit: 'M', binance: '1M' }
}

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

async function getConversionRate(currency) {
  const target = currency.toLowerCase()

  if (target === 'usd' || target === 'usdt') return 1

  const cached = RATE_CACHE.get(target)
  if (cached && Date.now() - cached.time < 60000) {
    return cached.rate
  }

  const apiKey = import.meta.env.VITE_COINGECKO_API_KEY
  const headers = {}
  if (apiKey) headers['x-cg-demo-api-key'] = apiKey

  const params = new URLSearchParams({
    ids: 'tether',
    vs_currencies: target
  })

  const data = await fetchJson(
    `https://api.coingecko.com/api/v3/simple/price?${params}`,
    { headers }
  )

  const rate = Number(data?.tether?.[target])

  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error('Unable to convert USDT.')
  }

  RATE_CACHE.set(target, { rate, time: Date.now() })
  return rate
}

function validateCandle(candle) {
  return (
    Number.isFinite(candle.time) &&
    Number.isFinite(candle.open) &&
    Number.isFinite(candle.high) &&
    Number.isFinite(candle.low) &&
    Number.isFinite(candle.close) &&
    candle.time > 0 &&
    candle.open > 0 &&
    candle.high >= Math.max(
      candle.open,
      candle.close,
      candle.low
    ) &&
    candle.low <= Math.min(
      candle.open,
      candle.close,
      candle.high
    )
  )
}

function normalizeRows(rows, provider, multiplier = 1) {
  if (!Array.isArray(rows)) {
    throw new Error('Invalid candle response.')
  }

  const unique = new Map()

  for (const row of rows) {
    if (!Array.isArray(row)) continue

    const time = Math.floor(
      Number(row[0]) / (provider === 'KuCoin' ? 1 : 1000)
    )

    let open
    let high
    let low
    let close
    let volume

    if (provider === 'KuCoin') {
      open = Number(row[1])
      close = Number(row[2])
      high = Number(row[3])
      low = Number(row[4])
      volume = Number(row[5])
    } else {
      open = Number(row[1])
      high = Number(row[2])
      low = Number(row[3])
      close = Number(row[4])
      volume = Number(row[5])
    }

    const candle = {
      time,
      open: open * multiplier,
      high: high * multiplier,
      low: low * multiplier,
      close: close * multiplier
    }

    if (
      !validateCandle(candle) ||
      !Number.isFinite(volume) ||
      volume < 0
    ) continue

    unique.set(time, {
      candle,
      volume,
      isUp: candle.close >= candle.open
    })
  }

  const result = [...unique.values()].sort(
    (a, b) => a.candle.time - b.candle.time
  )

  if (!result.length) {
    throw new Error('No valid candles received.')
  }

  return {
    candles: result.map(item => item.candle),
    volumes: result.map(item => ({
      time: item.candle.time,
      value: item.volume,
      color: item.isUp
        ? 'rgba(0,245,138,0.42)'
        : 'rgba(255,82,104,0.42)'
    }))
  }
}

async function getBybitCandles(symbol, quote, interval) {
  const pair = `${symbol}${quote}`

  const params = new URLSearchParams({
    category: 'spot',
    symbol: pair,
    interval: INTERVALS[interval].bybit,
    limit: String(CANDLE_LIMIT)
  })

  const result = await fetchJson(
    `https://api.bybit.com/v5/market/kline?${params}`
  )

  if (
    result.retCode !== 0 ||
    !result.result?.list?.length
  ) {
    throw new Error(result.retMsg || 'Bybit has no candle data.')
  }

  return {
    ...normalizeRows(result.result.list, 'Bybit'),
    provider: 'Bybit',
    pair: `${symbol}/${quote}`,
    exchangeSymbol: pair
  }
}

async function getBinanceCandles(symbol, quote, interval) {
  const pair = `${symbol}${quote}`

  const params = new URLSearchParams({
    symbol: pair,
    interval: INTERVALS[interval].binance,
    limit: String(CANDLE_LIMIT)
  })

  const result = await fetchJson(
    `https://data-api.binance.vision/api/v3/klines?${params}`
  )

  if (!Array.isArray(result) || !result.length) {
    throw new Error('Binance has no candle data.')
  }

  return {
    ...normalizeRows(result, 'Binance'),
    provider: 'Binance',
    pair: `${symbol}/${quote}`,
    exchangeSymbol: pair
  }
}

async function getOkxCandles(symbol, quote, interval) {
  const pair = `${symbol}-${quote}`

  const bars = {
    '1m': '1m',
    '5m': '5m',
    '15m': '15m',
    '30m': '30m',
    '1h': '1H',
    '4h': '4H',
    '1d': '1D',
    '1w': '1W',
    '1M': '1M'
  }

  const params = new URLSearchParams({
    instId: pair,
    bar: bars[interval],
    limit: '300'
  })

  const result = await fetchJson(
    `https://www.okx.com/api/v5/market/candles?${params}`
  )

  if (result.code !== '0' || !result.data?.length) {
    throw new Error('OKX has no candle data.')
  }

  return {
    ...normalizeRows(result.data, 'OKX'),
    provider: 'OKX',
    pair: `${symbol}/${quote}`,
    exchangeSymbol: pair
  }
}

async function loadCandles(coin, symbol, currency, interval) {
  if (!symbol) {
    throw new Error('Cryptocurrency symbol unavailable.')
  }

  const base = symbol.toUpperCase()
  const target = currency.toUpperCase()
  const quotes = target === 'USDT'
    ? ['USDT']
    : [target, 'USDT']

  const shortInterval = [
    '1m',
    '5m',
    '15m',
    '30m'
  ].includes(interval)

  // Bybit is the primary source for short intervals.
  // Binance remains the fallback.
  const providers = shortInterval
    ? [
        { name: 'Bybit', load: getBybitCandles },
        { name: 'Binance', load: getBinanceCandles },
        { name: 'OKX', load: getOkxCandles }
      ]
    : [
        { name: 'Binance', load: getBinanceCandles },
        { name: 'Bybit', load: getBybitCandles },
        { name: 'OKX', load: getOkxCandles }
      ]

  const errors = []

  for (const provider of providers) {
    for (const quote of quotes) {
      try {
        const result = await provider.load(
          base,
          quote,
          interval
        )

        const converted =
          quote === 'USDT' && target !== 'USDT'

        let conversionRate = 1

        if (converted) {
          conversionRate = await getConversionRate(currency)

          result.candles = result.candles.map(candle => ({
            ...candle,
            open: candle.open * conversionRate,
            high: candle.high * conversionRate,
            low: candle.low * conversionRate,
            close: candle.close * conversionRate
          }))
        }

        result.converted = converted
        result.conversionRate = conversionRate

        return result
      } catch (error) {
        errors.push(`${provider.name}/${quote}: ${error.message}`)
      }
    }
  }

  if (
    coin &&
    (interval === '4h' || interval === '1d')
  ) {
    try {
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
        `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(coin)}/ohlc?${params}`
      , { headers })

      const candles = rows.map(row => ({
        time: Math.floor(Number(row[0]) / 1000),
        open: Number(row[1]),
        high: Number(row[2]),
        low: Number(row[3]),
        close: Number(row[4])
      })).filter(validateCandle)

      if (candles.length) {
        return {
          candles,
          volumes: [],
          provider: 'CoinGecko',
          pair: `${base}/${target}`,
          converted: false
        }
      }
    } catch (error) {
      errors.push(`CoinGecko: ${error.message}`)
    }
  }

  throw new Error(errors.join(' | '))
}

function getPriceFormat(price) {
  let precision = 2

  if (price > 0 && price < 1) precision = 6
  else if (price > 0 && price < 100) precision = 4

  return {
    type: 'price',
    precision,
    minMove: 1 / (10 ** precision)
  }
}

function getChartSize(container) {
  const rect = container.getBoundingClientRect()

  return {
    width: Math.max(1, Math.floor(rect.width)),
    height: Math.max(
      MIN_CHART_HEIGHT,
      Math.floor(rect.height || MIN_CHART_HEIGHT)
    )
  }
}

export default function CandlestickChart({
  coin,
  symbol,
  currency,
  interval,
  language = 'en'
}) {
  const containerRef = useRef(null)
  const chartRef = useRef(null)
  const candleSeriesRef = useRef(null)
  const volumeSeriesRef = useRef(null)
  const socketRef = useRef(null)
  const reconnectRef = useRef(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [live, setLive] = useState(false)
  const [dataSource, setDataSource] = useState('')
  const [dataNote, setDataNote] = useState(null)
  const chartText = key => translate(language, key)

  // Create chart once.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const size = getChartSize(container)

    const chart = createChart(container, {
      width: size.width,
      height: size.height,
      layout: {
        background: {
          type: ColorType.Solid,
          color: '#080d0a'
        },
        textColor: '#aab8af',
        fontFamily: 'Inter, Arial, sans-serif',
        fontSize: 12
      },
      grid: {
        vertLines: {
          color: 'rgba(105,145,118,0.10)'
        },
        horzLines: {
          color: 'rgba(105,145,118,0.13)'
        }
      },
      rightPriceScale: {
        visible: true,
        borderColor: '#263a2e',
        autoScale: true,
        scaleMargins: {
          top: 0.08,
          bottom: 0.27
        }
      },
      timeScale: {
        borderColor: '#263a2e',
        timeVisible: true,
        secondsVisible: false,
        rightOffset: 4,
        barSpacing: 6,
        minBarSpacing: 2,
        fixLeftEdge: false,
        fixRightEdge: false
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true
      }
    })

    const candles = chart.addSeries(CandlestickSeries, {
      upColor: '#00e88a',
      downColor: '#ff5268',
      borderUpColor: '#00e88a',
      borderDownColor: '#ff5268',
      wickUpColor: '#00e88a',
      wickDownColor: '#ff5268',
      priceFormat: getPriceFormat(1)
    })

    const volume = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: '',
      lastValueVisible: false,
      priceLineVisible: false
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

    const observer = new ResizeObserver(() => {
      if (!containerRef.current || !chartRef.current) return

      const next = getChartSize(containerRef.current)

      chart.applyOptions({
        width: next.width,
        height: next.height
      })
    })

    observer.observe(container)

    return () => {
      observer.disconnect()

      if (reconnectRef.current) {
        clearTimeout(reconnectRef.current)
      }

      if (socketRef.current) {
        socketRef.current.onclose = null
        socketRef.current.close()
      }

      chart.remove()

      chartRef.current = null
      candleSeriesRef.current = null
      volumeSeriesRef.current = null
      socketRef.current = null
    }
  }, [])

  // Load history when the selected coin or interval changes.
  useEffect(() => {
    let cancelled = false
    let reconnectAttempts = 0

    const closeSocket = () => {
      if (reconnectRef.current) {
        clearTimeout(reconnectRef.current)
        reconnectRef.current = null
      }

      if (socketRef.current) {
        socketRef.current.onclose = null
        socketRef.current.close()
        socketRef.current = null
      }

    }

    const startBybitStream = result => {
      if (
        result.provider !== 'Bybit' ||
        !result.exchangeSymbol
      ) return

      const streamInterval = INTERVALS[interval].bybit
      const topic = `kline.${streamInterval}.${result.exchangeSymbol}`

      const connect = () => {
        if (cancelled) return

        const socket = new WebSocket(
          'wss://stream.bybit.com/v5/public/spot'
        )

        socketRef.current = socket

        socket.onopen = () => {
          if (cancelled) {
            socket.close()
            return
          }

          socket.send(JSON.stringify({
            op: 'subscribe',
            args: [topic]
          }))

          reconnectAttempts = 0
          setLive(true)
        }

        socket.onmessage = event => {
          if (cancelled) return

          try {
            const message = JSON.parse(event.data)
            const item = message?.data?.[0]

            if (!item || !item.start) return

            const multiplier = result.conversionRate || 1

            const candle = {
              time: Math.floor(Number(item.start) / 1000),
              open: Number(item.open) * multiplier,
              high: Number(item.high) * multiplier,
              low: Number(item.low) * multiplier,
              close: Number(item.close) * multiplier
            }

            if (!validateCandle(candle)) return

            candleSeriesRef.current?.update(candle)

            volumeSeriesRef.current?.update({
              time: candle.time,
              value: Number(item.volume),
              color: candle.close >= candle.open
                ? 'rgba(0,245,138,0.42)'
                : 'rgba(255,82,104,0.42)'
            })
          } catch {
            // Ignore malformed messages.
          }
        }

        socket.onclose = () => {
          if (cancelled) return

          setLive(false)

          if (socketRef.current === socket) {
            socketRef.current = null
          }

          reconnectAttempts += 1

          reconnectRef.current = setTimeout(
            connect,
            Math.min(
              15000,
              1000 * (2 ** Math.min(reconnectAttempts, 4))
            )
          )
        }

        socket.onerror = () => {
          try {
            socket.close()
          } catch {
            // Ignore socket close errors.
          }
        }
      }

      connect()
    }

    const startBinanceStream = result => {
      if (
        result.provider !== 'Binance' ||
        !result.exchangeSymbol
      ) return

      const streamInterval = INTERVALS[interval].binance
      const url =
        `wss://data-stream.binance.vision/ws/${result.exchangeSymbol.toLowerCase()}@kline_${streamInterval}`

      const connect = () => {
        if (cancelled) return

        const socket = new WebSocket(url)
        socketRef.current = socket

        socket.onopen = () => {
          if (cancelled) {
            socket.close()
            return
          }

          reconnectAttempts = 0
          setLive(true)
        }

        socket.onmessage = event => {
          if (cancelled) return

          try {
            const message = JSON.parse(event.data)
            const k = message?.k
            if (!k) return

            const multiplier = result.conversionRate || 1

            const candle = {
              time: Math.floor(Number(k.t) / 1000),
              open: Number(k.o) * multiplier,
              high: Number(k.h) * multiplier,
              low: Number(k.l) * multiplier,
              close: Number(k.c) * multiplier
            }

            if (!validateCandle(candle)) return

            candleSeriesRef.current?.update(candle)

            volumeSeriesRef.current?.update({
              time: candle.time,
              value: Number(k.v),
              color: candle.close >= candle.open
                ? 'rgba(0,245,138,0.42)'
                : 'rgba(255,82,104,0.42)'
            })
          } catch {
            // Ignore malformed messages.
          }
        }

        socket.onclose = () => {
          if (cancelled) return

          setLive(false)

          if (socketRef.current === socket) {
            socketRef.current = null
          }

          reconnectAttempts += 1

          reconnectRef.current = setTimeout(
            connect,
            Math.min(
              15000,
              1000 * (2 ** Math.min(reconnectAttempts, 4))
            )
          )
        }

        socket.onerror = () => {
          try {
            socket.close()
          } catch {
            // Ignore socket close errors.
          }
        }
      }

      connect()
    }

    async function run() {
      setLoading(true)
      setError('')
      setLive(false)
      setDataNote(null)

      closeSocket()

      // Keep old candles visible while new history is loading.
      try {
        const result = await loadCandles(
          coin,
          symbol,
          currency,
          interval
        )

        if (cancelled) return

        const candles = result.candles
        const volumes = result.volumes || []

        if (!candles.length) {
          throw new Error('No candles available.')
        }

        candleSeriesRef.current?.applyOptions({
          priceFormat: getPriceFormat(
            candles[candles.length - 1].close
          )
        })

        candleSeriesRef.current?.setData(candles)
        volumeSeriesRef.current?.setData(volumes)

        const width =
          containerRef.current?.getBoundingClientRect().width || 800

        const visibleCount = Math.max(
          35,
          Math.min(90, Math.floor(width / 7))
        )

        const total = candles.length

        chartRef.current?.timeScale().applyOptions({
          rightOffset: 4,
          barSpacing: width < 600 ? 5 : 6
        })

        chartRef.current?.timeScale().setVisibleLogicalRange({
          from: Math.max(0, total - visibleCount),
          to: total + 1
        })

        setDataSource(result.provider)

        if (result.converted) {
          setDataNote({ type: 'converted', currency: currency.toUpperCase() })
        } else {
          setDataNote({ type: 'candles', provider: result.provider, pair: result.pair, count: candles.length })
        }

        setLoading(false)

        if (result.provider === 'Bybit') {
          startBybitStream(result)
        } else if (result.provider === 'Binance') {
          startBinanceStream(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(chartText('chartError'))
          setLoading(false)
        }
      }
    }

    run()

    return () => {
      cancelled = true
      closeSocket()
    }
  }, [coin, symbol, currency, interval])

  return (
    <div className="candlestick-chart">
      <div className="candlestick-status">
        <span>
          {loading
            ? chartText('chartLoading')
            : error
              ? chartText('chartUnavailable')
              : live
                ? chartText('chartLive')
                : dataSource
                  ? `${dataSource} · ${chartText('chartHistorical')}`
                  : chartText('chartHistoricalMarket')}
        </span>

        <span>
          {currency.toUpperCase()} · {interval}
        </span>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {dataNote && (
        <p className="chart-data-note">
          {dataNote.type === 'converted'
            ? chartText('chartConverted').replace('{currency}', dataNote.currency)
            : chartText('chartCandles')
                .replace('{provider}', dataNote.provider)
                .replace('{pair}', dataNote.pair)
                .replace('{count}', String(dataNote.count))}
        </p>
      )}

      <div
        ref={containerRef}
        className="candlestick-chart-container"
      />

      <div className="chart-attribution">
        {chartText('chartDataLabel')} {dataSource || chartText('chartMultipleSources')} · {chartText('chartBy')}{' '}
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







