const API_BASE = 'https://api.coingecko.com/api/v3'

const json = (body, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  })

export default async (request) => {
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed' }, 405, { Allow: 'GET' })
  }

  const apiKey = Netlify.env.get('COINGECKO_API_KEY')
  if (!apiKey) {
    return json({ error: 'CoinGecko server API key is not configured' }, 503)
  }

  const incoming = new URL(request.url)
  const resource = incoming.searchParams.get('resource')
  let endpoint
  const params = new URLSearchParams()

  if (resource === 'markets') {
    endpoint = '/coins/markets'
    const allowed = [
      'vs_currency',
      'order',
      'per_page',
      'page',
      'sparkline',
      'price_change_percentage'
    ]
    for (const key of allowed) {
      const value = incoming.searchParams.get(key)
      if (value !== null) params.set(key, value)
    }
    const pageSize = Number(params.get('per_page') || 250)
    const page = Number(params.get('page') || 1)
    if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 250 ||
        !Number.isInteger(page) || page < 1 || page > 2) {
      return json({ error: 'Invalid market pagination' }, 400)
    }
  } else if (resource === 'global') {
    endpoint = '/global'
  } else if (resource === 'market_chart') {
    const coinId = incoming.searchParams.get('coin_id') || ''
    if (!/^[a-z0-9-]{1,100}$/i.test(coinId)) {
      return json({ error: 'Invalid coin identifier' }, 400)
    }
    endpoint = `/coins/${encodeURIComponent(coinId)}/market_chart`
    for (const key of ['vs_currency', 'days']) {
      const value = incoming.searchParams.get(key)
      if (value !== null) params.set(key, value)
    }
    if (!params.get('vs_currency') || !['1', '7', '14', '30', '90', '180', '365', 'max'].includes(params.get('days') || '1')) {
      return json({ error: 'Invalid chart parameters' }, 400)
    }
  } else {
    return json({ error: 'Unsupported CoinGecko resource' }, 400)
  }

  const query = params.toString()
  const upstreamUrl = `${API_BASE}${endpoint}${query ? `?${query}` : ''}`

  try {
    const upstream = await fetch(upstreamUrl, {
      headers: {
        Accept: 'application/json',
        'x-cg-demo-api-key': apiKey
      }
    })
    const body = await upstream.text()
    return new Response(body, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('content-type') || 'application/json',
        'Cache-Control': resource === 'market_chart'
          ? 'public, max-age=60'
          : 'public, max-age=30'
      }
    })
  } catch {
    return json({ error: 'Unable to reach CoinGecko' }, 502)
  }
}
