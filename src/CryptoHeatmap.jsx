import { useState } from 'react'
import './CryptoHeatmap.css'

const copy = {
  en: { title: 'Crypto Heatmap', subtitle: 'Market performance by market capitalization', all: 'All', gainers: 'Gainers', losers: 'Losers', empty: 'Market data is not available yet', cap: 'Market cap', change: '24h change' },
  de: { title: 'Krypto-Heatmap', subtitle: 'Marktentwicklung nach Marktkapitalisierung', all: 'Alle', gainers: 'Gewinner', losers: 'Verlierer', empty: 'Marktdaten sind noch nicht verfügbar', cap: 'Marktkapitalisierung', change: 'Änderung 24 Std.' },
  ru: { title: 'Тепловая карта крипторынка', subtitle: 'Динамика рынка с учётом капитализации', all: 'Все', gainers: 'Растут', losers: 'Падают', empty: 'Рыночные данные пока недоступны', cap: 'Капитализация', change: 'Изменение за 24 ч' },
  uk: { title: 'Теплова карта крипторинку', subtitle: 'Динаміка ринку з урахуванням капіталізації', all: 'Усі', gainers: 'Зростають', losers: 'Падають', empty: 'Ринкові дані поки недоступні', cap: 'Капіталізація', change: 'Зміна за 24 год' },
  es: { title: 'Mapa de calor cripto', subtitle: 'Rendimiento del mercado según capitalización', all: 'Todos', gainers: 'Alzas', losers: 'Bajas', empty: 'Datos de mercado aún no disponibles', cap: 'Capitalización', change: 'Cambio 24 h' },
  fr: { title: 'Carte thermique crypto', subtitle: 'Performance selon la capitalisation boursière', all: 'Tout', gainers: 'Hausse', losers: 'Baisse', empty: 'Données de marché indisponibles', cap: 'Capitalisation', change: 'Variation 24 h' },
  pt: { title: 'Mapa de calor cripto', subtitle: 'Desempenho por capitalização de mercado', all: 'Todos', gainers: 'Em alta', losers: 'Em baixa', empty: 'Dados de mercado indisponíveis', cap: 'Capitalização', change: 'Variação 24 h' },
  tr: { title: 'Kripto Isı Haritası', subtitle: 'Piyasa değerine göre piyasa performansı', all: 'Tümü', gainers: 'Yükselenler', losers: 'Düşenler', empty: 'Piyasa verisi henüz mevcut değil', cap: 'Piyasa değeri', change: '24 saatlik değişim' },
  pl: { title: 'Mapa rynku krypto', subtitle: 'Wyniki rynku według kapitalizacji', all: 'Wszystkie', gainers: 'Wzrosty', losers: 'Spadki', empty: 'Dane rynkowe są niedostępne', cap: 'Kapitalizacja', change: 'Zmiana 24 h' },
  cs: { title: 'Tepelná mapa kryptoměn', subtitle: 'Výkonnost trhu podle kapitalizace', all: 'Vše', gainers: 'Růstové', losers: 'Klesající', empty: 'Tržní data zatím nejsou dostupná', cap: 'Kapitalizace', change: 'Změna za 24 h' },
  ro: { title: 'Hartă termică cripto', subtitle: 'Performanța pieței după capitalizare', all: 'Toate', gainers: 'În creștere', losers: 'În scădere', empty: 'Datele pieței nu sunt disponibile', cap: 'Capitalizare', change: 'Modificare 24 h' },
  it: { title: 'Mappa termica cripto', subtitle: 'Andamento per capitalizzazione di mercato', all: 'Tutti', gainers: 'In rialzo', losers: 'In ribasso', empty: 'Dati di mercato non disponibili', cap: 'Capitalizzazione', change: 'Variazione 24 h' },
  nl: { title: 'Crypto heatmap', subtitle: 'Marktprestaties op basis van marktkapitalisatie', all: 'Alles', gainers: 'Stijgers', losers: 'Dalers', empty: 'Marktgegevens zijn niet beschikbaar', cap: 'Marktkapitalisatie', change: 'Verandering 24 u' },
  el: { title: 'Θερμικός χάρτης crypto', subtitle: 'Απόδοση αγοράς βάσει κεφαλαιοποίησης', all: 'Όλα', gainers: 'Άνοδος', losers: 'Πτώση', empty: 'Τα δεδομένα αγοράς δεν είναι διαθέσιμα', cap: 'Κεφαλαιοποίηση', change: 'Μεταβολή 24 ωρών' },
  sk: { title: 'Tepelná mapa kryptomien', subtitle: 'Výkonnosť trhu podľa kapitalizácie', all: 'Všetky', gainers: 'Rastúce', losers: 'Klesajúce', empty: 'Trhové údaje zatiaľ nie sú dostupné', cap: 'Kapitalizácia', change: 'Zmena za 24 h' },
  hu: { title: 'Kriptovaluta hőtérkép', subtitle: 'Piaci teljesítmény piaci kapitalizáció szerint', all: 'Mind', gainers: 'Emelkedők', losers: 'Esők', empty: 'A piaci adatok nem érhetők el', cap: 'Piaci kapitalizáció', change: '24 órás változás' },
  hr: { title: 'Toplinska karta kripta', subtitle: 'Učinak tržišta prema kapitalizaciji', all: 'Sve', gainers: 'Rast', losers: 'Pad', empty: 'Tržišni podaci nisu dostupni', cap: 'Kapitalizacija', change: 'Promjena u 24 h' },
  sl: { title: 'Toplotni zemljevid kripta', subtitle: 'Uspešnost trga glede na kapitalizacijo', all: 'Vse', gainers: 'Rast', losers: 'Padec', empty: 'Tržni podatki niso na voljo', cap: 'Tržna kapitalizacija', change: 'Sprememba v 24 urah' },
  bg: { title: 'Топлинна карта на крипто пазара', subtitle: 'Пазарно представяне според капитализацията', all: 'Всички', gainers: 'Печеливши', losers: 'Губещи', empty: 'Пазарните данни не са налични', cap: 'Капитализация', change: 'Промяна за 24 ч.' },
  sv: { title: 'Krypto-värmekarta', subtitle: 'Marknadsutveckling efter börsvärde', all: 'Alla', gainers: 'Uppgångar', losers: 'Nedgångar', empty: 'Marknadsdata är inte tillgänglig', cap: 'Börsvärde', change: 'Förändring 24 h' },
  da: { title: 'Krypto-varmekort', subtitle: 'Markedsudvikling efter markedsværdi', all: 'Alle', gainers: 'Stigninger', losers: 'Fald', empty: 'Markedsdata er ikke tilgængelige', cap: 'Markedsværdi', change: 'Ændring 24 t' },
  no: { title: 'Krypto-varmekart', subtitle: 'Markedsutvikling etter markedsverdi', all: 'Alle', gainers: 'Oppgang', losers: 'Nedgang', empty: 'Markedsdata er ikke tilgjengelig', cap: 'Markedsverdi', change: 'Endring 24 t' },
  fi: { title: 'Krypton lämpökartta', subtitle: 'Markkinoiden kehitys markkina-arvon mukaan', all: 'Kaikki', gainers: 'Nousijat', losers: 'Laskijat', empty: 'Markkinatietoja ei ole saatavilla', cap: 'Markkina-arvo', change: 'Muutos 24 h' },
  et: { title: 'Krüptoturu soojuskaart', subtitle: 'Turu tootlus turukapitalisatsiooni järgi', all: 'Kõik', gainers: 'Tõusjad', losers: 'Langejad', empty: 'Turuandmed pole saadaval', cap: 'Turukapitalisatsioon', change: 'Muutus 24 h' },
  lv: { title: 'Kripto tirgus siltumkarte', subtitle: 'Tirgus veiktspēja pēc kapitalizācijas', all: 'Visi', gainers: 'Kāpums', losers: 'Kritums', empty: 'Tirgus dati nav pieejami', cap: 'Kapitalizācija', change: 'Izmaiņas 24 h' },
  lt: { title: 'Kriptovaliutų rinkos žemėlapis', subtitle: 'Rinkos pokyčiai pagal kapitalizaciją', all: 'Visos', gainers: 'Kylančios', losers: 'Krintančios', empty: 'Rinkos duomenys nepasiekiami', cap: 'Kapitalizacija', change: 'Pokytis per 24 val.' }
}

const compact = (value, locale) => {
  if (!Number.isFinite(value) || value <= 0) return '—'
  return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

export default function CryptoHeatmap({ coins = [], language = 'en', currency = 'usd', onSelectCoin }) {
  const [filter, setFilter] = useState('all')
  const labels = copy[language] || copy.en
  const locale = ({ en:'en-US', de:'de-DE', ru:'ru-RU', uk:'uk-UA', es:'es-ES', fr:'fr-FR', pt:'pt-PT', tr:'tr-TR', pl:'pl-PL', cs:'cs-CZ', ro:'ro-RO', it:'it-IT', nl:'nl-NL', el:'el-GR', sk:'sk-SK', hu:'hu-HU', hr:'hr-HR', sl:'sl-SI', bg:'bg-BG', sv:'sv-SE', da:'da-DK', no:'nb-NO', fi:'fi-FI', et:'et-EE', lv:'lv-LV', lt:'lt-LT' })[language] || 'en-US'
  const validCoins = coins.filter((coin) => Number.isFinite(coin.market_cap) && coin.market_cap > 0 && Number.isFinite(coin.price_change_percentage_24h))
  const visibleCoins = validCoins.filter((coin) => filter === 'all' || (filter === 'gainers' ? coin.price_change_percentage_24h >= 0 : coin.price_change_percentage_24h < 0)).slice(0, 100)
  const maxCap = Math.max(...visibleCoins.map((coin) => coin.market_cap), 1)

  return (
    <main className="heatmap-page">
      <header className="heatmap-heading">
        <div><span className="heatmap-eyebrow">COINPILOT · MARKET VISUALIZATION</span><h1>{labels.title}</h1><p>{labels.subtitle}</p></div>
        <div className="heatmap-filters" role="group" aria-label="Heatmap filters">
          {['all', 'gainers', 'losers'].map((value) => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{labels[value]}</button>)}
        </div>
      </header>
      {visibleCoins.length === 0 ? <div className="heatmap-empty">{labels.empty}</div> : (
        <div className="heatmap-grid">
          {visibleCoins.map((coin) => {
            const change = coin.price_change_percentage_24h
            const intensity = Math.min(Math.abs(change) / 12, 1)
            const background = change >= 0 ? `rgba(0, 190, 105, ${0.18 + intensity * 0.62})` : `rgba(210, 55, 75, ${0.18 + intensity * 0.62})`
            const width = Math.max(1, Math.min(3, Math.log10(coin.market_cap / maxCap * 1000 + 1)))
            return <button key={coin.id} className="heatmap-tile" style={{ background, flexGrow: width }} onClick={() => onSelectCoin?.(coin.id)} title={`${coin.name} · ${labels.cap}: ${compact(coin.market_cap, locale)} · ${labels.change}: ${change.toFixed(2)}%`}>
              <strong>{coin.symbol.toUpperCase()}</strong><span>{change > 0 ? '+' : ''}{change.toFixed(2)}%</span><small>{coin.name}</small>
            </button>
          })}
        </div>
      )}
      <p className="heatmap-footnote">CoinGecko · {labels.cap} determines tile size · 24h change determines color</p>
    </main>
  )
}
