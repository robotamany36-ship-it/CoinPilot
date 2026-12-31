import { useEffect, useMemo, useRef, useState } from 'react'
import './GlobalMarkets.css'
import EconomicCalendar from './EconomicCalendar'

const MARKETS = [
  { id: 'gold', name: 'Gold', symbol: 'OANDA:XAUUSD', category: 'metals', unit: 'USD / oz' },
  { id: 'silver', name: 'Silver', symbol: 'OANDA:XAGUSD', category: 'metals', unit: 'USD / oz' },
  { id: 'platinum', name: 'Platinum', symbol: 'OANDA:XPTUSD', category: 'metals', unit: 'USD / oz' },
  { id: 'palladium', name: 'Palladium', symbol: 'OANDA:XPDUSD', category: 'metals', unit: 'USD / oz' },
  { id: 'brent', name: 'Brent Crude', symbol: 'TVC:UKOIL', category: 'energy', unit: 'USD / barrel' },
  { id: 'wti', name: 'WTI Crude', symbol: 'TVC:USOIL', category: 'energy', unit: 'USD / barrel' },
  { id: 'gas', name: 'Natural Gas', symbol: 'NYMEX:NG1!', category: 'energy', unit: 'USD / MMBtu' },
  { id: 'sp500', name: 'S&P 500', symbol: 'SP:SPX', category: 'indices', unit: 'points' },
  { id: 'nasdaq', name: 'Nasdaq 100', symbol: 'NASDAQ:NDX', category: 'indices', unit: 'points' },
  { id: 'dow', name: 'Dow Jones', symbol: 'TVC:DJI', category: 'indices', unit: 'points' },
  { id: 'dax', name: 'DAX 40', symbol: 'XETR:DAX', category: 'indices', unit: 'points' },
  { id: 'ftse', name: 'FTSE 100', symbol: 'TVC:UKX', category: 'indices', unit: 'points' },
  { id: 'nikkei', name: 'Nikkei 225', symbol: 'TVC:NI225', category: 'indices', unit: 'points' },
  { id: 'eurusd', name: 'EUR / USD', symbol: 'FX:EURUSD', category: 'forex', unit: 'exchange rate' },
  { id: 'gbpusd', name: 'GBP / USD', symbol: 'FX:GBPUSD', category: 'forex', unit: 'exchange rate' },
  { id: 'usdjpy', name: 'USD / JPY', symbol: 'FX:USDJPY', category: 'forex', unit: 'exchange rate' },
  { id: 'usdchf', name: 'USD / CHF', symbol: 'FX:USDCHF', category: 'forex', unit: 'exchange rate' },
  { id: 'wheat', name: 'Wheat', symbol: 'CBOT:ZW1!', category: 'agriculture', unit: 'US cents / bushel' },
  { id: 'corn', name: 'Corn', symbol: 'CBOT:ZC1!', category: 'agriculture', unit: 'US cents / bushel' },
  { id: 'coffee', name: 'Coffee', symbol: 'ICEUS:KC1!', category: 'agriculture', unit: 'US cents / lb' },
  { id: 'cocoa', name: 'Cocoa', symbol: 'ICEUS:CC1!', category: 'agriculture', unit: 'USD / tonne' },
  { id: 'sugar', name: 'Sugar', symbol: 'ICEUS:SB1!', category: 'agriculture', unit: 'US cents / lb' }
]

const COPY = {
  en: { title: 'Global Markets', subtitle: 'Explore traditional financial markets alongside crypto.', all: 'All markets', metals: 'Metals', energy: 'Energy', indices: 'Indices', forex: 'Forex', agriculture: 'Agriculture', watch: 'Market universe', chart: 'Market chart', source: 'Data provider', provider: 'TradingView', latency: 'Prices and availability depend on the exchange and provider; some feeds may be delayed.', disclaimer: 'Informational market data only. Not an offer, trading service, or investment recommendation.', select: 'Select an instrument', search: 'Search markets…', instruments: 'instruments', external: 'Open on TradingView' },
  ru: { title: 'Мировые рынки', subtitle: 'Изучайте традиционные финансовые рынки вместе с криптовалютами.', all: 'Все рынки', metals: 'Металлы', energy: 'Энергоресурсы', indices: 'Индексы', forex: 'Forex', agriculture: 'Сельхозтовары', watch: 'Список рынков', chart: 'График рынка', source: 'Поставщик данных', provider: 'TradingView', latency: 'Доступность и задержка цен зависят от биржи и поставщика данных.', disclaimer: 'Только информационные рыночные данные. Не является предложением, торговым сервисом или инвестиционной рекомендацией.', select: 'Выберите инструмент', search: 'Поиск рынков…', instruments: 'инструментов', external: 'Открыть в TradingView' },
  de: { title: 'Globale Märkte', subtitle: 'Traditionelle Finanzmärkte neben Kryptowährungen verfolgen.', all: 'Alle Märkte', metals: 'Metalle', energy: 'Energie', indices: 'Indizes', forex: 'Forex', agriculture: 'Agrarrohstoffe', watch: 'Marktübersicht', chart: 'Marktchart', source: 'Datenanbieter', provider: 'TradingView', latency: 'Kurse und Verfügbarkeit hängen von Börse und Anbieter ab; einige Daten können verzögert sein.', disclaimer: 'Nur Marktinformationen. Kein Angebot, Handelsdienst oder Anlageberatung.', select: 'Instrument auswählen', search: 'Märkte suchen…', instruments: 'Instrumente', external: 'Auf TradingView öffnen' },
  uk: { title: 'Світові ринки', subtitle: 'Відстежуйте традиційні фінансові ринки разом із криптовалютами.', all: 'Усі ринки', metals: 'Метали', energy: 'Енергоресурси', indices: 'Індекси', forex: 'Forex', agriculture: 'Агропродукція', watch: 'Список ринків', chart: 'Графік ринку', source: 'Постачальник даних', provider: 'TradingView', latency: 'Доступність і затримка цін залежать від біржі та постачальника даних.', disclaimer: 'Лише інформаційні ринкові дані. Не є пропозицією, торговим сервісом чи інвестиційною рекомендацією.', select: 'Виберіть інструмент', search: 'Пошук ринків…', instruments: 'інструментів', external: 'Відкрити в TradingView' },
  es: { title: 'Mercados globales', subtitle: 'Explora los mercados financieros tradicionales junto con las criptomonedas.', all: 'Todos', metals: 'Metales', energy: 'Energía', indices: 'Índices', forex: 'Forex', agriculture: 'Agricultura', watch: 'Mercados', chart: 'Gráfico', source: 'Proveedor de datos', provider: 'TradingView', latency: 'Los precios pueden tener retraso según la bolsa y el proveedor.', disclaimer: 'Datos informativos. No es una oferta, servicio de negociación ni recomendación de inversión.', select: 'Selecciona un instrumento', search: 'Buscar mercados…', instruments: 'instrumentos', external: 'Abrir en TradingView' },
  fr: { title: 'Marchés mondiaux', subtitle: 'Suivez les marchés financiers traditionnels avec les cryptomonnaies.', all: 'Tous', metals: 'Métaux', energy: 'Énergie', indices: 'Indices', forex: 'Forex', agriculture: 'Agriculture', watch: 'Marchés', chart: 'Graphique', source: 'Fournisseur de données', provider: 'TradingView', latency: 'Les cours peuvent être différés selon la place et le fournisseur.', disclaimer: 'Données informatives uniquement. Ni offre, ni service de négociation, ni conseil en investissement.', select: 'Choisir un instrument', search: 'Rechercher…', instruments: 'instruments', external: 'Ouvrir sur TradingView' },
  pt: { title: 'Mercados globais', subtitle: 'Acompanhe os mercados financeiros tradicionais e as criptomoedas.', all: 'Todos', metals: 'Metais', energy: 'Energia', indices: 'Índices', forex: 'Forex', agriculture: 'Agricultura', watch: 'Mercados', chart: 'Gráfico', source: 'Fornecedor de dados', provider: 'TradingView', latency: 'As cotações podem ter atraso conforme a bolsa e o fornecedor.', disclaimer: 'Dados apenas informativos. Não constitui oferta, serviço de negociação ou recomendação de investimento.', select: 'Selecionar instrumento', search: 'Pesquisar mercados…', instruments: 'instrumentos', external: 'Abrir no TradingView' },
  it: { title: 'Mercati globali', subtitle: 'Segui i mercati finanziari tradizionali insieme alle criptovalute.', all: 'Tutti', metals: 'Metalli', energy: 'Energia', indices: 'Indici', forex: 'Forex', agriculture: 'Agricoltura', watch: 'Mercati', chart: 'Grafico', source: 'Fornitore dati', provider: 'TradingView', latency: 'Le quotazioni possono essere ritardate in base alla borsa e al fornitore.', disclaimer: 'Solo dati informativi. Non è un’offerta, un servizio di trading o una raccomandazione d’investimento.', select: 'Seleziona uno strumento', search: 'Cerca mercati…', instruments: 'strumenti', external: 'Apri su TradingView' },
  nl: { title: 'Wereldwijde markten', subtitle: 'Volg traditionele financiële markten naast crypto.', all: 'Alle', metals: 'Metalen', energy: 'Energie', indices: 'Indexen', forex: 'Forex', agriculture: 'Landbouw', watch: 'Markten', chart: 'Marktgrafiek', source: 'Dataleverancier', provider: 'TradingView', latency: 'Koersen kunnen vertraagd zijn afhankelijk van beurs en aanbieder.', disclaimer: 'Alleen informatieve marktgegevens. Geen aanbod, handelsdienst of beleggingsadvies.', select: 'Selecteer instrument', search: 'Markten zoeken…', instruments: 'instrumenten', external: 'Openen in TradingView' },
  pl: { title: 'Rynki globalne', subtitle: 'Śledź tradycyjne rynki finansowe obok kryptowalut.', all: 'Wszystkie', metals: 'Metale', energy: 'Energia', indices: 'Indeksy', forex: 'Forex', agriculture: 'Rolnictwo', watch: 'Rynki', chart: 'Wykres rynku', source: 'Dostawca danych', provider: 'TradingView', latency: 'Notowania mogą być opóźnione w zależności od giełdy i dostawcy.', disclaimer: 'Wyłącznie dane informacyjne. To nie jest oferta, usługa handlowa ani rekomendacja inwestycyjna.', select: 'Wybierz instrument', search: 'Szukaj rynków…', instruments: 'instrumentów', external: 'Otwórz w TradingView' },
  cs: { title: 'Globální trhy', subtitle: 'Sledujte tradiční finanční trhy společně s kryptoměnami.', all: 'Vše', metals: 'Kovy', energy: 'Energie', indices: 'Indexy', forex: 'Forex', agriculture: 'Zemědělství', watch: 'Trhy', chart: 'Graf trhu', source: 'Poskytovatel dat', provider: 'TradingView', latency: 'Kotace mohou být podle burzy a poskytovatele zpožděné.', disclaimer: 'Pouze informativní tržní data. Nejde o nabídku, obchodní službu ani investiční doporučení.', select: 'Vyberte instrument', search: 'Hledat trhy…', instruments: 'instrumentů', external: 'Otevřít v TradingView' },
  ro: { title: 'Piețe globale', subtitle: 'Urmărește piețele financiare tradiționale alături de crypto.', all: 'Toate', metals: 'Metale', energy: 'Energie', indices: 'Indici', forex: 'Forex', agriculture: 'Agricultură', watch: 'Piețe', chart: 'Grafic', source: 'Furnizor de date', provider: 'TradingView', latency: 'Cotațiile pot avea întârzieri în funcție de bursă și furnizor.', disclaimer: 'Doar date informative. Nu reprezintă ofertă, serviciu de tranzacționare sau recomandare de investiții.', select: 'Selectează instrumentul', search: 'Caută piețe…', instruments: 'instrumente', external: 'Deschide în TradingView' }
}

const CATEGORY_KEYS = ['all', 'metals', 'energy', 'indices', 'forex', 'agriculture']

let tradingViewWebComponentPromise

function loadTradingViewWebComponent() {
  if (!tradingViewWebComponentPromise) {
    tradingViewWebComponentPromise = new Promise((resolve, reject) => {
      if (customElements.get('tv-advanced-chart')) {
        resolve()
        return
      }

      const existingScript = document.querySelector('script[data-tv-advanced-chart]')
      if (existingScript) {
        existingScript.addEventListener('load', resolve, { once: true })
        existingScript.addEventListener('error', reject, { once: true })
        return
      }

      const script = document.createElement('script')
      script.type = 'module'
      script.src = 'https://widgets.tradingview-widget.com/w/en/tv-advanced-chart.js'
      script.dataset.tvAdvancedChart = 'true'
      script.addEventListener('load', resolve, { once: true })
      script.addEventListener('error', reject, { once: true })
      document.head.appendChild(script)
    })
  }

  return tradingViewWebComponentPromise
}

function TradingViewWidget({ symbol, language, category }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    container.replaceChildren()

    const loading = document.createElement('div')
    loading.className = 'gm-chart-loading'
    loading.textContent = 'Loading TradingView chart…'
    container.appendChild(loading)

    loadTradingViewWebComponent()
      .then(() => {
        if (cancelled) return

        const chart = document.createElement('tv-advanced-chart')
        chart.setAttribute('symbol', symbol)
        chart.setAttribute('interval', '1D')
        chart.setAttribute('timezone', 'Etc/UTC')
        chart.setAttribute('theme', 'dark')
        chart.setAttribute('locale', language === 'ru' || language === 'uk' ? 'ru' : language)
        chart.setAttribute('allow-symbol-change', 'true')
        chart.style.width = '100%'
        chart.style.height = '100%'
        container.replaceChildren(chart)
      })
      .catch(() => {
        if (cancelled) return
        const error = document.createElement('div')
        error.className = 'gm-chart-loading'
        error.textContent = 'TradingView chart could not be loaded. Please try again.'
        container.replaceChildren(error)
      })

    return () => {
      cancelled = true
      container.replaceChildren()
    }
  }, [symbol, language])

  return <div className="gm-chart-frame gm-chart-web-component" ref={containerRef} aria-label={category} />
}

export default function GlobalMarkets({ language = 'en' }) {
  const copy = COPY[language] || COPY.en
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState('gold')
  const [search, setSearch] = useState('')
  const selected = MARKETS.find((item) => item.id === selectedId) || MARKETS[0]
  const visibleMarkets = useMemo(() => MARKETS.filter((item) => (
    (category === 'all' || item.category === category) &&
    (item.name.toLowerCase().includes(search.toLowerCase()) || item.symbol.toLowerCase().includes(search.toLowerCase()))
  )), [category, search])

  useEffect(() => {
    if (visibleMarkets.length && !visibleMarkets.some((item) => item.id === selectedId)) {
      setSelectedId(visibleMarkets[0].id)
    }
  }, [visibleMarkets, selectedId])

  return (
    <main className="global-markets-page">
      <section className="gm-heading">
        <div>
          <div className="gm-eyebrow">COINPILOT / GLOBAL MARKETS</div>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </div>
        <div className="gm-provider-pill"><span /> {copy.provider}</div>
      </section>

      <section className="gm-category-row" aria-label={copy.title}>
        {CATEGORY_KEYS.map((key) => (
          <button key={key} className={category === key ? 'gm-category active' : 'gm-category'} onClick={() => setCategory(key)}>
            {copy[key]}
          </button>
        ))}
      </section>

      <section className="gm-layout">
        <aside className="gm-market-panel">
          <div className="gm-panel-heading">
            <div><h2>{copy.watch}</h2><span>{visibleMarkets.length} {copy.instruments}</span></div>
          </div>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={copy.search} aria-label={copy.search} />
          <div className="gm-instrument-list">
            {visibleMarkets.map((item) => (
              <button key={item.id} className={selectedId === item.id ? 'gm-instrument selected' : 'gm-instrument'} onClick={() => setSelectedId(item.id)}>
                <span className="gm-instrument-symbol">{item.name}</span>
                <span className="gm-instrument-meta">{item.symbol} <i>·</i> {item.unit}</span>
                <span className="gm-instrument-arrow">↗</span>
              </button>
            ))}
            {!visibleMarkets.length && <div className="gm-empty">No markets match this search.</div>}
          </div>
        </aside>

        <section className="gm-chart-panel">
          <div className="gm-chart-heading">
            <div><span>{copy.chart}</span><h2>{selected.name}</h2><small>{selected.symbol} · {selected.unit}</small></div>
            <a href={`https://www.tradingview.com/chart/?symbol=${encodeURIComponent(selected.symbol)}`} target="_blank" rel="noreferrer">{copy.external} ↗</a>
          </div>
          <TradingViewWidget symbol={selected.symbol} language={language} category={selected.category} />
          <div className="gm-source-row">
            <span>{copy.source}: <strong>{copy.provider}</strong></span>
            <span className="gm-delay-note">{copy.latency}</span>
          </div>
        </section>
      </section>

      <EconomicCalendar language={language} />

      <p className="gm-disclaimer">{copy.disclaimer}</p>
    </main>
  )
}
