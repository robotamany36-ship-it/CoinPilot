import { useEffect, useRef } from 'react'
import './EconomicCalendar.css'

const CALENDAR_COPY = {
  en: { title: 'Economic calendar', subtitle: 'Upcoming economic releases and announcements from major economies.', source: 'Calendar data by TradingView', note: 'Event times, estimates and availability are provided by TradingView and may change.' },
  ru: { title: 'Экономический календарь', subtitle: 'Предстоящие экономические публикации и объявления крупнейших экономик.', source: 'Данные календаря: TradingView', note: 'Время событий, прогнозы и доступность данных предоставляет TradingView; они могут изменяться.' },
  de: { title: 'Wirtschaftskalender', subtitle: 'Bevorstehende Wirtschaftsdaten und Ankündigungen der wichtigsten Volkswirtschaften.', source: 'Kalenderdaten von TradingView', note: 'Zeitangaben, Prognosen und Verfügbarkeit stammen von TradingView und können sich ändern.' },
  uk: { title: 'Економічний календар', subtitle: 'Майбутні економічні публікації та оголошення провідних економік.', source: 'Дані календаря: TradingView', note: 'Час подій, прогнози та доступність надає TradingView; вони можуть змінюватися.' },
  es: { title: 'Calendario económico', subtitle: 'Próximas publicaciones y anuncios económicos de las principales economías.', source: 'Datos del calendario: TradingView', note: 'Los horarios, previsiones y la disponibilidad proceden de TradingView y pueden cambiar.' },
  fr: { title: 'Calendrier économique', subtitle: 'Prochaines publications et annonces économiques des principales économies.', source: 'Données du calendrier : TradingView', note: 'Les horaires, prévisions et disponibilités sont fournis par TradingView et peuvent changer.' },
  pt: { title: 'Calendário económico', subtitle: 'Próximas divulgações e anúncios económicos das principais economias.', source: 'Dados do calendário: TradingView', note: 'Horários, previsões e disponibilidade são fornecidos pela TradingView e podem mudar.' },
  it: { title: 'Calendario economico', subtitle: 'Prossime pubblicazioni e comunicazioni economiche delle principali economie.', source: 'Dati del calendario: TradingView', note: 'Orari, previsioni e disponibilità sono forniti da TradingView e possono cambiare.' },
  nl: { title: 'Economische kalender', subtitle: 'Aankomende economische publicaties en aankondigingen van grote economieën.', source: 'Kalendergegevens van TradingView', note: 'Tijden, ramingen en beschikbaarheid worden door TradingView geleverd en kunnen wijzigen.' },
  pl: { title: 'Kalendarz ekonomiczny', subtitle: 'Nadchodzące publikacje i komunikaty gospodarcze największych gospodarek.', source: 'Dane kalendarza: TradingView', note: 'Godziny, prognozy i dostępność danych pochodzą z TradingView i mogą się zmieniać.' },
  cs: { title: 'Ekonomický kalendář', subtitle: 'Nadcházející ekonomické zprávy a oznámení hlavních ekonomik.', source: 'Data kalendáře: TradingView', note: 'Časy událostí, odhady a dostupnost poskytuje TradingView a mohou se měnit.' },
  ro: { title: 'Calendar economic', subtitle: 'Publicații și anunțuri economice viitoare din principalele economii.', source: 'Date calendar: TradingView', note: 'Orele, estimările și disponibilitatea sunt furnizate de TradingView și se pot modifica.' }
}

const LOCALES = { en: 'en', ru: 'ru', de: 'de', uk: 'en', es: 'es', fr: 'fr', pt: 'pt', it: 'it', nl: 'nl', pl: 'pl', cs: 'cs', ro: 'ro' }

export default function EconomicCalendar({ language = 'en' }) {
  const containerRef = useRef(null)
  const copy = CALENDAR_COPY[language] || CALENDAR_COPY.en

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ''
    container.classList.add('tradingview-widget-container')

    const widget = document.createElement('div')
    widget.className = 'tradingview-widget-container__widget'
    widget.style.width = '100%'
    widget.style.height = '100%'
    container.appendChild(widget)

    const attribution = document.createElement('div')
    attribution.className = 'economic-calendar-attribution'
    const link = document.createElement('a')
    link.href = 'https://www.tradingview.com/economic-calendar/'
    link.target = '_blank'
    link.rel = 'noopener nofollow noreferrer'
    link.textContent = 'Economic Calendar by TradingView'
    attribution.appendChild(link)
    container.appendChild(attribution)

    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-events.js'
    script.async = true
    script.type = 'text/javascript'
    script.text = JSON.stringify({
      colorTheme: 'dark',
      isTransparent: false,
      locale: LOCALES[language] || 'en',
      countryFilter: 'us,ca,eu,ch,gb,au,cn,nz,jp',
      width: '100%',
      height: '100%',
      importanceFilter: '-1,0,1'
    })
    container.appendChild(script)

    return () => { container.innerHTML = '' }
  }, [language])

  return (
    <section className="economic-calendar-section">
      <div className="economic-calendar-heading">
        <div>
          <div className="economic-calendar-eyebrow">COINPILOT / MACRO</div>
          <h2>{copy.title}</h2>
          <p>{copy.subtitle}</p>
        </div>
        <span className="economic-calendar-provider">TradingView</span>
      </div>
      <div className="economic-calendar-frame" ref={containerRef} />
      <div className="economic-calendar-footer">
        <span>{copy.source}</span>
        <span>{copy.note}</span>
      </div>
    </section>
  )
}
