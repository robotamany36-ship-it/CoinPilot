import { useEffect, useState } from 'react'
import './GlobalAlerts.css'

const STORAGE_KEY = 'coinpilot-global-market-alerts'
const INSTRUMENTS = [
  ['gold', 'Gold', 'XAUUSD'], ['silver', 'Silver', 'XAGUSD'],
  ['platinum', 'Platinum', 'XPTUSD'], ['palladium', 'Palladium', 'XPDUSD'],
  ['brent', 'Brent Crude', 'UKOIL'], ['wti', 'WTI Crude', 'USOIL'],
  ['gas', 'Natural Gas', 'NG1!'], ['sp500', 'S&P 500', 'SPX'],
  ['nasdaq', 'Nasdaq 100', 'NDX'], ['dow', 'Dow Jones', 'DJI'],
  ['dax', 'DAX 40', 'DAX'], ['ftse', 'FTSE 100', 'UKX'],
  ['nikkei', 'Nikkei 225', 'NI225'], ['eurusd', 'EUR / USD', 'EURUSD'],
  ['gbpusd', 'GBP / USD', 'GBPUSD'], ['usdjpy', 'USD / JPY', 'USDJPY'],
  ['usdchf', 'USD / CHF', 'USDCHF'], ['wheat', 'Wheat', 'ZW1!'],
  ['corn', 'Corn', 'ZC1!'], ['coffee', 'Coffee', 'KC1!'],
  ['cocoa', 'Cocoa', 'CC1!'], ['sugar', 'Sugar', 'SB1!']
]

const COPY = {
  en: {
    title: 'Global price alerts', subtitle: 'Create and manage target-price rules for traditional markets.',
    instrument: 'Instrument', condition: 'Condition', above: 'Rises to or above', below: 'Falls to or below',
    target: 'Target price', add: 'Save alert rule', list: 'Saved alert rules', empty: 'No alert rules yet.',
    remove: 'Remove', invalid: 'Enter a valid positive target price.',
    notice: 'Beta: rules are saved in this browser only. Live price monitoring and push notifications are not connected yet. TradingView chart prices may be delayed.',
    local: 'Saved locally', count: 'rules'
  },
  ru: {
    title: 'Оповещения мировых рынков', subtitle: 'Создавайте и управляйте условиями достижения целевой цены.',
    instrument: 'Инструмент', condition: 'Условие', above: 'Цена поднимется до или выше', below: 'Цена опустится до или ниже',
    target: 'Целевая цена', add: 'Сохранить условие', list: 'Сохранённые условия', empty: 'Пока нет сохранённых условий.',
    remove: 'Удалить', invalid: 'Введите корректную цену больше нуля.',
    notice: 'Бета-версия: условия сохраняются только в этом браузере. Проверка рыночных цен и push-уведомления пока не подключены. Котировки TradingView могут иметь задержку.',
    local: 'Сохранено локально', count: 'условий'
  },
  de: {
    title: 'Globale Kursalarme', subtitle: 'Zielkursregeln für traditionelle Märkte erstellen und verwalten.',
    instrument: 'Instrument', condition: 'Bedingung', above: 'Steigt auf oder über', below: 'Fällt auf oder unter',
    target: 'Zielkurs', add: 'Alarmregel speichern', list: 'Gespeicherte Regeln', empty: 'Noch keine Alarmregeln.',
    remove: 'Entfernen', invalid: 'Geben Sie einen gültigen positiven Zielkurs ein.',
    notice: 'Beta: Regeln werden nur in diesem Browser gespeichert. Live-Kursüberwachung und Push-Mitteilungen sind noch nicht verbunden. TradingView-Kurse können verzögert sein.',
    local: 'Lokal gespeichert', count: 'Regeln'
  },
  uk: {
    title: 'Сповіщення світових ринків', subtitle: 'Створюйте умови досягнення цільової ціни.',
    instrument: 'Інструмент', condition: 'Умова', above: 'Ціна зросте до або вище', below: 'Ціна впаде до або нижче',
    target: 'Цільова ціна', add: 'Зберегти умову', list: 'Збережені умови', empty: 'Поки немає збережених умов.',
    remove: 'Видалити', invalid: 'Введіть коректну ціну більше нуля.',
    notice: 'Бета-версія: умови зберігаються лише в цьому браузері. Перевірку ринкових цін і push-сповіщення ще не підключено. Котирування TradingView можуть мати затримку.',
    local: 'Збережено локально', count: 'умов'
  }
}

function readRules() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export default function GlobalAlerts({ language = 'en' }) {
  const t = COPY[language] || COPY.en
  const [rules, setRules] = useState(readRules)
  const [instrument, setInstrument] = useState('gold')
  const [condition, setCondition] = useState('above')
  const [target, setTarget] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(rules)) } catch { /* storage may be unavailable */ }
  }, [rules])

  const addRule = (event) => {
    event.preventDefault()
    const value = Number(target)
    if (!Number.isFinite(value) || value <= 0) {
      setError(t.invalid)
      return
    }
    const selected = INSTRUMENTS.find((item) => item[0] === instrument)
    setRules((current) => [{
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      instrument, name: selected[1], ticker: selected[2], condition, target: value,
      createdAt: new Date().toISOString()
    }, ...current])
    setTarget('')
    setError('')
  }

  return (
    <section className="global-alerts">
      <div className="ga-heading">
        <div><span className="ga-eyebrow">COINPILOT / ALERTS</span><h2>{t.title}</h2><p>{t.subtitle}</p></div>
        <span className="ga-local-badge">{t.local}</span>
      </div>
      <form className="ga-form" onSubmit={addRule}>
        <label>{t.instrument}
          <select value={instrument} onChange={(event) => setInstrument(event.target.value)}>
            {INSTRUMENTS.map((item) => <option key={item[0]} value={item[0]}>{item[1]} · {item[2]}</option>)}
          </select>
        </label>
        <label>{t.condition}
          <select value={condition} onChange={(event) => setCondition(event.target.value)}>
            <option value="above">{t.above}</option><option value="below">{t.below}</option>
          </select>
        </label>
        <label>{t.target}
          <input type="number" min="0" step="any" value={target} onChange={(event) => setTarget(event.target.value)} placeholder="e.g. 2500" />
        </label>
        <button type="submit">{t.add}</button>
      </form>
      {error && <p className="ga-error" role="alert">{error}</p>}
      <div className="ga-list-heading"><h3>{t.list}</h3><span>{rules.length} {t.count}</span></div>
      {rules.length === 0 ? <p className="ga-empty">{t.empty}</p> : (
        <div className="ga-rules">
          {rules.map((rule) => (
            <article className="ga-rule" key={rule.id}>
              <div><strong>{rule.name}</strong><small>{rule.ticker}</small></div>
              <span className="ga-condition">{rule.condition === 'above' ? '↑' : '↓'} {rule.condition === 'above' ? t.above : t.below}</span>
              <strong className="ga-target">{Number(rule.target).toLocaleString(undefined, { maximumFractionDigits: 8 })}</strong>
              <button type="button" className="ga-remove" onClick={() => setRules((current) => current.filter((item) => item.id !== rule.id))}>{t.remove}</button>
            </article>
          ))}
        </div>
      )}
      <p className="ga-notice">{t.notice}</p>
    </section>
  )
}
