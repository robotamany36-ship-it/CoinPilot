import { useMemo } from 'react'
import './NewsIntelligence.css'

const copy = {
  en: ['News intelligence', 'Coverage signals from the latest articles', 'Most covered assets', 'Positive articles', 'Negative articles', 'Mixed articles', 'Articles analyzed', 'articles', 'Keyword-based editorial signals only. They are not verified market impact, predictions, or investment advice.'],
  de: ['News-Analyse', 'Signale aus den neuesten Artikeln', 'Am häufigsten behandelte Assets', 'Positive Artikel', 'Negative Artikel', 'Gemischte Artikel', 'Analysierte Artikel', 'Artikel', 'Nur schlüsselwortbasierte redaktionelle Signale. Keine bestätigte Marktbewegung, Prognose oder Anlageberatung.'],
  ru: ['Аналитика новостей', 'Сигналы по последним публикациям', 'Чаще всего освещаемые активы', 'Позитивные статьи', 'Негативные статьи', 'Смешанные статьи', 'Проанализировано статей', 'статей', 'Это анализ ключевых слов в публикациях, а не подтверждённое влияние на рынок, прогноз или инвестиционная рекомендация.'],
  uk: ['Аналітика новин', 'Сигнали з останніх публікацій', 'Найчастіше висвітлювані активи', 'Позитивні статті', 'Негативні статті', 'Змішані статті', 'Проаналізовано статей', 'статей', 'Це аналіз ключових слів у публікаціях, а не підтверджений вплив на ринок, прогноз чи інвестиційна рекомендація.'],
  es: ['Análisis de noticias', 'Señales de los artículos recientes', 'Activos más cubiertos', 'Artículos positivos', 'Artículos negativos', 'Artículos mixtos', 'Artículos analizados', 'artículos', 'Señales editoriales basadas en palabras clave; no son impacto de mercado verificado, predicciones ni asesoramiento financiero.'],
  fr: ['Analyse des actualités', 'Signaux issus des derniers articles', 'Actifs les plus couverts', 'Articles positifs', 'Articles négatifs', 'Articles mixtes', 'Articles analysés', 'articles', 'Signaux éditoriaux fondés sur des mots-clés, pas un impact de marché vérifié, des prévisions ou un conseil financier.'],
  pt: ['Análise de notícias', 'Sinais dos artigos recentes', 'Ativos mais abordados', 'Artigos positivos', 'Artigos negativos', 'Artigos mistos', 'Artigos analisados', 'artigos', 'Sinais editoriais baseados em palavras-chave; não representam impacto de mercado verificado, previsões ou aconselhamento financeiro.'],
  tr: ['Haber analizi', 'Son makalelerden sinyaller', 'En çok ele alınan varlıklar', 'Olumlu makaleler', 'Olumsuz makaleler', 'Karma makaleler', 'Analiz edilen makaleler', 'makale', 'Yalnızca anahtar kelime tabanlı editoryal sinyaller; doğrulanmış piyasa etkisi, tahmin veya yatırım tavsiyesi değildir.'],
  pl: ['Analiza wiadomości', 'Sygnały z najnowszych artykułów', 'Najczęściej omawiane aktywa', 'Artykuły pozytywne', 'Artykuły negatywne', 'Artykuły mieszane', 'Przeanalizowane artykuły', 'artykułów', 'Sygnały redakcyjne oparte na słowach kluczowych, niepotwierdzony wpływ na rynek, prognozy ani porady inwestycyjne.'],
  cs: ['Analýza zpráv', 'Signály z nejnovějších článků', 'Nejčastěji pokrývaná aktiva', 'Pozitivní články', 'Negativní články', 'Smíšené články', 'Analyzované články', 'článků', 'Redakční signály založené na klíčových slovech; nejde o ověřený dopad na trh, prognózy ani investiční doporučení.'],
  ro: ['Analiza știrilor', 'Semnale din articolele recente', 'Active cel mai des abordate', 'Articole pozitive', 'Articole negative', 'Articole mixte', 'Articole analizate', 'articole', 'Semnale editoriale bazate pe cuvinte-cheie; nu reprezintă impact verificat asupra pieței, predicții sau recomandări de investiții.'],
  it: ['Analisi delle notizie', 'Segnali dagli articoli recenti', 'Asset più trattati', 'Articoli positivi', 'Articoli negativi', 'Articoli misti', 'Articoli analizzati', 'articoli', 'Segnali editoriali basati su parole chiave; non sono impatto di mercato verificato, previsioni o consigli finanziari.'],
  nl: ['Nieuwsanalyses', 'Signalen uit recente artikelen', 'Meest behandelde activa', 'Positieve artikelen', 'Negatieve artikelen', 'Gemengde artikelen', 'Geanalyseerde artikelen', 'artikelen', 'Redactionele signalen op basis van trefwoorden; geen bevestigde marktimpact, voorspellingen of beleggingsadvies.'],
  el: ['Ανάλυση ειδήσεων', 'Σήματα από πρόσφατα άρθρα', 'Περισσότερο καλυπτόμενα περιουσιακά στοιχεία', 'Θετικά άρθρα', 'Αρνητικά άρθρα', 'Μικτά άρθρα', 'Άρθρα που αναλύθηκαν', 'άρθρα', 'Συντακτικά σήματα βάσει λέξεων-κλειδιών· δεν αποτελούν επιβεβαιωμένη επίδραση στην αγορά, προβλέψεις ή επενδυτικές συμβουλές.'],
  sk: ['Analýza správ', 'Signály z najnovších článkov', 'Najčastejšie zmieňované', 'Pozitívny tón', 'Negatívny tón', 'Zmiešaný / neutrálny', 'Analyzované články', 'zmienok', 'Redakčné signály založené na kľúčových slovách; nejde o overený vplyv na trh, prognózy ani investičné odporúčania.'],
  hu: ['Hírelemzés', 'Jelzések a legfrissebb cikkekből', 'Leggyakrabban tárgyalt eszközök', 'Pozitív cikkek', 'Negatív cikkek', 'Vegyes cikkek', 'Elemzett cikkek', 'cikk', 'Kulcsszóalapú szerkesztőségi jelzések; nem igazolt piaci hatás, előrejelzés vagy befektetési tanács.'],
  hr: ['Analiza vijesti', 'Signali iz najnovijih članaka', 'Najčešće obrađivana imovina', 'Pozitivni članci', 'Negativni članci', 'Mješoviti članci', 'Analizirani članci', 'članaka', 'Urednički signali temeljeni na ključnim riječima; nisu potvrđen utjecaj na tržište, predviđanja ni investicijski savjeti.'],
  sl: ['Analiza novic', 'Signali iz najnovejših člankov', 'Največkrat obravnavana sredstva', 'Pozitivni članki', 'Negativni članki', 'Mešani članki', 'Analizirani članki', 'člankov', 'Uredniški signali na podlagi ključnih besed; niso potrjen vpliv na trg, napovedi ali naložbeni nasveti.'],
  bg: ['Анализ на новините', 'Сигнали от последните статии', 'Най-често отразявани активи', 'Положителни статии', 'Отрицателни статии', 'Смесени статии', 'Анализирани статии', 'статии', 'Редакционни сигнали по ключови думи; не са потвърдено пазарно влияние, прогнози или инвестиционен съвет.'],
  sv: ['Nyhetsanalys', 'Signaler från de senaste artiklarna', 'Mest bevakade tillgångar', 'Positiva artiklar', 'Negativa artiklar', 'Blandade artiklar', 'Analyserade artiklar', 'artiklar', 'Redaktionella signaler baserade på nyckelord; inte verifierad marknadspåverkan, prognoser eller investeringsråd.'],
  da: ['Nyhedsanalyse', 'Signaler fra de seneste artikler', 'Mest omtalte aktiver', 'Positive artikler', 'Negative artikler', 'Blandede artikler', 'Analyserede artikler', 'artikler', 'Redaktionelle signaler baseret på nøgleord; ikke verificeret markedspåvirkning, prognoser eller investeringsrådgivning.'],
  no: ['Nyhetsanalyse', 'Signaler fra de nyeste artiklene', 'Mest omtalte aktiva', 'Positive artikler', 'Negative artikler', 'Blandede artikler', 'Analyserte artikler', 'artikler', 'Redaksjonelle signaler basert på nøkkelord; ikke bekreftet markedspåvirkning, prognoser eller investeringsråd.'],
  fi: ['Uutisanalyysi', 'Signaalit uusimmista artikkeleista', 'Eniten käsitellyt varat', 'Myönteiset artikkelit', 'Kielteiset artikkelit', 'Sekalaiset artikkelit', 'Analysoidut artikkelit', 'artikkelia', 'Avainsanoihin perustuvia toimituksellisia signaaleja; eivät vahvistettua markkinavaikutusta, ennusteita tai sijoitusneuvontaa.'],
  et: ['Uudiste analüüs', 'Signaalid viimastest artiklitest', 'Enim käsitletud varad', 'Positiivsed artiklid', 'Negatiivsed artiklid', 'Segatud artiklid', 'Analüüsitud artiklid', 'artiklit', 'Märksõnapõhised toimetuslikud signaalid; mitte kinnitatud turumõju, prognoosid ega investeerimisnõuanded.'],
  lv: ['Ziņu analīze', 'Signāli no jaunākajiem rakstiem', 'Visvairāk aplūkotie aktīvi', 'Pozitīvi raksti', 'Negatīvi raksti', 'Jaukti raksti', 'Analizētie raksti', 'raksti', 'Atslēgvārdos balstīti redakcionāli signāli; nevis apstiprināta tirgus ietekme, prognozes vai ieguldījumu ieteikumi.'],
  lt: ['Naujienų analizė', 'Signalai iš naujausių straipsnių', 'Dažniausiai aptariamas turtas', 'Teigiami straipsniai', 'Neigiami straipsniai', 'Mišrūs straipsniai', 'Išanalizuoti straipsniai', 'straipsniai', 'Raktažodžiais pagrįsti redakciniai signalai; tai nėra patvirtintas poveikis rinkai, prognozės ar investavimo rekomendacijos.']
}

const coverageLabels = {
  en: 'Asset coverage', de: 'Asset-Abdeckung', ru: 'Упоминания активов в статьях', uk: 'Висвітлення активів у статтях',
  es: 'Cobertura de activos', fr: 'Couverture des actifs', pt: 'Cobertura de ativos', tr: 'Varlık haber kapsamı',
  pl: 'Omówienie aktywów', cs: 'Pokrytí aktiv', ro: 'Acoperirea activelor', it: 'Copertura degli asset',
  nl: 'Behandelde assets', el: 'Κάλυψη περιουσιακών στοιχείων', sk: 'Pokrytie aktív', hu: 'Eszközlefedettség',
  hr: 'Pokrivenost imovine', sl: 'Pokritost sredstev', bg: 'Отразяване на активи', sv: 'Tillgångsbevakning',
  da: 'Aktivdækning', no: 'Aktivadekning', fi: 'Omaisuuserien uutisointi', et: 'Varade kajastus',
  lv: 'Aktīvu atspoguļojums', lt: 'Turto aptarimas'
}
const articleSuffixes = {
  en: 'articles', de: 'Artikel', ru: 'статей', uk: 'статей', es: 'artículos', fr: 'articles',
  pt: 'artigos', tr: 'makale', pl: 'artykułów', cs: 'článků', ro: 'articole', it: 'articoli',
  nl: 'artikelen', el: 'άρθρα', sk: 'článkov', hu: 'cikk', hr: 'članaka', sl: 'člankov',
  bg: 'статии', sv: 'artiklar', da: 'artikler', no: 'artikler', fi: 'artikkelia',
  et: 'artiklit', lv: 'raksti', lt: 'straipsniai'
}

const neutralLabels = {
  en: 'Neutral articles', de: 'Neutrale Artikel', ru: 'Нейтральные статьи', uk: 'Нейтральні статті',
  es: 'Artículos neutrales', fr: 'Articles neutres', pt: 'Artigos neutros', tr: 'Nötr makaleler',
  pl: 'Artykuły neutralne', cs: 'Neutrální články', ro: 'Articole neutre', it: 'Articoli neutrali',
  nl: 'Neutrale artikelen', el: 'Ουδέτερα άρθρα', sk: 'Neutrálne články', hu: 'Semleges cikkek',
  hr: 'Neutralni članci', sl: 'Nevtralni članki', bg: 'Неутрални статии', sv: 'Neutrala artiklar',
  da: 'Neutrale artikler', no: 'Nøytrale artikler', fi: 'Neutraalit artikkelit', et: 'Neutraalsed artiklid',
  lv: 'Neitrāli raksti', lt: 'Neutralūs straipsniai'
}

const assets = [
  ['BTC', ['bitcoin', 'btc']],
  ['ETH', ['ethereum', 'ether', 'eth']],
  ['SOL', ['solana', 'sol']],
  ['XRP', ['xrp', 'ripple']],
  ['BNB', ['bnb', 'binance coin']],
  ['ADA', ['cardano', 'ada']],
  ['DOGE', ['dogecoin', 'doge']],
  ['LINK', ['chainlink']],
  ['AVAX', ['avalanche']],
  ['DOT', ['polkadot']]
]

const positiveWords = ['surge', 'rally', 'gain', 'growth', 'rise', 'record high', 'approval', 'adoption', 'partnership', 'bullish', 'рост', 'роста', 'вырос', 'росту', 'одобр', 'принят', 'партнер', 'партнёр', 'прибыль', 'росте', 'hauss', 'hausse', 'subida', 'crecimiento', 'aumento', 'anstieg', 'zuwachs']
const negativeWords = ['crash', 'drop', 'fall', 'loss', 'decline', 'hack', 'exploit', 'lawsuit', 'ban', 'warning', 'bearish', 'паден', 'снижен', 'обвал', 'взлом', 'хак', 'иск', 'запрет', 'убыт', 'потер', 'baiss', 'chute', 'caída', 'baisse', 'rückgang', 'einbruch']

function hasTerm(text, term) {
  if (term.length <= 4 && /^[a-z0-9]+$/i.test(term)) {
    return new RegExp(`\\b${term}\\b`, 'i').test(text)
  }
  return text.includes(term)
}

function countMatches(text, words) {
  return words.reduce((count, word) => count + (hasTerm(text, word) ? 1 : 0), 0)
}

export default function NewsIntelligence({ articles = [], language = 'en' }) {
  const t = copy[language] || copy.en
  const summary = useMemo(() => {
    const source = articles.slice(0, 60)
    const combined = source.map(item => `${item.title || ''} ${item.description || ''}`.toLowerCase())
    const mentions = assets.map(([symbol, terms]) => ({
      symbol,
      count: combined.reduce((total, articleText) => total + (terms.some(term => hasTerm(articleText, term)) ? 1 : 0), 0)
    })).filter(item => item.count > 0).sort((a, b) => b.count - a.count)
    const toneCounts = combined.reduce((counts, value) => {
      const positiveHits = countMatches(value, positiveWords)
      const negativeHits = countMatches(value, negativeWords)
      if (positiveHits > 0 && negativeHits > 0) counts.mixed += 1
      else if (positiveHits > 0) counts.positive += 1
      else if (negativeHits > 0) counts.negative += 1
      else counts.neutral += 1
      return counts
    }, { positive: 0, negative: 0, mixed: 0, neutral: 0 })
    const tone = toneCounts.positive > toneCounts.negative * 1.25 ? 1 : toneCounts.negative > toneCounts.positive * 1.25 ? -1 : 0
    return { mentions: mentions.slice(0, 6), ...toneCounts, tone, count: source.length }
  }, [articles])

  const toneLabel = summary.tone > 0 ? t[3] : summary.tone < 0 ? t[4] : t[5]

  return (
    <section className="news-intelligence" aria-label={t[0]}>
      <div className="news-intelligence-heading">
        <div>
          <span className="news-intelligence-kicker">COINPILOT · SIGNALS</span>
          <h2>{t[0]}</h2>
          <p>{t[1]}</p>
        </div>
        <div className={`news-tone ${summary.tone > 0 ? 'positive' : summary.tone < 0 ? 'negative' : 'neutral'}`}>
          {toneLabel}
        </div>
      </div>
      <div className="news-intelligence-grid">
        <div className="news-intelligence-panel">
          <h3>{coverageLabels[language] || coverageLabels.en}</h3>
          {summary.mentions.length ? summary.mentions.map(item => (
            <div className="news-mention" key={item.symbol}>
              <strong>{item.symbol}</strong>
              <span className="news-mention-track"><i style={{ width: `${Math.max(8, item.count / summary.mentions[0].count * 100)}%` }} /></span>
              <b>{item.count} {articleSuffixes[language] || articleSuffixes.en}</b>
            </div>
          )) : <p>—</p>}
        </div>
        <div className="news-intelligence-panel">
          <h3>{t[6]}</h3>
          <strong className="news-intelligence-count">{summary.count}</strong>
          <div className="news-tone-breakdown">
            <span>{t[3]}: {summary.positive}</span>
            <span>{t[4]}: {summary.negative}</span>
            <span>{t[5]}: {summary.mixed}</span>
            <span>{neutralLabels[language] || neutralLabels.en}: {summary.neutral}</span>
          </div>
          <p className="news-intelligence-disclaimer">{t[8]}</p>
        </div>
      </div>
    </section>
  )
}
