
import { useEffect, useRef, useState } from 'react'
import './Alerts.css'

const alertTranslations = {
  ru: {
    label: 'COINPILOT TOOLS',
    title: 'Ценовые уведомления',
    subtitle: 'Создавай условия для отслеживания цены криптовалют.',
    newAlert: 'Новое уведомление',
    enabled: 'Уведомления браузера включены.',
    denied: 'Уведомления заблокированы в настройках браузера.',
    unsupported: 'Этот браузер не поддерживает уведомления.',
    enable: 'Включить уведомления браузера',
    coin: 'Криптовалюта',
    search: 'Найти монету...',
    currentPrice: 'Текущая цена',
    condition: 'Условие',
    above: 'Цена поднимется до или выше',
    below: 'Цена опустится до или ниже',
    targetPrice: 'Целевая цена',
    example: 'Например, 100000',
    create: 'Создать уведомление',
    myAlerts: 'Мои уведомления',
    empty: 'У тебя пока нет ценовых уведомлений.',
    target: 'Целевая цена',
    status: 'Статус',
    reached: 'Достигнута',
    waiting: 'Ожидание',
    higher: 'Выше',
    lower: 'Ниже',
    remove: 'Удалить',
    chooseCoin: 'Выбери криптовалюту.',
    invalidPrice: 'Введи корректную целевую цену.',
    disclaimer: 'Уведомления проверяются по последним загруженным данным CoinGecko. Проверка происходит при обновлении данных рынка. Это не торговый сигнал и не гарантия цены.',
    notificationBody: 'Цена достигла',
    count: 'уведомлений'
  },
  en: {
    label: 'COINPILOT TOOLS',
    title: 'Price alerts',
    subtitle: 'Create conditions to track cryptocurrency prices.',
    newAlert: 'New alert',
    enabled: 'Browser notifications are enabled.',
    denied: 'Notifications are blocked in your browser settings.',
    unsupported: 'This browser does not support notifications.',
    enable: 'Enable browser notifications',
    coin: 'Cryptocurrency',
    search: 'Search for a coin...',
    currentPrice: 'Current price',
    condition: 'Condition',
    above: 'Price rises to or above',
    below: 'Price falls to or below',
    targetPrice: 'Target price',
    example: 'For example, 100000',
    create: 'Create alert',
    myAlerts: 'My alerts',
    empty: 'You do not have any price alerts yet.',
    target: 'Target price',
    status: 'Status',
    reached: 'Reached',
    waiting: 'Waiting',
    higher: 'Above',
    lower: 'Below',
    remove: 'Remove',
    chooseCoin: 'Choose a cryptocurrency.',
    invalidPrice: 'Enter a valid target price.',
    disclaimer: 'Alerts are checked against the latest CoinGecko data. Checks happen when market data is refreshed. This is not a trading signal or a price guarantee.',
    notificationBody: 'Price reached',
    count: 'alerts'
  },
  de: {
    label: 'COINPILOT TOOLS',
    title: 'Preisalarme',
    subtitle: 'Erstelle Bedingungen zur Überwachung von Kryptowährungspreisen.',
    newAlert: 'Neuer Alarm',
    enabled: 'Browser-Benachrichtigungen sind aktiviert.',
    denied: 'Benachrichtigungen sind in den Browsereinstellungen blockiert.',
    unsupported: 'Dieser Browser unterstützt keine Benachrichtigungen.',
    enable: 'Browser-Benachrichtigungen aktivieren',
    coin: 'Kryptowährung',
    search: 'Coin suchen...',
    currentPrice: 'Aktueller Preis',
    condition: 'Bedingung',
    above: 'Preis steigt auf oder über',
    below: 'Preis fällt auf oder unter',
    targetPrice: 'Zielpreis',
    example: 'Zum Beispiel 100000',
    create: 'Alarm erstellen',
    myAlerts: 'Meine Alarme',
    empty: 'Du hast noch keine Preisalarme.',
    target: 'Zielpreis',
    status: 'Status',
    reached: 'Erreicht',
    waiting: 'Wartend',
    higher: 'Über',
    lower: 'Unter',
    remove: 'Entfernen',
    chooseCoin: 'Wähle eine Kryptowährung.',
    invalidPrice: 'Gib einen gültigen Zielpreis ein.',
    disclaimer: 'Alarme werden anhand der zuletzt geladenen CoinGecko-Daten geprüft. Die Prüfung erfolgt bei einer Aktualisierung der Marktdaten. Dies ist kein Handelssignal und keine Preisgarantie.',
    notificationBody: 'Preis erreicht',
    count: 'Alarme'
  },
  uk: {
    label: 'ІНСТРУМЕНТИ COINPILOT',
    title: 'Цінові сповіщення',
    subtitle: 'Створюй умови для відстеження цін криптовалют.',
    newAlert: 'Нове сповіщення',
    enabled: 'Сповіщення браузера увімкнені.',
    denied: 'Сповіщення заблоковані в налаштуваннях браузера.',
    unsupported: 'Цей браузер не підтримує сповіщення.',
    enable: 'Увімкнути сповіщення браузера',
    coin: 'Криптовалюта',
    search: 'Знайти монету...',
    currentPrice: 'Поточна ціна',
    condition: 'Умова',
    above: 'Ціна підніметься до або вище',
    below: 'Ціна опуститься до або нижче',
    targetPrice: 'Цільова ціна',
    example: 'Наприклад, 100000',
    create: 'Створити сповіщення',
    myAlerts: 'Мої сповіщення',
    empty: 'У тебе поки немає цінових сповіщень.',
    target: 'Цільова ціна',
    status: 'Статус',
    reached: 'Досягнута',
    waiting: 'Очікування',
    higher: 'Вище',
    lower: 'Нижче',
    remove: 'Видалити',
    chooseCoin: 'Обери криптовалюту.',
    invalidPrice: 'Введи коректну цільову ціну.',
    disclaimer: 'Сповіщення перевіряються за останніми завантаженими даними CoinGecko. Перевірка відбувається під час оновлення ринкових даних. Це не торговий сигнал і не гарантія ціни.',
    notificationBody: 'Ціна досягла',
    count: 'сповіщень'
  },
  es: {
    label: 'HERRAMIENTAS COINPILOT',
    title: 'Alertas de precio',
    subtitle: 'Crea condiciones para seguir los precios de las criptomonedas.',
    newAlert: 'Nueva alerta',
    enabled: 'Las notificaciones del navegador están activadas.',
    denied: 'Las notificaciones están bloqueadas en el navegador.',
    unsupported: 'Este navegador no admite notificaciones.',
    enable: 'Activar notificaciones del navegador',
    coin: 'Criptomoneda',
    search: 'Buscar moneda...',
    currentPrice: 'Precio actual',
    condition: 'Condición',
    above: 'El precio sube hasta o por encima de',
    below: 'El precio baja hasta o por debajo de',
    targetPrice: 'Precio objetivo',
    example: 'Por ejemplo, 100000',
    create: 'Crear alerta',
    myAlerts: 'Mis alertas',
    empty: 'Todavía no tienes alertas de precio.',
    target: 'Precio objetivo',
    status: 'Estado',
    reached: 'Alcanzado',
    waiting: 'En espera',
    higher: 'Por encima',
    lower: 'Por debajo',
    remove: 'Eliminar',
    chooseCoin: 'Elige una criptomoneda.',
    invalidPrice: 'Introduce un precio objetivo válido.',
    disclaimer: 'Las alertas se comprueban con los últimos datos cargados de CoinGecko. La comprobación se realiza cuando se actualizan los datos del mercado. No es una señal de trading ni una garantía de precio.',
    notificationBody: 'El precio ha alcanzado',
    count: 'alertas'
  },
  fr: {
    label: 'OUTILS COINPILOT',
    title: 'Alertes de prix',
    subtitle: 'Crée des conditions pour suivre les prix des cryptomonnaies.',
    newAlert: 'Nouvelle alerte',
    enabled: 'Les notifications du navigateur sont activées.',
    denied: 'Les notifications sont bloquées dans les paramètres du navigateur.',
    unsupported: 'Ce navigateur ne prend pas en charge les notifications.',
    enable: 'Activer les notifications du navigateur',
    coin: 'Cryptomonnaie',
    search: 'Rechercher une monnaie...',
    currentPrice: 'Prix actuel',
    condition: 'Condition',
    above: 'Le prix monte jusqu’à ou au-dessus de',
    below: 'Le prix descend jusqu’à ou en dessous de',
    targetPrice: 'Prix cible',
    example: 'Par exemple, 100000',
    create: 'Créer une alerte',
    myAlerts: 'Mes alertes',
    empty: 'Tu n’as pas encore d’alertes de prix.',
    target: 'Prix cible',
    status: 'Statut',
    reached: 'Atteint',
    waiting: 'En attente',
    higher: 'Au-dessus',
    lower: 'En dessous',
    remove: 'Supprimer',
    chooseCoin: 'Choisis une cryptomonnaie.',
    invalidPrice: 'Saisis un prix cible valide.',
    disclaimer: 'Les alertes sont vérifiées à partir des dernières données CoinGecko chargées. La vérification a lieu lors de l’actualisation des données du marché. Il ne s’agit pas d’un signal de trading ni d’une garantie de prix.',
    notificationBody: 'Le prix a atteint',
    count: 'alertes'
  },
  pt: {
    label: 'FERRAMENTAS COINPILOT',
    title: 'Alertas de preço',
    subtitle: 'Cria condições para acompanhar os preços das criptomoedas.',
    newAlert: 'Novo alerta',
    enabled: 'As notificações do navegador estão ativadas.',
    denied: 'As notificações estão bloqueadas nas definições do navegador.',
    unsupported: 'Este navegador não suporta notificações.',
    enable: 'Ativar notificações do navegador',
    coin: 'Criptomoeda',
    search: 'Procurar moeda...',
    currentPrice: 'Preço atual',
    condition: 'Condição',
    above: 'O preço sobe até ou acima de',
    below: 'O preço desce até ou abaixo de',
    targetPrice: 'Preço-alvo',
    example: 'Por exemplo, 100000',
    create: 'Criar alerta',
    myAlerts: 'Os meus alertas',
    empty: 'Ainda não tens alertas de preço.',
    target: 'Preço-alvo',
    status: 'Estado',
    reached: 'Atingido',
    waiting: 'A aguardar',
    higher: 'Acima',
    lower: 'Abaixo',
    remove: 'Remover',
    chooseCoin: 'Escolhe uma criptomoeda.',
    invalidPrice: 'Introduz um preço-alvo válido.',
    disclaimer: 'Os alertas são verificados com os dados mais recentes carregados do CoinGecko. A verificação ocorre quando os dados do mercado são atualizados. Isto não é um sinal de negociação nem uma garantia de preço.',
    notificationBody: 'O preço atingiu',
    count: 'alertas'
  },
  tr: {
    label: 'COINPILOT ARAÇLARI',
    title: 'Fiyat Uyarıları',
    subtitle: 'Kripto para fiyatlarını takip etmek için koşullar oluştur.',
    newAlert: 'Yeni uyarı',
    enabled: 'Tarayıcı bildirimleri etkin.',
    denied: 'Bildirimler tarayıcı ayarlarında engellenmiş.',
    unsupported: 'Bu tarayıcı bildirimleri desteklemiyor.',
    enable: 'Tarayıcı bildirimlerini etkinleştir',
    coin: 'Kripto para',
    search: 'Coin ara...',
    currentPrice: 'Güncel fiyat',
    condition: 'Koşul',
    above: 'Fiyat şu seviyeye veya üstüne çıkarsa',
    below: 'Fiyat şu seviyeye veya altına düşerse',
    targetPrice: 'Hedef fiyat',
    example: 'Örneğin, 100000',
    create: 'Uyarı oluştur',
    myAlerts: 'Uyarılarım',
    empty: 'Henüz fiyat uyarın yok.',
    target: 'Hedef fiyat',
    status: 'Durum',
    reached: 'Ulaşıldı',
    waiting: 'Bekleniyor',
    higher: 'Üstünde',
    lower: 'Altında',
    remove: 'Kaldır',
    chooseCoin: 'Bir kripto para seç.',
    invalidPrice: 'Geçerli bir hedef fiyat gir.',
    disclaimer: 'Uyarılar, yüklenen en son CoinGecko verileriyle kontrol edilir. Kontrol, piyasa verileri güncellendiğinde gerçekleşir. Bu bir işlem sinyali veya fiyat garantisi değildir.',
    notificationBody: 'Fiyat ulaştı',
    count: 'uyarı'
  }
}

const locales = {
  ru: 'ru-RU',
  en: 'en-US',
  de: 'de-DE',
  uk: 'uk-UA',
  es: 'es-ES',
  fr: 'fr-FR',
  pt: 'pt-PT',
  tr: 'tr-TR'
}

export default function Alerts({
  coins = [],
  currency = 'eur',
  language = 'ru'
}) {
  const [alerts, setAlerts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('coinpilot-alerts') || '[]'
      )
    } catch {
      return []
    }
  })

  const [coinId, setCoinId] = useState('bitcoin')
  const [targetPrice, setTargetPrice] = useState('')
  const [condition, setCondition] = useState('above')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  const [permission, setPermission] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission
    }
    return 'unsupported'
  })

  const notifiedIds = useRef(new Set())

  const t = alertTranslations[language] || alertTranslations.en
  const locale = locales[language] || 'en-US'

  useEffect(() => {
    localStorage.setItem('coinpilot-alerts', JSON.stringify(alerts))
  }, [alerts])

  const selectedCoin = coins.find((coin) => coin.id === coinId)

  const money = (value) => {
    if (value == null || !Number.isFinite(Number(value))) {
      return '—'
    }

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumSignificantDigits: 7
    }).format(value)
  }

  async function enableNotifications() {
    if (
      typeof window === 'undefined' ||
      !('Notification' in window)
    ) {
      setPermission('unsupported')
      return
    }

    try {
      const result = await Notification.requestPermission()
      setPermission(result)
    } catch {
      setPermission('denied')
    }
  }

  function addAlert(event) {
    event.preventDefault()
    setError('')

    const price = Number(targetPrice)

    if (!selectedCoin) {
      setError(t.chooseCoin)
      return
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError(t.invalidPrice)
      return
    }

    const newAlert = {
      id: `${Date.now()}-${Math.random()}`,
      coinId: selectedCoin.id,
      coinName: selectedCoin.name,
      symbol: selectedCoin.symbol,
      targetPrice: price,
      condition,
      createdAt: new Date().toISOString(),
      notified: false
    }

    setAlerts((current) => [...current, newAlert])
    setTargetPrice('')
  }

  function removeAlert(id) {
    notifiedIds.current.delete(id)
    setAlerts((current) =>
      current.filter((alert) => alert.id !== id)
    )
  }

  useEffect(() => {
    if (!coins.length || typeof window === 'undefined') return

    const reachedAlerts = alerts.filter((alert) => {
      if (alert.notified || notifiedIds.current.has(alert.id)) {
        return false
      }

      const coin = coins.find((item) => item.id === alert.coinId)

      if (!coin || coin.current_price == null) return false

      return alert.condition === 'above'
        ? coin.current_price >= alert.targetPrice
        : coin.current_price <= alert.targetPrice
    })

    if (!reachedAlerts.length) return

    reachedAlerts.forEach((alert) => {
      notifiedIds.current.add(alert.id)

      if (
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        new Notification(`CoinPilot: ${alert.coinName}`, {
          body: `${t.notificationBody} ${money(alert.targetPrice)}.`,
          icon: '/favicon.ico'
        })
      }
    })

    setAlerts((current) =>
      current.map((alert) =>
        notifiedIds.current.has(alert.id)
          ? { ...alert, notified: true }
          : alert
      )
    )
  }, [coins, alerts, currency, language])

  const query = search.trim().toLowerCase()

  const filteredCoins = coins
    .filter((coin) => {
      const name = (coin.name || '').toLowerCase()
      const symbol = (coin.symbol || '').toLowerCase()

      return (
        name.includes(query) ||
        symbol.includes(query)
      )
    })
    .slice(0, 100)

  return (
    <main className="alerts-page">
      <div className="alerts-heading">
        <p className="label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <section className="alerts-form">
        <h2>{t.newAlert}</h2>

        <div className="notification-permission">
          {permission === 'granted' ? (
            <p className="positive">{t.enabled}</p>
          ) : permission === 'denied' ? (
            <p className="negative">{t.denied}</p>
          ) : permission === 'unsupported' ? (
            <p>{t.unsupported}</p>
          ) : (
            <button
              type="button"
              onClick={enableNotifications}
            >
              {t.enable}
            </button>
          )}
        </div>

        <form onSubmit={addAlert}>
          <label htmlFor="alert-search">{t.coin}</label>

          <input
            id="alert-search"
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            id="alert-coin"
            value={coinId}
            onChange={(event) => setCoinId(event.target.value)}
            required
          >
            {filteredCoins.map((coin) => (
              <option key={coin.id} value={coin.id}>
                {coin.name} ({coin.symbol.toUpperCase()})
              </option>
            ))}
          </select>

          {selectedCoin && (
            <p>
              {t.currentPrice}:{' '}
              <strong>{money(selectedCoin.current_price)}</strong>
            </p>
          )}

          <label htmlFor="alert-condition">{t.condition}</label>

          <select
            id="alert-condition"
            value={condition}
            onChange={(event) => setCondition(event.target.value)}
          >
            <option value="above">{t.above}</option>
            <option value="below">{t.below}</option>
          </select>

          <label htmlFor="alert-price">
            {t.targetPrice} ({currency.toUpperCase()})
          </label>

          <input
            id="alert-price"
            type="number"
            min="0"
            step="any"
            placeholder={t.example}
            value={targetPrice}
            onChange={(event) => setTargetPrice(event.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={!selectedCoin}>
            {t.create}
          </button>
        </form>
      </section>

      <section className="alerts-list">
        <div className="alerts-list-heading">
          <h2>{t.myAlerts}</h2>
          <span>{alerts.length}</span>
        </div>

        {alerts.length === 0 ? (
          <p className="status-message">{t.empty}</p>
        ) : (
          alerts.map((alert) => {
            const coin = coins.find(
              (item) => item.id === alert.coinId
            )

            const currentPrice = coin?.current_price

            const reached =
              currentPrice != null &&
              (alert.condition === 'above'
                ? currentPrice >= alert.targetPrice
                : currentPrice <= alert.targetPrice)

            return (
              <div className="alert-item" key={alert.id}>
                <div>
                  <strong>{alert.coinName}</strong>
                  <span>{alert.symbol.toUpperCase()}</span>
                </div>

                <div>
                  <span>{t.currentPrice}</span>
                  <strong>{money(currentPrice)}</strong>
                </div>

                <div>
                  <span>{t.target}</span>
                  <strong>{money(alert.targetPrice)}</strong>
                </div>

                <div>
                  <span>{t.condition}</span>
                  <strong>
                    {alert.condition === 'above' ? t.higher : t.lower}
                  </strong>
                </div>

                <div>
                  <span>{t.status}</span>
                  <strong className={reached ? 'positive' : ''}>
                    {reached ? t.reached : t.waiting}
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() => removeAlert(alert.id)}
                >
                  {t.remove}
                </button>
              </div>
            )
          })
        )}
      </section>

      <p className="alerts-disclaimer">
        {t.disclaimer}
      </p>
    </main>
  )
}
