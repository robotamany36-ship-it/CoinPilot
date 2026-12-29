import { useEffect, useState } from 'react'
import './FearGreed.css'

const copy = {
 en:{title:'Fear & Greed Index',subtitle:'A snapshot of sentiment across the crypto market',loading:'Loading sentiment data…',unavailable:'Sentiment data is temporarily unavailable.',extremeFear:'Extreme Fear',fear:'Fear',neutral:'Neutral',greed:'Greed',extremeGreed:'Extreme Greed',source:'Source',updated:'Last updated',disclaimer:'This index reflects market sentiment, not a prediction or investment recommendation.'},
 de:{title:'Fear & Greed Index',subtitle:'Momentaufnahme der Stimmung am Kryptomarkt',loading:'Stimmungsdaten werden geladen…',unavailable:'Stimmungsdaten sind vorübergehend nicht verfügbar.',extremeFear:'Extreme Angst',fear:'Angst',neutral:'Neutral',greed:'Gier',extremeGreed:'Extreme Gier',source:'Quelle',updated:'Zuletzt aktualisiert',disclaimer:'Der Index zeigt die Marktstimmung, keine Prognose oder Anlageempfehlung.'},
 ru:{title:'Индекс страха и жадности',subtitle:'Срез настроений на криптовалютном рынке',loading:'Загружаем данные о настроениях…',unavailable:'Данные индекса временно недоступны.',extremeFear:'Экстремальный страх',fear:'Страх',neutral:'Нейтрально',greed:'Жадность',extremeGreed:'Экстремальная жадность',source:'Источник',updated:'Обновлено',disclaimer:'Индекс отражает настроения рынка, а не прогноз или инвестиционную рекомендацию.'},
 uk:{title:'Індекс страху та жадібності',subtitle:'Зріз настроїв на криптовалютному ринку',loading:'Завантажуємо дані про настрої…',unavailable:'Дані індексу тимчасово недоступні.',extremeFear:'Надзвичайний страх',fear:'Страх',neutral:'Нейтрально',greed:'Жадібність',extremeGreed:'Надзвичайна жадібність',source:'Джерело',updated:'Оновлено',disclaimer:'Індекс відображає настрої ринку, а не прогноз чи інвестиційну рекомендацію.'},
 es:{title:'Índice de miedo y codicia',subtitle:'Panorama del sentimiento del mercado cripto',loading:'Cargando datos de sentimiento…',unavailable:'Los datos no están disponibles temporalmente.',extremeFear:'Miedo extremo',fear:'Miedo',neutral:'Neutral',greed:'Codicia',extremeGreed:'Codicia extrema',source:'Fuente',updated:'Última actualización',disclaimer:'El índice refleja el sentimiento, no es una predicción ni una recomendación de inversión.'},
 fr:{title:'Indice de peur et de cupidité',subtitle:'Aperçu du sentiment sur le marché crypto',loading:'Chargement du sentiment…',unavailable:'Les données sont temporairement indisponibles.',extremeFear:'Peur extrême',fear:'Peur',neutral:'Neutre',greed:'Cupidité',extremeGreed:'Cupidité extrême',source:'Source',updated:'Dernière mise à jour',disclaimer:'Cet indice reflète le sentiment du marché, pas une prévision ni un conseil en investissement.'},
 pt:{title:'Índice de medo e ganância',subtitle:'Panorama do sentimento do mercado cripto',loading:'A carregar dados de sentimento…',unavailable:'Os dados estão temporariamente indisponíveis.',extremeFear:'Medo extremo',fear:'Medo',neutral:'Neutro',greed:'Ganância',extremeGreed:'Ganância extrema',source:'Fonte',updated:'Última atualização',disclaimer:'O índice reflete o sentimento do mercado, não uma previsão nem recomendação de investimento.'},
 tr:{title:'Korku ve Açgözlülük Endeksi',subtitle:'Kripto piyasası duyarlılığına genel bakış',loading:'Duyarlılık verileri yükleniyor…',unavailable:'Veriler geçici olarak kullanılamıyor.',extremeFear:'Aşırı korku',fear:'Korku',neutral:'Nötr',greed:'Açgözlülük',extremeGreed:'Aşırı açgözlülük',source:'Kaynak',updated:'Son güncelleme',disclaimer:'Endeks piyasa duyarlılığını gösterir; tahmin veya yatırım tavsiyesi değildir.'},
 pl:{title:'Indeks strachu i chciwości',subtitle:'Nastroje na rynku kryptowalut',loading:'Ładowanie danych o nastrojach…',unavailable:'Dane są chwilowo niedostępne.',extremeFear:'Skrajny strach',fear:'Strach',neutral:'Neutralnie',greed:'Chciwość',extremeGreed:'Skrajna chciwość',source:'Źródło',updated:'Ostatnia aktualizacja',disclaimer:'Indeks pokazuje nastroje rynku, a nie prognozę ani rekomendację inwestycyjną.'},
 cs:{title:'Index strachu a chamtivosti',subtitle:'Přehled nálady na kryptoměnovém trhu',loading:'Načítání údajů o náladě…',unavailable:'Údaje jsou dočasně nedostupné.',extremeFear:'Extrémní strach',fear:'Strach',neutral:'Neutrální',greed:'Chamtivost',extremeGreed:'Extrémní chamtivost',source:'Zdroj',updated:'Poslední aktualizace',disclaimer:'Index odráží náladu trhu, nikoli předpověď nebo investiční doporučení.'},
 ro:{title:'Indicele fricii și lăcomiei',subtitle:'Imagine a sentimentului pieței cripto',loading:'Se încarcă datele despre sentiment…',unavailable:'Datele nu sunt disponibile temporar.',extremeFear:'Frică extremă',fear:'Frică',neutral:'Neutru',greed:'Lăcomie',extremeGreed:'Lăcomie extremă',source:'Sursă',updated:'Ultima actualizare',disclaimer:'Indicele reflectă sentimentul pieței, nu este o prognoză sau recomandare de investiții.'},
 it:{title:'Indice paura e avidità',subtitle:'Panoramica del sentiment del mercato cripto',loading:'Caricamento dei dati sul sentiment…',unavailable:'Dati temporaneamente non disponibili.',extremeFear:'Paura estrema',fear:'Paura',neutral:'Neutrale',greed:'Avidità',extremeGreed:'Avidità estrema',source:'Fonte',updated:'Ultimo aggiornamento',disclaimer:'L’indice riflette il sentiment del mercato, non è una previsione né un consiglio finanziario.'},
 nl:{title:'Fear & Greed-index',subtitle:'Momentopname van het sentiment op de cryptomarkt',loading:'Sentimentgegevens laden…',unavailable:'Gegevens zijn tijdelijk niet beschikbaar.',extremeFear:'Extreme angst',fear:'Angst',neutral:'Neutraal',greed:'Hebzucht',extremeGreed:'Extreme hebzucht',source:'Bron',updated:'Laatst bijgewerkt',disclaimer:'De index toont marktsentiment, geen voorspelling of beleggingsadvies.'},
 el:{title:'Δείκτης φόβου και απληστίας',subtitle:'Στιγμιότυπο του κλίματος στην αγορά crypto',loading:'Φόρτωση δεδομένων κλίματος…',unavailable:'Τα δεδομένα δεν είναι προσωρινά διαθέσιμα.',extremeFear:'Ακραίος φόβος',fear:'Φόβος',neutral:'Ουδέτερο',greed:'Απληστία',extremeGreed:'Ακραία απληστία',source:'Πηγή',updated:'Τελευταία ενημέρωση',disclaimer:'Ο δείκτης αποτυπώνει το κλίμα της αγοράς, όχι πρόβλεψη ή επενδυτική σύσταση.'},
 sk:{title:'Index strachu a chamtivosti',subtitle:'Prehľad nálady na kryptomenovom trhu',loading:'Načítavajú sa údaje o nálade…',unavailable:'Údaje sú dočasne nedostupné.',extremeFear:'Extrémny strach',fear:'Strach',neutral:'Neutrálna',greed:'Chamtivosť',extremeGreed:'Extrémna chamtivosť',source:'Zdroj',updated:'Posledná aktualizácia',disclaimer:'Index vyjadruje náladu trhu, nie predpoveď ani investičné odporúčanie.'},
 hu:{title:'Félelem és kapzsiság index',subtitle:'Pillanatkép a kriptopiaci hangulatról',loading:'Hangulati adatok betöltése…',unavailable:'Az adatok átmenetileg nem érhetők el.',extremeFear:'Rendkívüli félelem',fear:'Félelem',neutral:'Semleges',greed:'Kapzsiság',extremeGreed:'Rendkívüli kapzsiság',source:'Forrás',updated:'Utolsó frissítés',disclaimer:'Az index a piaci hangulatot mutatja, nem előrejelzés vagy befektetési ajánlás.'},
 hr:{title:'Indeks straha i pohlepe',subtitle:'Pregled raspoloženja na kripto tržištu',loading:'Učitavanje podataka o raspoloženju…',unavailable:'Podaci su privremeno nedostupni.',extremeFear:'Ekstreman strah',fear:'Strah',neutral:'Neutralno',greed:'Pohlepa',extremeGreed:'Ekstremna pohlepa',source:'Izvor',updated:'Posljednje ažuriranje',disclaimer:'Indeks prikazuje raspoloženje tržišta, a ne prognozu ili investicijski savjet.'},
 sl:{title:'Indeks strahu in pohlepa',subtitle:'Pregled razpoloženja na kripto trgu',loading:'Nalaganje podatkov o razpoloženju…',unavailable:'Podatki trenutno niso na voljo.',extremeFear:'Skrajni strah',fear:'Strah',neutral:'Nevtralno',greed:'Pohlep',extremeGreed:'Skrajni pohlep',source:'Vir',updated:'Zadnja posodobitev',disclaimer:'Indeks prikazuje razpoloženje trga, ne napovedi ali naložbenega priporočila.'},
 bg:{title:'Индекс страх и алчност',subtitle:'Моментна картина на настроенията на криптопазара',loading:'Зареждане на данните за настроенията…',unavailable:'Данните временно не са налични.',extremeFear:'Краен страх',fear:'Страх',neutral:'Неутрално',greed:'Алчност',extremeGreed:'Крайна алчност',source:'Източник',updated:'Последна актуализация',disclaimer:'Индексът отразява пазарните настроения, а не прогноза или инвестиционен съвет.'},
 sv:{title:'Fear & Greed-index',subtitle:'Ögonblicksbild av stämningen på kryptomarknaden',loading:'Läser in sentimentdata…',unavailable:'Data är tillfälligt inte tillgänglig.',extremeFear:'Extrem rädsla',fear:'Rädsla',neutral:'Neutral',greed:'Girighet',extremeGreed:'Extrem girighet',source:'Källa',updated:'Senast uppdaterad',disclaimer:'Indexet visar marknadssentiment, inte en prognos eller investeringsrekommendation.'},
 da:{title:'Fear & Greed-indeks',subtitle:'Øjebliksbillede af stemningen på kryptomarkedet',loading:'Indlæser stemningsdata…',unavailable:'Data er midlertidigt utilgængelige.',extremeFear:'Ekstrem frygt',fear:'Frygt',neutral:'Neutral',greed:'Grådighed',extremeGreed:'Ekstrem grådighed',source:'Kilde',updated:'Senest opdateret',disclaimer:'Indekset viser markedsstemningen, ikke en prognose eller investeringsanbefaling.'},
 no:{title:'Fear & Greed-indeks',subtitle:'Øyeblikksbilde av stemningen i kryptomarkedet',loading:'Laster inn sentimentdata…',unavailable:'Data er midlertidig utilgjengelig.',extremeFear:'Ekstrem frykt',fear:'Frykt',neutral:'Nøytral',greed:'Grådighet',extremeGreed:'Ekstrem grådighet',source:'Kilde',updated:'Sist oppdatert',disclaimer:'Indeksen viser markedssentiment, ikke en prognose eller investeringsanbefaling.'},
 fi:{title:'Fear & Greed -indeksi',subtitle:'Katsaus kryptomarkkinoiden tunnelmaan',loading:'Ladataan tunnelmatietoja…',unavailable:'Tiedot eivät ole tilapäisesti saatavilla.',extremeFear:'Äärimmäinen pelko',fear:'Pelko',neutral:'Neutraali',greed:'Ahneus',extremeGreed:'Äärimmäinen ahneus',source:'Lähde',updated:'Viimeksi päivitetty',disclaimer:'Indeksi kuvaa markkinatunnelmaa, ei ennustetta tai sijoitussuositusta.'},
 et:{title:'Hirmu ja ahnuse indeks',subtitle:'Krüptoturu meeleolu hetkeseis',loading:'Meeleoluandmete laadimine…',unavailable:'Andmed pole ajutiselt saadaval.',extremeFear:'Äärmuslik hirm',fear:'Hirm',neutral:'Neutraalne',greed:'Ahnus',extremeGreed:'Äärmuslik ahnus',source:'Allikas',updated:'Viimati uuendatud',disclaimer:'Indeks kajastab turu meeleolu, mitte prognoosi ega investeerimissoovitust.'},
 lv:{title:'Baiļu un alkatības indekss',subtitle:'Kriptovalūtu tirgus noskaņojuma momentuzņēmums',loading:'Ielādē noskaņojuma datus…',unavailable:'Dati īslaicīgi nav pieejami.',extremeFear:'Ārkārtīgas bailes',fear:'Bailes',neutral:'Neitrāli',greed:'Alkatība',extremeGreed:'Ārkārtīga alkatība',source:'Avots',updated:'Pēdējoreiz atjaunināts',disclaimer:'Indekss atspoguļo tirgus noskaņojumu, nevis prognozi vai ieguldījumu ieteikumu.'},
 lt:{title:'Baimės ir godumo indeksas',subtitle:'Kriptovaliutų rinkos nuotaikų apžvalga',loading:'Įkeliami nuotaikų duomenys…',unavailable:'Duomenys laikinai nepasiekiami.',extremeFear:'Didžiulė baimė',fear:'Baimė',neutral:'Neutralu',greed:'Godumas',extremeGreed:'Didžiulis godumas',source:'Šaltinis',updated:'Paskutinį kartą atnaujinta',disclaimer:'Indeksas atspindi rinkos nuotaikas, o ne prognozę ar investavimo rekomendaciją.'}
}
const bandFor = (value) => value <= 24 ? 'extremeFear' : value <= 44 ? 'fear' : value <= 55 ? 'neutral' : value <= 75 ? 'greed' : 'extremeGreed'

export default function FearGreed({ language = 'en' }) {
 const [data,setData] = useState(null)
 const [loading,setLoading] = useState(true)
 const [failed,setFailed] = useState(false)
 const labels = copy[language] || copy.en
 useEffect(() => {
  let active = true
  const load = async () => {
   try {
    const response = await fetch('https://api.alternative.me/fng/?limit=1&format=json')
    if (!response.ok) throw new Error('Sentiment source unavailable')
    const payload = await response.json()
    const item = payload?.data?.[0]
    const value = Number(item?.value)
    const timestamp = Number(item?.timestamp)
    if (!Number.isFinite(value) || value < 0 || value > 100) throw new Error('Invalid sentiment data')
    if (active) { setData({ value, timestamp }); setFailed(false) }
   } catch {
    if (active) setFailed(true)
   } finally {
    if (active) setLoading(false)
   }
  }
  load()
  const interval = window.setInterval(load, 15 * 60 * 1000)
  return () => { active = false; window.clearInterval(interval) }
 }, [])
 const band = data ? bandFor(data.value) : null
 const angle = data ? -90 + data.value * 1.8 : -90
 return <section className="fear-greed-page">
  <header className="fear-greed-heading"><span className="fear-greed-eyebrow">COINPILOT · MARKET SENTIMENT</span><h1>{labels.title}</h1><p>{labels.subtitle}</p></header>
  <div className="fear-greed-card">
   {loading ? <p className="fear-greed-status">{labels.loading}</p> : failed || !data ? <p className="fear-greed-status">{labels.unavailable}</p> : <>
    <div className="fear-greed-gauge" style={{'--gauge-angle': `${angle}deg`}}>
     <div className="fear-greed-gauge-inner"><strong>{data.value}</strong><span>/ 100</span></div>
    </div>
    <div className={`fear-greed-label ${band}`}>{labels[band]}</div>
    <div className="fear-greed-scale"><span>{labels.extremeFear}</span><span>{labels.extremeGreed}</span></div>
    <div className="fear-greed-meta"><span>{labels.source}: <strong>Alternative.me</strong></span><span>{labels.updated}: <strong>{new Date(data.timestamp * 1000).toLocaleString(({en:'en-US',de:'de-DE',ru:'ru-RU',uk:'uk-UA',es:'es-ES',fr:'fr-FR',pt:'pt-PT',tr:'tr-TR',pl:'pl-PL',cs:'cs-CZ',ro:'ro-RO',it:'it-IT',nl:'nl-NL',el:'el-GR',sk:'sk-SK',hu:'hu-HU',hr:'hr-HR',sl:'sl-SI',bg:'bg-BG',sv:'sv-SE',da:'da-DK',no:'nb-NO',fi:'fi-FI',et:'et-EE',lv:'lv-LV',lt:'lt-LT'})[language] || 'en-US')}</strong></span></div>
   </>}
  </div>
  <p className="fear-greed-disclaimer">{labels.disclaimer}</p>
 </section>
}
