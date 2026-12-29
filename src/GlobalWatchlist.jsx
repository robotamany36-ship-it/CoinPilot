import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import { GLOBAL_MARKETS } from './GlobalMarkets'
import './GlobalWatchlist.css'

const COPY = {
  en: { title: 'Global assets', description: 'Keep your favorite metals, energy products, indices, forex pairs and commodities together.', add: 'Add a market', search: 'Search global markets…', remove: 'Remove', chart: 'View chart', empty: 'Your global watchlist is empty. Add markets below.', saved: 'Saved on this device', syncing: 'Synchronizing…', synced: 'Global watchlist synchronized', error: 'Could not synchronize global watchlist', count: 'assets', categories: { metals: 'Metals', energy: 'Energy', indices: 'Indices', forex: 'Forex', agriculture: 'Agriculture' } },
  ru: { title: 'Мировые активы', description: 'Собери в одном месте металлы, энергоресурсы, индексы, валютные пары и сырьевые товары.', add: 'Добавить рынок', search: 'Поиск мировых рынков…', remove: 'Удалить', chart: 'Открыть график', empty: 'Список мировых активов пока пуст. Добавь инструменты ниже.', saved: 'Сохранено на этом устройстве', syncing: 'Синхронизация…', synced: 'Список мировых активов синхронизирован', error: 'Не удалось синхронизировать список мировых активов', count: 'активов', categories: { metals: 'Металлы', energy: 'Энергоресурсы', indices: 'Индексы', forex: 'Forex', agriculture: 'Сырьевые товары' } },
  de: { title: 'Globale Vermögenswerte', description: 'Metalle, Energie, Indizes, Forex-Paare und Rohstoffe an einem Ort verfolgen.', add: 'Markt hinzufügen', search: 'Globale Märkte suchen…', remove: 'Entfernen', chart: 'Chart ansehen', empty: 'Deine globale Merkliste ist leer. Füge unten Märkte hinzu.', saved: 'Auf diesem Gerät gespeichert', syncing: 'Synchronisierung…', synced: 'Globale Merkliste synchronisiert', error: 'Globale Merkliste konnte nicht synchronisiert werden', count: 'Werte', categories: { metals: 'Metalle', energy: 'Energie', indices: 'Indizes', forex: 'Forex', agriculture: 'Rohstoffe' } },
  uk: { title: 'Світові активи', description: 'Збирай в одному місці метали, енергоресурси, індекси, валютні пари та сировину.', add: 'Додати ринок', search: 'Пошук світових ринків…', remove: 'Видалити', chart: 'Відкрити графік', empty: 'Список світових активів порожній. Додай інструменти нижче.', saved: 'Збережено на цьому пристрої', syncing: 'Синхронізація…', synced: 'Список світових активів синхронізовано', error: 'Не вдалося синхронізувати список світових активів', count: 'активів', categories: { metals: 'Метали', energy: 'Енергоресурси', indices: 'Індекси', forex: 'Forex', agriculture: 'Сировина' } },
  fr: { title: 'Actifs mondiaux', description: 'Suivez métaux, énergie, indices, paires Forex et matières premières au même endroit.', add: 'Ajouter un marché', search: 'Rechercher des marchés…', remove: 'Supprimer', chart: 'Voir le graphique', empty: 'Votre liste mondiale est vide. Ajoutez des marchés ci-dessous.', saved: 'Enregistré sur cet appareil', syncing: 'Synchronisation…', synced: 'Liste mondiale synchronisée', error: 'Impossible de synchroniser la liste mondiale', count: 'actifs', categories: { metals: 'Métaux', energy: 'Énergie', indices: 'Indices', forex: 'Forex', agriculture: 'Matières premières' } },
  es: { title: 'Activos globales', description: 'Sigue metales, energía, índices, pares Forex y materias primas en un solo lugar.', add: 'Añadir mercado', search: 'Buscar mercados…', remove: 'Eliminar', chart: 'Ver gráfico', empty: 'Tu lista global está vacía. Añade mercados abajo.', saved: 'Guardado en este dispositivo', syncing: 'Sincronizando…', synced: 'Lista global sincronizada', error: 'No se pudo sincronizar la lista global', count: 'activos', categories: { metals: 'Metales', energy: 'Energía', indices: 'Índices', forex: 'Forex', agriculture: 'Materias primas' } },
  pl: { title: 'Aktywa globalne', description: 'Śledź metale, energię, indeksy, pary Forex i surowce w jednym miejscu.', add: 'Dodaj rynek', search: 'Szukaj rynków…', remove: 'Usuń', chart: 'Zobacz wykres', empty: 'Lista globalna jest pusta. Dodaj rynki poniżej.', saved: 'Zapisano na tym urządzeniu', syncing: 'Synchronizowanie…', synced: 'Lista globalna zsynchronizowana', error: 'Nie udało się zsynchronizować listy globalnej', count: 'aktywów', categories: { metals: 'Metale', energy: 'Energia', indices: 'Indeksy', forex: 'Forex', agriculture: 'Surowce' } },
  cs: { title: 'Globální aktiva', description: 'Sledujte kovy, energie, indexy, měnové páry Forex a komodity na jednom místě.', add: 'Přidat trh', search: 'Hledat trhy…', remove: 'Odebrat', chart: 'Zobrazit graf', empty: 'Globální seznam je prázdný. Přidejte trhy níže.', saved: 'Uloženo v tomto zařízení', syncing: 'Synchronizace…', synced: 'Globální seznam synchronizován', error: 'Globální seznam se nepodařilo synchronizovat', count: 'aktiv', categories: { metals: 'Kovy', energy: 'Energie', indices: 'Indexy', forex: 'Forex', agriculture: 'Komodity' } },
  ro: { title: 'Active globale', description: 'Urmărește metale, energie, indici, perechi Forex și materii prime într-un singur loc.', add: 'Adaugă o piață', search: 'Caută piețe…', remove: 'Elimină', chart: 'Vezi graficul', empty: 'Lista globală este goală. Adaugă piețe mai jos.', saved: 'Salvat pe acest dispozitiv', syncing: 'Se sincronizează…', synced: 'Lista globală a fost sincronizată', error: 'Lista globală nu a putut fi sincronizată', count: 'active', categories: { metals: 'Metale', energy: 'Energie', indices: 'Indici', forex: 'Forex', agriculture: 'Materii prime' } },
  it: { title: 'Asset globali', description: 'Segui metalli, energia, indici, coppie Forex e materie prime in un unico posto.', add: 'Aggiungi mercato', search: 'Cerca mercati…', remove: 'Rimuovi', chart: 'Apri grafico', empty: 'La lista globale è vuota. Aggiungi mercati qui sotto.', saved: 'Salvato su questo dispositivo', syncing: 'Sincronizzazione…', synced: 'Lista globale sincronizzata', error: 'Impossibile sincronizzare la lista globale', count: 'asset', categories: { metals: 'Metalli', energy: 'Energia', indices: 'Indici', forex: 'Forex', agriculture: 'Materie prime' } },
  nl: { title: 'Wereldwijde activa', description: 'Volg metalen, energie, indices, Forex-paren en grondstoffen op één plek.', add: 'Markt toevoegen', search: 'Markten zoeken…', remove: 'Verwijderen', chart: 'Grafiek bekijken', empty: 'Je wereldwijde volglijst is leeg. Voeg hieronder markten toe.', saved: 'Op dit apparaat opgeslagen', syncing: 'Synchroniseren…', synced: 'Wereldwijde volglijst gesynchroniseerd', error: 'Volglijst synchroniseren mislukt', count: 'activa', categories: { metals: 'Metalen', energy: 'Energie', indices: 'Indices', forex: 'Forex', agriculture: 'Grondstoffen' } },
  pt: { title: 'Ativos globais', description: 'Acompanha metais, energia, índices, pares Forex e matérias-primas num só lugar.', add: 'Adicionar mercado', search: 'Pesquisar mercados…', remove: 'Remover', chart: 'Ver gráfico', empty: 'A lista global está vazia. Adiciona mercados abaixo.', saved: 'Guardado neste dispositivo', syncing: 'A sincronizar…', synced: 'Lista global sincronizada', error: 'Não foi possível sincronizar a lista global', count: 'ativos', categories: { metals: 'Metais', energy: 'Energia', indices: 'Índices', forex: 'Forex', agriculture: 'Matérias-primas' } },
  tr: { title: 'Küresel varlıklar', description: 'Metalleri, enerjiyi, endeksleri, Forex paritelerini ve emtiaları tek yerde izle.', add: 'Piyasa ekle', search: 'Piyasa ara…', remove: 'Kaldır', chart: 'Grafiği aç', empty: 'Küresel izleme listen boş. Aşağıdan piyasa ekle.', saved: 'Bu cihaza kaydedildi', syncing: 'Senkronize ediliyor…', synced: 'Küresel liste senkronize edildi', error: 'Küresel liste senkronize edilemedi', count: 'varlık', categories: { metals: 'Metaller', energy: 'Enerji', indices: 'Endeksler', forex: 'Forex', agriculture: 'Emtialar' } }
}

const CATEGORY_NAMES = {
  en: { metals: 'Metals', energy: 'Energy', indices: 'Indices', forex: 'Forex', agriculture: 'Agriculture' },
  ru: { metals: 'Металлы', energy: 'Энергоресурсы', indices: 'Индексы', forex: 'Forex', agriculture: 'Сырьевые товары' },
  de: { metals: 'Metalle', energy: 'Energie', indices: 'Indizes', forex: 'Forex', agriculture: 'Rohstoffe' }
}

function readLocal() {
  try {
    const value = JSON.parse(localStorage.getItem('coinpilot-global-watchlist') || '[]')
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

export default function GlobalWatchlist({ user, language = 'en', onOpenMarket }) {
  const t = COPY[language] || COPY.en
  const [ids, setIds] = useState(readLocal)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const locale = ({ en: 'en-US', de: 'de-DE', ru: 'ru-RU', uk: 'uk-UA' })[language] || 'en-US'

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!user?.id) {
        setIds(readLocal())
        setStatus('')
        return
      }
      setStatus('syncing')
      try {
        const localIds = readLocal()
        if (localIds.length) {
          const rows = localIds.map((id) => ({ user_id: user.id, coin_id: `global:${id}` }))
          const { error } = await supabase.from('watchlist_items').upsert(rows, { onConflict: 'user_id,coin_id' })
          if (error) throw error
        }
        const { data, error } = await supabase.from('watchlist_items').select('coin_id').eq('user_id', user.id).like('coin_id', 'global:%')
        if (error) throw error
        if (cancelled) return
        setIds((data || []).map((row) => row.coin_id.slice(7)))
        localStorage.removeItem('coinpilot-global-watchlist')
        setStatus('synced')
      } catch (error) {
        console.error('Global watchlist synchronization:', error)
        if (!cancelled) setStatus('error')
      }
    }
    load()
    return () => { cancelled = true }
  }, [user?.id])

  useEffect(() => {
    if (!user?.id) localStorage.setItem('coinpilot-global-watchlist', JSON.stringify(ids))
  }, [ids, user?.id])

  async function add(id) {
    if (ids.includes(id)) return
    setIds((current) => [...current, id])
    setSearch('')
    if (user?.id) {
      const { error } = await supabase.from('watchlist_items').upsert(
        { user_id: user.id, coin_id: `global:${id}` },
        { onConflict: 'user_id,coin_id' }
      )
      if (error) {
        console.error('Adding global watchlist item:', error)
        setIds((current) => current.filter((value) => value !== id))
        setStatus('error')
      } else setStatus('synced')
    }
  }

  async function remove(id) {
    setIds((current) => current.filter((value) => value !== id))
    if (user?.id) {
      const { error } = await supabase.from('watchlist_items').delete()
        .eq('user_id', user.id).eq('coin_id', `global:${id}`)
      if (error) {
        console.error('Removing global watchlist item:', error)
        setIds((current) => current.includes(id) ? current : [...current, id])
        setStatus('error')
      } else setStatus('synced')
    }
  }

  const favorites = GLOBAL_MARKETS.filter((market) => ids.includes(market.id))
  const candidates = useMemo(() => {
    const q = search.trim().toLowerCase()
    return GLOBAL_MARKETS.filter((market) => !ids.includes(market.id) && (
      !q || market.name.toLowerCase().includes(q) || market.symbol.toLowerCase().includes(q) || market.category.includes(q)
    )).slice(0, 10)
  }, [ids, search])

  return (
    <section className="watchlist-section global-watchlist-section">
      <div className="watchlist-section-heading">
        <div><h2>{t.title}</h2><p>{t.description}</p></div>
        <span>{ids.length} {t.count}</span>
      </div>
      {status && <p className="watchlist-sync-status">{status === 'syncing' ? t.syncing : status === 'synced' ? t.synced : t.error}</p>}
      {!user && <p className="watchlist-sync-status">{t.saved}</p>}

      {favorites.length ? (
        <div className="global-watchlist-grid">
          {favorites.map((market) => (
            <article className="global-watchlist-card" key={market.id}>
              <div className="global-watchlist-card-main">
                <strong>{market.name}</strong>
                <span>{market.symbol}</span>
                <small>{(CATEGORY_NAMES[language] || CATEGORY_NAMES.en)[market.category] || t.categories?.[market.category] || market.category} · {market.unit}</small>
              </div>
              <div className="global-watchlist-actions">
                <button type="button" onClick={() => onOpenMarket?.(market.id)}>{t.chart}</button>
                <button type="button" className="watchlist-remove" onClick={() => remove(market.id)}>{t.remove}</button>
              </div>
            </article>
          ))}
        </div>
      ) : <div className="watchlist-empty"><p>{t.empty}</p></div>}

      <h3 className="global-watchlist-add-title">{t.add}</h3>
      <input className="watchlist-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} aria-label={t.search} />
      <div className="watchlist-candidates">
        {candidates.map((market) => (
          <div className="watchlist-candidate" key={market.id}>
            <div className="watchlist-coin">
              <div><strong>{market.name}</strong><span>{market.symbol} · {market.unit}</span></div>
            </div>
            <button type="button" onClick={() => add(market.id)}>+ {t.add}</button>
          </div>
        ))}
      </div>
    </section>
  )
}
