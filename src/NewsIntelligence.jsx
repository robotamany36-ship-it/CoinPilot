import { useMemo } from 'react'
import './NewsIntelligence.css'

const copy = {
  en: ['News intelligence', 'Coverage signals from the latest articles', 'Most mentioned', 'Positive tone', 'Negative tone', 'Mixed / neutral', 'Articles analyzed', 'mentions', 'Keyword-based editorial signals only. They are not verified market impact, predictions, or investment advice.'],
  de: ['News-Analyse', 'Signale aus den neuesten Artikeln', 'Am häufigsten erwähnt', 'Positiver Ton', 'Negativer Ton', 'Gemischt / neutral', 'Analysierte Artikel', 'Erwähnungen', 'Nur schlüsselwortbasierte redaktionelle Signale. Keine bestätigte Marktbewegung, Prognose oder Anlageberatung.'],
  ru: ['Аналитика новостей', 'Сигналы по последним публикациям', 'Чаще всего упоминаются', 'Позитивный тон', 'Негативный тон', 'Смешанный / нейтральный', 'Проанализировано статей', 'упоминаний', 'Это анализ ключевых слов в публикациях, а не подтверждённое влияние на рынок, прогноз или инвестиционная рекомендация.'],
  uk: ['Аналітика новин', 'Сигнали з останніх публікацій', 'Найчастіше згадуються', 'Позитивний тон', 'Негативний тон', 'Змішаний / нейтральний', 'Проаналізовано статей', 'згадок', 'Це аналіз ключових слів у публікаціях, а не підтверджений вплив на ринок, прогноз чи інвестиційна рекомендація.'],
  es: ['Análisis de noticias', 'Señales de los artículos recientes', 'Más mencionados', 'Tono positivo', 'Tono negativo', 'Mixto / neutral', 'Artículos analizados', 'menciones', 'Señales editoriales basadas en palabras clave; no son impacto de mercado verificado, predicciones ni asesoramiento financiero.'],
  fr: ['Analyse des actualités', 'Signaux issus des derniers articles', 'Les plus mentionnés', 'Ton positif', 'Ton négatif', 'Mixte / neutre', 'Articles analysés', 'mentions', 'Signaux éditoriaux fondés sur des mots-clés, pas un impact de marché vérifié, des prévisions ou un conseil financier.'],
  pt: ['Análise de notícias', 'Sinais dos artigos recentes', 'Mais mencionados', 'Tom positivo', 'Tom negativo', 'Misto / neutro', 'Artigos analisados', 'menções', 'Sinais editoriais baseados em palavras-chave; não representam impacto de mercado verificado, previsões ou aconselhamento financeiro.'],
  tr: ['Haber analizi', 'Son makalelerden sinyaller', 'En çok bahsedilenler', 'Olumlu ton', 'Olumsuz ton', 'Karışık / nötr', 'Analiz edilen makale', 'bahsedilme', 'Yalnızca anahtar kelime tabanlı editoryal sinyaller; doğrulanmış piyasa etkisi, tahmin veya yatırım tavsiyesi değildir.'],
  pl: ['Analiza wiadomości', 'Sygnały z najnowszych artykułów', 'Najczęściej wspominane', 'Ton pozytywny', 'Ton negatywny', 'Mieszany / neutralny', 'Przeanalizowane artykuły', 'wzmianek', 'Sygnały redakcyjne oparte na słowach kluczowych, niepotwierdzony wpływ na rynek, prognozy ani porady inwestycyjne.'],
  cs: ['Analýza zpráv', 'Signály z nejnovějších článků', 'Nejčastěji zmiňované', 'Pozitivní tón', 'Negativní tón', 'Smíšený / neutrální', 'Analyzované články', 'zmínek', 'Redakční signály založené na klíčových slovech; nejde o ověřený dopad na trh, prognózy ani investiční doporučení.'],
  ro: ['Analiza știrilor', 'Semnale din articolele recente', 'Cele mai menționate', 'Ton pozitiv', 'Ton negativ', 'Mixt / neutru', 'Articole analizate', 'mențiuni', 'Semnale editoriale bazate pe cuvinte-cheie; nu reprezintă impact verificat asupra pieței, predicții sau recomandări de investiții.'],
  it: ['Analisi delle notizie', 'Segnali dagli articoli recenti', 'Più menzionati', 'Tono positivo', 'Tono negativo', 'Misto / neutro', 'Articoli analizzati', 'menzioni', 'Segnali editoriali basati su parole chiave; non sono impatto di mercato verificato, previsioni o consigli finanziari.'],
  nl: ['Nieuwsanalyses', 'Signalen uit recente artikelen', 'Meest genoemd', 'Positieve toon', 'Negatieve toon', 'Gemengd / neutraal', 'Geanalyseerde artikelen', 'vermeldingen', 'Redactionele signalen op basis van trefwoorden; geen bevestigde marktimpact, voorspellingen of beleggingsadvies.'],
  el: ['Ανάλυση ειδήσεων', 'Σήματα από πρόσφατα άρθρα', 'Περισσότερες αναφορές', 'Θετικός τόνος', 'Αρνητικός τόνος', 'Μικτός / ουδέτερος', 'Άρθρα που αναλύθηκαν', 'αναφορές', 'Συντακτικά σήματα βάσει λέξεων-κλειδιών· δεν αποτελούν επιβεβαιωμένη επίδραση στην αγορά, προβλέψεις ή επενδυτικές συμβουλές.'],
  sk: ['Analýza správ', 'Signály z najnovších článkov', 'Najčastejšie zmieňované', 'Pozitívny tón', 'Negatívny tón', 'Zmiešaný / neutrálny', 'Analyzované články', 'zmienok', 'Redakčné signály založené na kľúčových slovách; nejde o overený vplyv na trh, prognózy ani investičné odporúčania.'],
  hu: ['Hírelemzés', 'Jelzések a legfrissebb cikkekből', 'Leggyakrabban említve', 'Pozitív hangvétel', 'Negatív hangvétel', 'Vegyes / semleges', 'Elemzett cikkek', 'említés', 'Kulcsszóalapú szerkesztőségi jelzések; nem igazolt piaci hatás, előrejelzés vagy befektetési tanács.'],
  hr: ['Analiza vijesti', 'Signali iz najnovijih članaka', 'Najčešće spominjani', 'Pozitivan ton', 'Negativan ton', 'Mješovito / neutralno', 'Analizirani članci', 'spominjanja', 'Urednički signali temeljeni na ključnim riječima; nisu potvrđen utjecaj na tržište, predviđanja ni investicijski savjeti.'],
  sl: ['Analiza novic', 'Signali iz najnovejših člankov', 'Največ omemb', 'Pozitiven ton', 'Negativen ton', 'Mešano / nevtralno', 'Analizirani članki', 'omemb', 'Uredniški signali na podlagi ključnih besed; niso potrjen vpliv na trg, napovedi ali naložbeni nasveti.'],
  bg: ['Анализ на новините', 'Сигнали от последните статии', 'Най-често споменавани', 'Положителен тон', 'Отрицателен тон', 'Смесен / неутрален', 'Анализирани статии', 'споменавания', 'Редакционни сигнали по ключови думи; не са потвърдено пазарно влияние, прогнози или инвестиционен съвет.'],
  sv: ['Nyhetsanalys', 'Signaler från de senaste artiklarna', 'Mest omnämnda', 'Positiv ton', 'Negativ ton', 'Blandad / neutral', 'Analyserade artiklar', 'omnämnanden', 'Redaktionella signaler baserade på nyckelord; inte verifierad marknadspåverkan, prognoser eller investeringsråd.'],
  da: ['Nyhedsanalyse', 'Signaler fra de seneste artikler', 'Oftest nævnt', 'Positiv tone', 'Negativ tone', 'Blandet / neutral', 'Analyserede artikler', 'omtaler', 'Redaktionelle signaler baseret på nøgleord; ikke verificeret markedspåvirkning, prognoser eller investeringsrådgivning.'],
  no: ['Nyhetsanalyse', 'Signaler fra de nyeste artiklene', 'Mest omtalt', 'Positiv tone', 'Negativ tone', 'Blandet / nøytral', 'Analyserte artikler', 'omtaler', 'Redaksjonelle signaler basert på nøkkelord; ikke bekreftet markedspåvirkning, prognoser eller investeringsråd.'],
  fi: ['Uutisanalyysi', 'Signaalit uusimmista artikkeleista', 'Useimmin mainitut', 'Myönteinen sävy', 'Kielteinen sävy', 'Sekalainen / neutraali', 'Analysoidut artikkelit', 'mainintaa', 'Avainsanoihin perustuvia toimituksellisia signaaleja; eivät vahvistettua markkinavaikutusta, ennusteita tai sijoitusneuvontaa.'],
  et: ['Uudiste analüüs', 'Signaalid viimastest artiklitest', 'Enim mainitud', 'Positiivne toon', 'Negatiivne toon', 'Segatud / neutraalne', 'Analüüsitud artiklid', 'mainimist', 'Märksõnapõhised toimetuslikud signaalid; mitte kinnitatud turumõju, prognoosid ega investeerimisnõuanded.'],
  lv: ['Ziņu analīze', 'Signāli no jaunākajiem rakstiem', 'Visbiežāk pieminētie', 'Pozitīvs tonis', 'Negatīvs tonis', 'Jaukts / neitrāls', 'Analizētie raksti', 'pieminējumi', 'Atslēgvārdos balstīti redakcionāli signāli; nevis apstiprināta tirgus ietekme, prognozes vai ieguldījumu ieteikumi.'],
  lt: ['Naujienų analizė', 'Signalai iš naujausių straipsnių', 'Dažniausiai minimi', 'Teigiamas tonas', 'Neigiamas tonas', 'Mišrus / neutralus', 'Išanalizuoti straipsniai', 'paminėjimai', 'Raktažodžiais pagrįsti redakciniai signalai; tai nėra patvirtintas poveikis rinkai, prognozės ar investavimo rekomendacijos.']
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
      if (positiveHits > negativeHits) counts.positive += 1
      else if (negativeHits > positiveHits) counts.negative += 1
      else counts.neutral += 1
      return counts
    }, { positive: 0, negative: 0, neutral: 0 })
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
          <h3>{t[2]}</h3>
          {summary.mentions.length ? summary.mentions.map(item => (
            <div className="news-mention" key={item.symbol}>
              <strong>{item.symbol}</strong>
              <span className="news-mention-track"><i style={{ width: `${Math.max(8, item.count / summary.mentions[0].count * 100)}%` }} /></span>
              <b>{item.count}</b>
            </div>
          )) : <p>—</p>}
        </div>
        <div className="news-intelligence-panel">
          <h3>{t[6]}</h3>
          <strong className="news-intelligence-count">{summary.count}</strong>
          <div className="news-tone-breakdown">
            <span>{t[3]}: {summary.positive}</span>
            <span>{t[4]}: {summary.negative}</span>
            <span>{t[5]}: {summary.neutral}</span>
          </div>
          <p className="news-intelligence-disclaimer">{t[8]}</p>
        </div>
      </div>
    </section>
  )
}
