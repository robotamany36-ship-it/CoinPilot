
import { useEffect, useState } from 'react'

function calculateEMA(values, period) {
  if (values.length < period) return null

  const multiplier = 2 / (period + 1)
  let result = values.slice(0, period).reduce((a, b) => a + b, 0) / period

  for (let i = period; i < values.length; i++) {
    result = (values[i] - result) * multiplier + result
  }

  return result
}

function calculateEMAArray(values, period) {
  if (values.length < period) return []

  const multiplier = 2 / (period + 1)
  const result = Array(values.length).fill(null)

  let ema = values.slice(0, period).reduce((a, b) => a + b, 0) / period
  result[period - 1] = ema

  for (let i = period; i < values.length; i++) {
    ema = (values[i] - ema) * multiplier + ema
    result[i] = ema
  }

  return result
}

function calculateIndicators(prices) {
  const values = prices
    .map(item => Number(item[1]))
    .filter(Number.isFinite)

  if (values.length < 220) {
    throw new Error('Недостаточно данных для расчёта индикаторов')
  }

  const currentPrice = values.at(-1)

  const ema20 = calculateEMA(values, 20)
  const ema50 = calculateEMA(values, 50)

  const sma200Values = values.slice(-200)
  const sma200 = sma200Values.reduce((a, b) => a + b, 0) / 200

  const previousSmaValues = values.slice(-220, -20)

  const previousSma200 = previousSmaValues.length === 200
    ? previousSmaValues.reduce((a, b) => a + b, 0) / 200
    : null

  const trendSpreadPct = currentPrice > 0
    ? Math.abs(ema20 - ema50) / currentPrice * 100
    : 0

  const sma200SlopePct = previousSma200 && previousSma200 !== 0
    ? ((sma200 - previousSma200) / previousSma200) * 100
    : 0

  const changes = values.slice(1).map(
    (value, index) => value - values[index]
  )

  let avgGain = 0
  let avgLoss = 0

  for (let i = 0; i < 14; i++) {
    avgGain += Math.max(changes[i], 0)
    avgLoss += Math.max(-changes[i], 0)
  }

  avgGain /= 14
  avgLoss /= 14

  for (let i = 14; i < changes.length; i++) {
    avgGain = (avgGain * 13 + Math.max(changes[i], 0)) / 14
    avgLoss = (avgLoss * 13 + Math.max(-changes[i], 0)) / 14
  }

  const rsi = avgGain === 0 && avgLoss === 0
    ? 50
    : avgLoss === 0
      ? 100
      : 100 - 100 / (1 + avgGain / avgLoss)

  const fastEMA = calculateEMAArray(values, 12)
  const slowEMA = calculateEMAArray(values, 26)

  const macdSeries = fastEMA.map((value, index) =>
    value === null || slowEMA[index] === null
      ? null
      : value - slowEMA[index]
  )

  const validMacdSeries = macdSeries.filter(Number.isFinite)
  const signalSeries = calculateEMAArray(validMacdSeries, 9)

  const macd = validMacdSeries.at(-1)
  const signal = signalSeries.at(-1)

  return {
    currentPrice,
    ema20,
    ema50,
    sma200,
    rsi,
    macd,
    signal,
    histogram: macd - signal,
    trendSpreadPct,
    sma200SlopePct
  }
}

const translations = {
  pl: {
    title: "WSKAŹNIKI TECHNICZNE",
    subtitle: "Obliczone na podstawie dziennych danych historycznych",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Linia sygnału",
    histogram: "Histogram",
    loading: "Ładowanie wskaźników...",
    error: "Nie udało się załadować wskaźników",
    above: "Powyżej",
    below: "Poniżej",
    neutral: "Neutralnie",
    bullish: "MACD powyżej linii sygnału",
    bearish: "MACD poniżej linii sygnału",
    analysis: "OGÓLNY SYGNAŁ TECHNICZNY",
    strongBull: "Silny trend wzrostowy",
    bull: "Trend wzrostowy",
    bear: "Trend spadkowy",
    strongBear: "Silny trend spadkowy",
    recovery: "Impuls odbicia",
    weakening: "Słabnący impet wzrostowy",
    oversold: "RSI wskazuje wyprzedanie",
    overbought: "RSI wskazuje wykupienie",
    mixed: "Mieszane sygnały rynkowe",
    alignment: "ZGODNOŚĆ WSKAŹNIKÓW",
    trendStrength: "SIŁA TRENDU",
    weak: "Słaba",
    moderate: "Umiarkowana",
    strong: "Silna",
    confirmations: "potwierdzeń",
    trendUnclear: "Kierunek trendu jest niejasny",
    emaSpread: "Rozpiętość EMA 20–50",
    smaSlope: "Zmiana SMA 200 w ciągu 20 dni",
    whySignal: "DLACZEGO TEN SYGNAŁ?",
    confirms: "Potwierdzają kierunek",
    opposes: "Przeczą kierunkowi",
    noOpposition: "Brak wyraźnych przeciwnych wskaźników",
    noConfirmation: "Brak wskaźników potwierdzających",
    explainBear: "Układ EMA, RSI i MACD wskazuje na słabość rynku i przewagę kierunku spadkowego.",
    explainRecovery: "Dodatni histogram MACD pokazuje odbudowę krótkoterminowego impetu, ale nie potwierdza jeszcze długoterminowego odwrócenia trendu.",
    explainBull: "Układ EMA, RSI i MACD wskazuje głównie na kierunek wzrostowy.",
    explainWeakening: "Ujemny histogram MACD wskazuje na słabnięcie impetu wzrostowego.",
    explainMixed: "Wskaźniki są rozbieżne. Stabilny kierunek rynku nie został jeszcze potwierdzony.",
    biasBear: "Przeważa kierunek spadkowy",
    biasBull: "Przeważa kierunek wzrostowy",
    biasMixed: "Kierunek nie jest jeszcze jasny",
    valuesTitle: "WARTOŚCI WSKAŹNIKÓW",
    scoreNote: "Liczba warunków potwierdzających kierunek, a nie prawdopodobieństwo prognozy.",
    note: "Na podstawie dziennych danych historycznych. Siła trendu jest szacowana na podstawie rozpiętości EMA, nachylenia SMA 200 i zgodności wskaźników. To nie jest rekomendacja inwestycyjna.",
  },
  cs: {
    title: "TECHNICKÉ UKAZATELE",
    subtitle: "Vypočítáno z historických denních cen",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Signální linie",
    histogram: "Histogram",
    loading: "Načítání ukazatelů...",
    error: "Ukazatele se nepodařilo načíst",
    above: "Nad",
    below: "Pod",
    neutral: "Neutrální",
    bullish: "MACD nad signální linií",
    bearish: "MACD pod signální linií",
    analysis: "CELKOVÝ TECHNICKÝ SIGNÁL",
    strongBull: "Silný rostoucí trend",
    bull: "Rostoucí trend",
    bear: "Klesající trend",
    strongBear: "Silný klesající trend",
    recovery: "Obrat k růstu",
    weakening: "Slábnoucí růstové momentum",
    oversold: "RSI ukazuje přeprodanost",
    overbought: "RSI ukazuje překoupenost",
    mixed: "Smíšené tržní signály",
    alignment: "SOULAD UKAZATELŮ",
    trendStrength: "SÍLA TRENDU",
    weak: "Slabá",
    moderate: "Střední",
    strong: "Silná",
    confirmations: "potvrzení",
    trendUnclear: "Směr trendu není jasný",
    emaSpread: "Rozdíl EMA 20–50",
    smaSlope: "Změna SMA 200 za 20 dní",
    whySignal: "PROČ TENTO SIGNÁL?",
    confirms: "Potvrzují směr",
    opposes: "Jsou v rozporu se směrem",
    noOpposition: "Žádné zřetelné protichůdné ukazatele",
    noConfirmation: "Žádné potvrzující ukazatele",
    explainBear: "Struktura EMA, RSI a MACD ukazuje na slabost trhu a převahu klesajícího směru.",
    explainRecovery: "Kladný histogram MACD ukazuje obnovu krátkodobého momenta, ale zatím nepotvrzuje dlouhodobý obrat trendu.",
    explainBull: "Struktura EMA, RSI a MACD ukazuje převážně rostoucí směr.",
    explainWeakening: "Záporný histogram MACD ukazuje na slábnutí růstového momenta.",
    explainMixed: "Ukazatele si odporují. Stabilní směr trhu zatím nebyl potvrzen.",
    biasBear: "Převažuje klesající směr",
    biasBull: "Převažuje rostoucí směr",
    biasMixed: "Směr zatím není jasný",
    valuesTitle: "HODNOTY UKAZATELŮ",
    scoreNote: "Počet podmínek potvrzujících směr, nikoli pravděpodobnost prognózy.",
    note: "Vychází z historických denních dat. Síla trendu se odhaduje podle rozpětí EMA, sklonu SMA 200 a souladu ukazatelů. Nejde o investiční doporučení.",
  },
  ro: {
    title: "INDICATORI TEHNICI",
    subtitle: "Calculați pe baza prețurilor istorice zilnice",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Linia de semnal",
    histogram: "Histogramă",
    loading: "Se încarcă indicatorii...",
    error: "Nu s-au putut încărca indicatorii",
    above: "Peste",
    below: "Sub",
    neutral: "Neutru",
    bullish: "MACD peste linia de semnal",
    bearish: "MACD sub linia de semnal",
    analysis: "SEMNAL TEHNIC GENERAL",
    strongBull: "Tendință puternic ascendentă",
    bull: "Tendință ascendentă",
    bear: "Tendință descendentă",
    strongBear: "Tendință puternic descendentă",
    recovery: "Impuls de redresare",
    weakening: "Slăbirea impulsului ascendent",
    oversold: "RSI indică supravânzare",
    overbought: "RSI indică supracumpărare",
    mixed: "Semnale de piață mixte",
    alignment: "ALINIEREA INDICATORILOR",
    trendStrength: "PUTEREA TENDINȚEI",
    weak: "Slabă",
    moderate: "Moderată",
    strong: "Puternică",
    confirmations: "confirmări",
    trendUnclear: "Direcția tendinței nu este clară",
    emaSpread: "Diferența EMA 20–50",
    smaSlope: "Modificarea SMA 200 în 20 de zile",
    whySignal: "DE CE ACEST SEMNAL?",
    confirms: "Confirmă direcția",
    opposes: "Contrazice direcția",
    noOpposition: "Nu există indicatori clar opuși",
    noConfirmation: "Nu există indicatori de confirmare",
    explainBear: "Structura EMA, RSI și MACD indică slăbiciunea pieței și predominanța direcției descendente.",
    explainRecovery: "Histograma MACD pozitivă arată redresarea impulsului pe termen scurt, dar nu confirmă încă inversarea tendinței pe termen lung.",
    explainBull: "Structura EMA, RSI și MACD indică în principal o direcție ascendentă.",
    explainWeakening: "Histograma MACD negativă indică slăbirea impulsului ascendent.",
    explainMixed: "Indicatorii nu sunt de acord. Direcția stabilă a pieței nu a fost încă confirmată.",
    biasBear: "Predomină direcția descendentă",
    biasBull: "Predomină direcția ascendentă",
    biasMixed: "Direcția nu este încă clară",
    valuesTitle: "VALORILE INDICATORILOR",
    scoreNote: "Numărul condițiilor care confirmă direcția, nu probabilitatea unei prognoze.",
    note: "Pe baza datelor istorice zilnice. Puterea tendinței este estimată folosind diferența EMA, panta SMA 200 și alinierea indicatorilor. Nu este o recomandare de tranzacționare.",
  },
  it: {
    title: "INDICATORI TECNICI",
    subtitle: "Calcolati sui prezzi storici giornalieri",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Linea del segnale",
    histogram: "Istogramma",
    loading: "Caricamento indicatori...",
    error: "Impossibile caricare gli indicatori",
    above: "Sopra",
    below: "Sotto",
    neutral: "Neutrale",
    bullish: "MACD sopra la linea del segnale",
    bearish: "MACD sotto la linea del segnale",
    analysis: "SEGNALE TECNICO COMPLESSIVO",
    strongBull: "Forte tendenza rialzista",
    bull: "Tendenza rialzista",
    bear: "Tendenza ribassista",
    strongBear: "Forte tendenza ribassista",
    recovery: "Slancio di recupero",
    weakening: "Indebolimento dello slancio rialzista",
    oversold: "RSI indica ipervenduto",
    overbought: "RSI indica ipercomprato",
    mixed: "Segnali di mercato contrastanti",
    alignment: "ALLINEAMENTO DEGLI INDICATORI",
    trendStrength: "FORZA DEL TREND",
    weak: "Debole",
    moderate: "Moderata",
    strong: "Forte",
    confirmations: "conferme",
    trendUnclear: "La direzione del trend non è chiara",
    emaSpread: "Differenza EMA 20–50",
    smaSlope: "Variazione SMA 200 in 20 giorni",
    whySignal: "PERCHÉ QUESTO SEGNALE?",
    confirms: "Confermano la direzione",
    opposes: "Contraddicono la direzione",
    noOpposition: "Nessun indicatore chiaramente contrario",
    noConfirmation: "Nessun indicatore di conferma",
    explainBear: "La struttura EMA, RSI e MACD indica debolezza del mercato e prevalenza della direzione ribassista.",
    explainRecovery: "L'istogramma MACD positivo mostra il recupero dello slancio a breve termine, ma non conferma ancora un'inversione del trend a lungo termine.",
    explainBull: "La struttura EMA, RSI e MACD indica prevalentemente una direzione rialzista.",
    explainWeakening: "L'istogramma MACD negativo indica un indebolimento dello slancio rialzista.",
    explainMixed: "Gli indicatori sono discordanti. Una direzione stabile del mercato non è ancora confermata.",
    biasBear: "Prevale la direzione ribassista",
    biasBull: "Prevale la direzione rialzista",
    biasMixed: "La direzione non è ancora chiara",
    valuesTitle: "VALORI DEGLI INDICATORI",
    scoreNote: "Numero di condizioni che confermano la direzione, non probabilità di una previsione.",
    note: "Basato su dati storici giornalieri. La forza del trend è stimata tramite differenza EMA, pendenza SMA 200 e allineamento degli indicatori. Non è una raccomandazione di investimento.",
  },
  nl: {
    title: "TECHNISCHE INDICATOREN",
    subtitle: "Berekend op basis van historische dagprijzen",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Signaallijn",
    histogram: "Histogram",
    loading: "Indicatoren laden...",
    error: "Indicatoren konden niet worden geladen",
    above: "Boven",
    below: "Onder",
    neutral: "Neutraal",
    bullish: "MACD boven de signaallijn",
    bearish: "MACD onder de signaallijn",
    analysis: "ALGEMEEN TECHNISCH SIGNAAL",
    strongBull: "Sterke opwaartse trend",
    bull: "Opwaartse trend",
    bear: "Neerwaartse trend",
    strongBear: "Sterke neerwaartse trend",
    recovery: "Herstelmomentum",
    weakening: "Verzwakkend opwaarts momentum",
    oversold: "RSI wijst op oversold",
    overbought: "RSI wijst op overbought",
    mixed: "Gemengde marktsignalen",
    alignment: "AFSTEMMING VAN INDICATOREN",
    trendStrength: "TRENDSTERKTE",
    weak: "Zwak",
    moderate: "Gemiddeld",
    strong: "Sterk",
    confirmations: "bevestigingen",
    trendUnclear: "De trendrichting is onduidelijk",
    emaSpread: "EMA 20–50 verschil",
    smaSlope: "Verandering SMA 200 over 20 dagen",
    whySignal: "WAAROM DIT SIGNAAL?",
    confirms: "Bevestigen de richting",
    opposes: "Spreken de richting tegen",
    noOpposition: "Geen duidelijke tegengestelde indicatoren",
    noConfirmation: "Geen bevestigende indicatoren",
    explainBear: "De EMA-structuur, RSI en MACD wijzen op een zwakke markt en een overheersende neerwaartse richting.",
    explainRecovery: "Het positieve MACD-histogram toont herstel van het kortetermijnmomentum, maar bevestigt nog geen langetermijntrendomkeer.",
    explainBull: "De EMA-structuur, RSI en MACD wijzen voornamelijk op een opwaartse richting.",
    explainWeakening: "Het negatieve MACD-histogram wijst op verzwakkend opwaarts momentum.",
    explainMixed: "De indicatoren spreken elkaar tegen. Een stabiele marktrichting is nog niet bevestigd.",
    biasBear: "Neerwaartse richting overheerst",
    biasBull: "Opwaartse richting overheerst",
    biasMixed: "De richting is nog niet duidelijk",
    valuesTitle: "INDICATORWAARDEN",
    scoreNote: "Aantal voorwaarden dat de richting ondersteunt, niet de waarschijnlijkheid van een voorspelling.",
    note: "Gebaseerd op historische daggegevens. Trendsterkte wordt geschat met het EMA-verschil, de SMA 200-helling en de afstemming van indicatoren. Geen handelsadvies.",
  },
  el: {
    title: "ΤΕΧΝΙΚΟΙ ΔΕΙΚΤΕΣ",
    subtitle: "Υπολογισμένοι από ιστορικές ημερήσιες τιμές",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Γραμμή σήματος",
    histogram: "Ιστόγραμμα",
    loading: "Φόρτωση δεικτών...",
    error: "Δεν ήταν δυνατή η φόρτωση των δεικτών",
    above: "Πάνω από",
    below: "Κάτω από",
    neutral: "Ουδέτερο",
    bullish: "Το MACD πάνω από τη γραμμή σήματος",
    bearish: "Το MACD κάτω από τη γραμμή σήματος",
    analysis: "ΣΥΝΟΛΙΚΟ ΤΕΧΝΙΚΟ ΣΗΜΑ",
    strongBull: "Ισχυρή ανοδική τάση",
    bull: "Ανοδική τάση",
    bear: "Καθοδική τάση",
    strongBear: "Ισχυρή καθοδική τάση",
    recovery: "Ορμή ανάκαμψης",
    weakening: "Εξασθένηση ανοδικής ορμής",
    oversold: "Το RSI δείχνει υπερπώληση",
    overbought: "Το RSI δείχνει υπεραγορά",
    mixed: "Μικτά σήματα αγοράς",
    alignment: "ΕΥΘΥΓΡΑΜΜΙΣΗ ΔΕΙΚΤΩΝ",
    trendStrength: "ΙΣΧΥΣ ΤΑΣΗΣ",
    weak: "Ασθενής",
    moderate: "Μέτρια",
    strong: "Ισχυρή",
    confirmations: "επιβεβαιώσεις",
    trendUnclear: "Η κατεύθυνση της τάσης δεν είναι σαφής",
    emaSpread: "Διαφορά EMA 20–50",
    smaSlope: "Μεταβολή SMA 200 σε 20 ημέρες",
    whySignal: "ΓΙΑΤΙ ΑΥΤΟ ΤΟ ΣΗΜΑ?",
    confirms: "Επιβεβαιώνουν την κατεύθυνση",
    opposes: "Αντιτίθενται στην κατεύθυνση",
    noOpposition: "Δεν υπάρχουν σαφείς αντίθετοι δείκτες",
    noConfirmation: "Δεν υπάρχουν δείκτες επιβεβαίωσης",
    explainBear: "Η δομή EMA, το RSI και το MACD δείχνουν αδυναμία της αγοράς και επικράτηση καθοδικής κατεύθυνσης.",
    explainRecovery: "Το θετικό ιστόγραμμα MACD δείχνει ανάκαμψη της βραχυπρόθεσμης ορμής, αλλά δεν επιβεβαιώνει ακόμη μακροπρόθεσμη αντιστροφή τάσης.",
    explainBull: "Η δομή EMA, το RSI και το MACD δείχνουν κυρίως ανοδική κατεύθυνση.",
    explainWeakening: "Το αρνητικό ιστόγραμμα MACD δείχνει εξασθένηση της ανοδικής ορμής.",
    explainMixed: "Οι δείκτες διαφωνούν. Δεν έχει επιβεβαιωθεί ακόμη σταθερή κατεύθυνση της αγοράς.",
    biasBear: "Υπερισχύει η καθοδική κατεύθυνση",
    biasBull: "Υπερισχύει η ανοδική κατεύθυνση",
    biasMixed: "Η κατεύθυνση δεν είναι ακόμη σαφής",
    valuesTitle: "ΤΙΜΕΣ ΔΕΙΚΤΩΝ",
    scoreNote: "Αριθμός συνθηκών που υποστηρίζουν την κατεύθυνση, όχι πιθανότητα πρόβλεψης.",
    note: "Βασίζεται σε ιστορικά ημερήσια δεδομένα. Η ισχύς της τάσης εκτιμάται από τη διαφορά EMA, την κλίση SMA 200 και την ευθυγράμμιση των δεικτών. Δεν αποτελεί επενδυτική σύσταση.",
  },
  sk: {
    title: "TECHNICKÉ UKAZOVATELE",
    subtitle: "Vypočítané z historických denných cien",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Signálna línia",
    histogram: "Histogram",
    loading: "Načítavajú sa ukazovatele...",
    error: "Ukazovatele sa nepodarilo načítať",
    above: "Nad",
    below: "Pod",
    neutral: "Neutrálne",
    bullish: "MACD nad signálnou líniou",
    bearish: "MACD pod signálnou líniou",
    analysis: "CELKOVÝ TECHNICKÝ SIGNÁL",
    strongBull: "Silný rastúci trend",
    bull: "Rastúci trend",
    bear: "Klesajúci trend",
    strongBear: "Silný klesajúci trend",
    recovery: "Impulz zotavenia",
    weakening: "Slabnúce rastúce momentum",
    oversold: "RSI naznačuje prepredanosť",
    overbought: "RSI naznačuje prekúpenosť",
    mixed: "Zmiešané trhové signály",
    alignment: "SÚLAD UKAZOVATEĽOV",
    trendStrength: "SILA TRENDU",
    weak: "Slabá",
    moderate: "Stredná",
    strong: "Silná",
    confirmations: "potvrdení",
    trendUnclear: "Smer trendu nie je jasný",
    emaSpread: "Rozdiel EMA 20–50",
    smaSlope: "Zmena SMA 200 za 20 dní",
    whySignal: "PREČO TENTO SIGNÁL?",
    confirms: "Potvrdzujú smer",
    opposes: "Sú v rozpore so smerom",
    noOpposition: "Žiadne jasné protichodné ukazovatele",
    noConfirmation: "Žiadne potvrdzujúce ukazovatele",
    explainBear: "Štruktúra EMA, RSI a MACD naznačuje slabosť trhu a prevahu klesajúceho smeru.",
    explainRecovery: "Kladný histogram MACD ukazuje obnovu krátkodobého momenta, ale zatiaľ nepotvrdzuje dlhodobý obrat trendu.",
    explainBull: "Štruktúra EMA, RSI a MACD naznačuje prevažne rastúci smer.",
    explainWeakening: "Záporný histogram MACD naznačuje slabnutie rastúceho momenta.",
    explainMixed: "Ukazovatele si odporujú. Stabilný smer trhu zatiaľ nebol potvrdený.",
    biasBear: "Prevažuje klesajúci smer",
    biasBull: "Prevažuje rastúci smer",
    biasMixed: "Smer zatiaľ nie je jasný",
    valuesTitle: "HODNOTY UKAZOVATEĽOV",
    scoreNote: "Počet podmienok potvrdzujúcich smer, nie pravdepodobnosť prognózy.",
    note: "Vychádza z historických denných údajov. Sila trendu sa odhaduje podľa rozpätia EMA, sklonu SMA 200 a súladu ukazovateľov. Nejde o investičné odporúčanie.",
  },
  hu: {
    title: "TECHNIKAI MUTATÓK",
    subtitle: "Napi historikus árak alapján számítva",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Jelzővonal",
    histogram: "Hisztogram",
    loading: "Mutatók betöltése...",
    error: "A mutatókat nem sikerült betölteni",
    above: "Felett",
    below: "Alatt",
    neutral: "Semleges",
    bullish: "A MACD a jelzővonal felett",
    bearish: "A MACD a jelzővonal alatt",
    analysis: "ÁLTALÁNOS TECHNIKAI JELZÉS",
    strongBull: "Erős emelkedő trend",
    bull: "Emelkedő trend",
    bear: "Csökkenő trend",
    strongBear: "Erős csökkenő trend",
    recovery: "Helyreálló lendület",
    weakening: "Gyengülő emelkedő lendület",
    oversold: "Az RSI túladott állapotot jelez",
    overbought: "Az RSI túlvett állapotot jelez",
    mixed: "Vegyes piaci jelzések",
    alignment: "MUTATÓK ÖSSZHANGJA",
    trendStrength: "TREND ERŐSSÉGE",
    weak: "Gyenge",
    moderate: "Közepes",
    strong: "Erős",
    confirmations: "megerősítés",
    trendUnclear: "A trend iránya nem egyértelmű",
    emaSpread: "EMA 20–50 eltérés",
    smaSlope: "SMA 200 változása 20 nap alatt",
    whySignal: "MIÉRT EZ A JELZÉS?",
    confirms: "Megerősítik az irányt",
    opposes: "Ellentmondanak az iránynak",
    noOpposition: "Nincs egyértelmű ellentétes mutató",
    noConfirmation: "Nincs megerősítő mutató",
    explainBear: "Az EMA szerkezete, az RSI és a MACD a piac gyengeségét és a csökkenő irány túlsúlyát jelzi.",
    explainRecovery: "A pozitív MACD-hisztogram a rövid távú lendület helyreállását mutatja, de még nem erősíti meg a hosszú távú trendfordulót.",
    explainBull: "Az EMA szerkezete, az RSI és a MACD többnyire emelkedő irányt jelez.",
    explainWeakening: "A negatív MACD-hisztogram az emelkedő lendület gyengülését jelzi.",
    explainMixed: "A mutatók eltérő jelzéseket adnak. A stabil piaci irány még nem igazolt.",
    biasBear: "A csökkenő irány dominál",
    biasBull: "Az emelkedő irány dominál",
    biasMixed: "Az irány még nem egyértelmű",
    valuesTitle: "MUTATÓÉRTÉKEK",
    scoreNote: "Az irányt alátámasztó feltételek száma, nem az előrejelzés valószínűsége.",
    note: "Napi historikus adatokon alapul. A trend erősségét az EMA-eltérés, az SMA 200 meredeksége és a mutatók összhangja alapján becsüljük. Nem befektetési ajánlás.",
  },
  hr: {
    title: "TEHNIČKI POKAZATELJI",
    subtitle: "Izračunato na temelju povijesnih dnevnih cijena",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Signalna linija",
    histogram: "Histogram",
    loading: "Učitavanje pokazatelja...",
    error: "Nije moguće učitati pokazatelje",
    above: "Iznad",
    below: "Ispod",
    neutral: "Neutralno",
    bullish: "MACD iznad signalne linije",
    bearish: "MACD ispod signalne linije",
    analysis: "UKUPNI TEHNIČKI SIGNAL",
    strongBull: "Snažan uzlazni trend",
    bull: "Uzlazni trend",
    bear: "Silazni trend",
    strongBear: "Snažan silazni trend",
    recovery: "Zamah oporavka",
    weakening: "Slabljenje uzlaznog zamaha",
    oversold: "RSI pokazuje preprodanost",
    overbought: "RSI pokazuje prekupljenost",
    mixed: "Mješoviti tržišni signali",
    alignment: "USKLAĐENOST POKAZATELJA",
    trendStrength: "SNAGA TRENDA",
    weak: "Slaba",
    moderate: "Umjerena",
    strong: "Snažna",
    confirmations: "potvrda",
    trendUnclear: "Smjer trenda nije jasan",
    emaSpread: "Razlika EMA 20–50",
    smaSlope: "Promjena SMA 200 tijekom 20 dana",
    whySignal: "ZAŠTO OVAJ SIGNAL?",
    confirms: "Potvrđuju smjer",
    opposes: "Suprotstavljaju se smjeru",
    noOpposition: "Nema jasnih suprotnih pokazatelja",
    noConfirmation: "Nema pokazatelja potvrde",
    explainBear: "Struktura EMA, RSI i MACD pokazuje slabost tržišta i prevladavanje silaznog smjera.",
    explainRecovery: "Pozitivan MACD histogram pokazuje oporavak kratkoročnog zamaha, ali još ne potvrđuje dugoročni preokret trenda.",
    explainBull: "Struktura EMA, RSI i MACD uglavnom ukazuje na uzlazni smjer.",
    explainWeakening: "Negativan MACD histogram ukazuje na slabljenje uzlaznog zamaha.",
    explainMixed: "Pokazatelji se ne slažu. Stabilan smjer tržišta još nije potvrđen.",
    biasBear: "Prevladava silazni smjer",
    biasBull: "Prevladava uzlazni smjer",
    biasMixed: "Smjer još nije jasan",
    valuesTitle: "VRIJEDNOSTI POKAZATELJA",
    scoreNote: "Broj uvjeta koji potvrđuju smjer, a ne vjerojatnost prognoze.",
    note: "Temelji se na povijesnim dnevnim podacima. Snaga trenda procjenjuje se prema razlici EMA, nagibu SMA 200 i usklađenosti pokazatelja. Nije preporuka za trgovanje.",
  },
  sl: {
    title: "TEHNIČNI KAZALNIKI",
    subtitle: "Izračunano na podlagi zgodovinskih dnevnih cen",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Signalna črta",
    histogram: "Histogram",
    loading: "Nalaganje kazalnikov...",
    error: "Kazalnikov ni bilo mogoče naložiti",
    above: "Nad",
    below: "Pod",
    neutral: "Nevtralno",
    bullish: "MACD nad signalno črto",
    bearish: "MACD pod signalno črto",
    analysis: "SPLOŠNI TEHNIČNI SIGNAL",
    strongBull: "Močan naraščajoči trend",
    bull: "Naraščajoči trend",
    bear: "Padajoči trend",
    strongBear: "Močan padajoči trend",
    recovery: "Zagon okrevanja",
    weakening: "Slabljenje naraščajočega zagona",
    oversold: "RSI kaže preprodanost",
    overbought: "RSI kaže prekupljenost",
    mixed: "Mešani tržni signali",
    alignment: "USKLAJENOST KAZALNIKOV",
    trendStrength: "MOČ TRENDA",
    weak: "Šibka",
    moderate: "Zmerna",
    strong: "Močna",
    confirmations: "potrditev",
    trendUnclear: "Smer trenda ni jasna",
    emaSpread: "Razpon EMA 20–50",
    smaSlope: "Sprememba SMA 200 v 20 dneh",
    whySignal: "ZAKAJ TA SIGNAL?",
    confirms: "Potrjujejo smer",
    opposes: "Nasprotujejo smeri",
    noOpposition: "Ni jasnih nasprotujočih kazalnikov",
    noConfirmation: "Ni potrditvenih kazalnikov",
    explainBear: "Struktura EMA, RSI in MACD kaže na šibkost trga in prevlado padajoče smeri.",
    explainRecovery: "Pozitivni histogram MACD kaže okrevanje kratkoročnega zagona, vendar še ne potrjuje dolgoročnega obrata trenda.",
    explainBull: "Struktura EMA, RSI in MACD večinoma kaže na naraščajočo smer.",
    explainWeakening: "Negativni histogram MACD kaže na slabljenje naraščajočega zagona.",
    explainMixed: "Kazalniki si nasprotujejo. Stabilna smer trga še ni potrjena.",
    biasBear: "Prevladuje padajoča smer",
    biasBull: "Prevladuje naraščajoča smer",
    biasMixed: "Smer še ni jasna",
    valuesTitle: "VREDNOSTI KAZALNIKOV",
    scoreNote: "Število pogojev, ki potrjujejo smer, ne verjetnost napovedi.",
    note: "Temelji na zgodovinskih dnevnih podatkih. Moč trenda se oceni z razponom EMA, naklonom SMA 200 in usklajenostjo kazalnikov. To ni naložbeno priporočilo.",
  },
  bg: {
    title: "ТЕХНИЧЕСКИ ИНДИКАТОРИ",
    subtitle: "Изчислени въз основа на исторически дневни цени",
    ema20: "EMA 20",
    ema50: "EMA 50",
    sma200: "SMA 200",
    rsi: "RSI 14",
    macd: "MACD",
    signal: "Сигнална линия",
    histogram: "Хистограма",
    loading: "Зареждане на индикаторите...",
    error: "Индикаторите не могат да бъдат заредени",
    above: "Над",
    below: "Под",
    neutral: "Неутрално",
    bullish: "MACD над сигналната линия",
    bearish: "MACD под сигналната линия",
    analysis: "ОБЩ ТЕХНИЧЕСКИ СИГНАЛ",
    strongBull: "Силен възходящ тренд",
    bull: "Възходящ тренд",
    bear: "Низходящ тренд",
    strongBear: "Силен низходящ тренд",
    recovery: "Импулс на възстановяване",
    weakening: "Отслабване на възходящия импулс",
    oversold: "RSI показва свръхпродаденост",
    overbought: "RSI показва свръхкупеност",
    mixed: "Смесени пазарни сигнали",
    alignment: "СЪГЛАСУВАНОСТ НА ИНДИКАТОРИТЕ",
    trendStrength: "СИЛА НА ТРЕНДА",
    weak: "Слаба",
    moderate: "Умерена",
    strong: "Силна",
    confirmations: "потвърждения",
    trendUnclear: "Посоката на тренда не е ясна",
    emaSpread: "Разлика EMA 20–50",
    smaSlope: "Промяна на SMA 200 за 20 дни",
    whySignal: "ЗАЩО ТОЗИ СИГНАЛ?",
    confirms: "Потвърждават посоката",
    opposes: "Противоречат на посоката",
    noOpposition: "Няма ясни противоположни индикатори",
    noConfirmation: "Няма потвърждаващи индикатори",
    explainBear: "Структурата на EMA, RSI и MACD показва слабост на пазара и преобладаване на низходящата посока.",
    explainRecovery: "Положителната хистограма на MACD показва възстановяване на краткосрочния импулс, но все още не потвърждава дългосрочен обрат на тренда.",
    explainBull: "Структурата на EMA, RSI и MACD показва предимно възходяща посока.",
    explainWeakening: "Отрицателната хистограма на MACD показва отслабване на възходящия импулс.",
    explainMixed: "Индикаторите си противоречат. Стабилна пазарна посока все още не е потвърдена.",
    biasBear: "Преобладава низходящата посока",
    biasBull: "Преобладава възходящата посока",
    biasMixed: "Посоката все още не е ясна",
    valuesTitle: "СТОЙНОСТИ НА ИНДИКАТОРИТЕ",
    scoreNote: "Брой условия, подкрепящи посоката, а не вероятност за прогноза.",
    note: "На базата на исторически дневни данни. Силата на тренда се оценява чрез разликата EMA, наклона на SMA 200 и съгласуваността на индикаторите. Това не е инвестиционна препоръка.",
  },
  ru: {
    title: 'ТЕХНИЧЕСКИЕ ИНДИКАТОРЫ',
    subtitle: 'Расчёт по дневным историческим ценам',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Сигнальная линия',
    histogram: 'Гистограмма',
    loading: 'Загрузка индикаторов...',
    error: 'Не удалось загрузить индикаторы',
    above: 'Выше',
    below: 'Ниже',
    neutral: 'Нейтрально',
    bullish: 'MACD выше сигнальной линии',
    bearish: 'MACD ниже сигнальной линии',
    analysis: 'ОБЩИЙ ТЕХНИЧЕСКИЙ СИГНАЛ',
    strongBull: 'Выраженный восходящий тренд',
    bull: 'Восходящий тренд',
    bear: 'Нисходящий тренд',
    strongBear: 'Выраженный нисходящий тренд',
    recovery: 'Импульс восстановления',
    weakening: 'Ослабление восходящего импульса',
    oversold: 'RSI показывает перепроданность',
    overbought: 'RSI показывает перекупленность',
    mixed: 'Смешанные рыночные сигналы',
    alignment: 'СОГЛАСОВАННОСТЬ ИНДИКАТОРОВ',
    trendStrength: 'СИЛА ТРЕНДА',
    weak: 'Слабый',
    moderate: 'Умеренный',
    strong: 'Сильный',
    confirmations: 'подтверждений',
    trendUnclear: 'Направление тренда не определено',
    emaSpread: 'Расхождение EMA 20–50',
    smaSlope: 'Изменение SMA 200 за 20 дней',
    whySignal: 'ПОЧЕМУ ТАКОЙ СИГНАЛ?',
    confirms: 'Подтверждают направление',
    opposes: 'Противоречат направлению',
    noOpposition: 'Явных противоречий нет',
    noConfirmation: 'Нет подтверждающих показателей',
    explainBear: 'Структура EMA, RSI и MACD указывает на слабость рынка и преобладание нисходящего направления.',
    explainRecovery: 'Положительная гистограмма MACD показывает восстановление краткосрочного импульса. Это ещё не подтверждает разворот долгосрочного тренда.',
    explainBull: 'Структура EMA, RSI и MACD указывает на преобладание восходящего направления.',
    explainWeakening: 'Отрицательная гистограмма MACD указывает на ослабление восходящего импульса.',
    explainMixed: 'Показатели расходятся между собой. Устойчивое направление пока не подтверждено.',
    biasBear: 'Преобладает нисходящее направление',
    biasBull: 'Преобладает восходящее направление',
    biasMixed: 'Направление пока не определено',
    valuesTitle: 'ЗНАЧЕНИЯ ИНДИКАТОРОВ',
        scoreNote: "Количество условий, подтверждающих направление, а не вероятность прогноза.",
    note: 'Анализ основан на дневных исторических данных. Сила тренда оценивается по расхождению EMA, наклону SMA 200 и согласованности индикаторов. Не является торговой рекомендацией.'
  },

  uk: {
    title: 'ТЕХНІЧНІ ІНДИКАТОРИ',
    subtitle: 'Розрахунок за денними історичними цінами',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Сигнальна лінія',
    histogram: 'Гістограма',
    loading: 'Завантаження індикаторів...',
    error: 'Не вдалося завантажити індикатори',
    above: 'Вище',
    below: 'Нижче',
    neutral: 'Нейтрально',
    bullish: 'MACD вище сигнальної лінії',
    bearish: 'MACD нижче сигнальної лінії',
    analysis: 'ЗАГАЛЬНИЙ ТЕХНІЧНИЙ СИГНАЛ',
    strongBull: 'Виражений висхідний тренд',
    bull: 'Висхідний тренд',
    bear: 'Низхідний тренд',
    strongBear: 'Виражений низхідний тренд',
    recovery: 'Імпульс відновлення',
    weakening: 'Ослаблення висхідного імпульсу',
    oversold: 'RSI показує перепроданість',
    overbought: 'RSI показує перекупленість',
    mixed: 'Змішані ринкові сигнали',
    alignment: 'УЗГОДЖЕНІСТЬ ІНДИКАТОРІВ',
    trendStrength: 'СИЛА ТРЕНДУ',
    weak: 'Слабкий',
    moderate: 'Помірний',
    strong: 'Сильний',
    confirmations: 'підтверджень',
    trendUnclear: 'Напрямок тренду не визначений',
    emaSpread: 'Розбіжність EMA 20–50',
    smaSlope: 'Зміна SMA 200 за 20 днів',
    whySignal: 'ЧОМУ ТАКИЙ СИГНАЛ?',
    confirms: 'Підтверджують напрямок',
    opposes: 'Суперечать напрямку',
    noOpposition: 'Явних суперечностей немає',
    noConfirmation: 'Немає підтверджувальних показників',
    explainBear: 'Структура EMA, RSI та MACD вказує на слабкість ринку та перевагу низхідного напрямку.',
    explainRecovery: 'Позитивна гістограма MACD показує відновлення короткострокового імпульсу. Це ще не підтверджує розворот довгострокового тренду.',
    explainBull: 'Структура EMA, RSI та MACD вказує на перевагу висхідного напрямку.',
    explainWeakening: 'Негативна гістограма MACD вказує на ослаблення висхідного імпульсу.',
    explainMixed: 'Показники розходяться між собою. Стійкий напрямок поки не підтверджений.',
    biasBear: 'Переважає низхідний напрямок',
    biasBull: 'Переважає висхідний напрямок',
    biasMixed: 'Напрямок поки не визначений',
    valuesTitle: 'ЗНАЧЕННЯ ІНДИКАТОРІВ',
        scoreNote: "Кількість умов, що підтверджують напрямок, а не ймовірність прогнозу.",
    note: 'Аналіз базується на денних історичних даних. Сила тренду оцінюється за розбіжністю EMA, нахилом SMA 200 та узгодженістю індикаторів. Не є торговою рекомендацією.'
  },

  de: {
    title: 'TECHNISCHE INDIKATOREN',
    subtitle: 'Berechnung anhand täglicher historischer Preise',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Signallinie',
    histogram: 'Histogramm',
    loading: 'Indikatoren werden geladen...',
    error: 'Indikatoren konnten nicht geladen werden',
    above: 'Über',
    below: 'Unter',
    neutral: 'Neutral',
    bullish: 'MACD über Signallinie',
    bearish: 'MACD unter Signallinie',
    analysis: 'ALLGEMEINES TECHNISCHES SIGNAL',
    strongBull: 'Deutlicher Aufwärtstrend',
    bull: 'Aufwärtstrend',
    bear: 'Abwärtstrend',
    strongBear: 'Deutlicher Abwärtstrend',
    recovery: 'Erholungsimpuls',
    weakening: 'Nachlassender Aufwärtsimpuls',
    oversold: 'RSI zeigt überverkaufte Lage',
    overbought: 'RSI zeigt überkaufte Lage',
    mixed: 'Gemischte Marktsignale',
    alignment: 'ÜBEREINSTIMMUNG DER INDIKATOREN',
    trendStrength: 'TRENDSTÄRKE',
    weak: 'Schwach',
    moderate: 'Mittel',
    strong: 'Stark',
    confirmations: 'Bestätigungen',
    trendUnclear: 'Trendrichtung nicht eindeutig',
    emaSpread: 'Abstand zwischen EMA 20 und 50',
    smaSlope: 'Änderung der SMA 200 in 20 Tagen',
    whySignal: 'WARUM DIESES SIGNAL?',
    confirms: 'Bestätigen die Richtung',
    opposes: 'Sprechen gegen die Richtung',
    noOpposition: 'Keine deutlichen Gegensignale',
    noConfirmation: 'Keine bestätigenden Indikatoren',
    explainBear: 'EMA, RSI und MACD weisen auf einen schwachen Markt und eine vorherrschende Abwärtsrichtung hin.',
    explainRecovery: 'Das positive MACD-Histogramm zeigt eine Erholung des kurzfristigen Momentums, bestätigt aber noch keine langfristige Trendwende.',
    explainBull: 'EMA, RSI und MACD weisen überwiegend auf eine Aufwärtsrichtung hin.',
    explainWeakening: 'Das negative MACD-Histogramm zeigt ein nachlassendes Aufwärtsmomentum.',
    explainMixed: 'Die Indikatoren widersprechen sich. Eine stabile Marktrichtung ist noch nicht bestätigt.',
    biasBear: 'Abwärtsrichtung überwiegt',
    biasBull: 'Aufwärtsrichtung überwiegt',
    biasMixed: 'Richtung noch unklar',
    valuesTitle: 'INDIKATORWERTE',
        scoreNote: "Anzahl der Bedingungen, die die Richtung bestätigen – keine Prognosewahrscheinlichkeit.",
    note: 'Analyse anhand täglicher historischer Daten. Die Trendstärke basiert auf EMA-Abstand, SMA-200-Steigung und Indikatorübereinstimmung. Keine Anlageempfehlung.'
  },

  sv:     {
        title: "TEKNISKA INDIKATORER",
        subtitle: "Beräknade från historiska dagspriser",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signallinje",
        histogram: "Histogram",
        loading: "Läser in indikatorer...",
        error: "Det gick inte att läsa in indikatorerna",
        above: "Över",
        below: "Under",
        neutral: "Neutral",
        bullish: "MACD över signallinjen",
        bearish: "MACD under signallinjen",
        analysis: "ÖVERGRIPANDE TEKNISK SIGNAL",
        strongBull: "Stark uppåttrend",
        bull: "Uppåttrend",
        bear: "Nedåttrend",
        strongBear: "Stark nedåttrend",
        recovery: "Återhämtningstakt",
        weakening: "Avtagande uppåtgående momentum",
        oversold: "RSI visar översålda förhållanden",
        overbought: "RSI visar överköpta förhållanden",
        mixed: "Blandade marknadssignaler",
        alignment: "INDIKATORERNAS SAMSTÄMMIGHET",
        trendStrength: "TRENDSTYRKA",
        weak: "Svag",
        moderate: "Måttlig",
        strong: "Stark",
        confirmations: "bekräftelser",
        trendUnclear: "Trendens riktning är oklar",
        emaSpread: "EMA 20–50-spridning",
        smaSlope: "SMA 200-förändring under 20 dagar",
        whySignal: "VARFÖR DENNA SIGNAL?",
        confirms: "Bekräftar riktningen",
        opposes: "Går emot riktningen",
        noOpposition: "Inga tydliga motstridiga indikatorer",
        noConfirmation: "Inga bekräftande indikatorer",
        explainBear: "EMA-struktur, RSI och MACD visar marknadssvaghet och en dominerande nedåtgående riktning.",
        explainRecovery: "Det positiva MACD-histogrammet visar att det kortsiktiga momentumet återhämtar sig, men bekräftar ännu ingen långsiktig trendvändning.",
        explainBull: "EMA-struktur, RSI och MACD visar huvudsakligen en uppåtgående riktning.",
        explainWeakening: "Det negativa MACD-histogrammet visar ett försvagat uppåtgående momentum.",
        explainMixed: "Indikatorerna ger motstridiga signaler. En stabil marknadsriktning har ännu inte bekräftats.",
        biasBear: "Nedåtgående riktning dominerar",
        biasBull: "Uppåtgående riktning dominerar",
        biasMixed: "Riktningen är ännu oklar",
        valuesTitle: "INDIKATORVÄRDEN",
        scoreNote: "Antalet villkor som stöder riktningen, inte sannolikheten för en prognos.",
        note: "Baserat på historiska dagsdata. Trendstyrkan uppskattas med EMA-spridning, SMA 200-lutning och indikatorernas samstämmighet. Inte en handelsrekommendation."
    },
  da:     {
        title: "TEKNISKE INDIKATORER",
        subtitle: "Beregnet ud fra historiske dagspriser",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signallinje",
        histogram: "Histogram",
        loading: "Indlæser indikatorer...",
        error: "Indikatorerne kunne ikke indlæses",
        above: "Over",
        below: "Under",
        neutral: "Neutral",
        bullish: "MACD over signallinjen",
        bearish: "MACD under signallinjen",
        analysis: "SAMLET TEKNISK SIGNAL",
        strongBull: "Stærk opadgående tendens",
        bull: "Opadgående tendens",
        bear: "Nedadgående tendens",
        strongBear: "Stærk nedadgående tendens",
        recovery: "Genopretningsmomentum",
        weakening: "Svagere opadgående momentum",
        oversold: "RSI viser oversolgte forhold",
        overbought: "RSI viser overkøbte forhold",
        mixed: "Blandede markedssignaler",
        alignment: "INDIKATORERNES SAMMENHÆNG",
        trendStrength: "TRENDESTYRKE",
        weak: "Svag",
        moderate: "Moderat",
        strong: "Stærk",
        confirmations: "bekræftelser",
        trendUnclear: "Trendens retning er uklar",
        emaSpread: "EMA 20–50-spænd",
        smaSlope: "SMA 200-ændring over 20 dage",
        whySignal: "HVORFOR DETTE SIGNAL?",
        confirms: "Bekræfter retningen",
        opposes: "Modarbejder retningen",
        noOpposition: "Ingen tydelige modstridende indikatorer",
        noConfirmation: "Ingen bekræftende indikatorer",
        explainBear: "EMA-struktur, RSI og MACD viser markedssvaghed og en dominerende nedadgående retning.",
        explainRecovery: "Det positive MACD-histogram viser genoprettet kortsigtet momentum, men bekræfter endnu ikke en langsigtet trendvending.",
        explainBull: "EMA-struktur, RSI og MACD peger overvejende på en opadgående retning.",
        explainWeakening: "Det negative MACD-histogram viser svækket opadgående momentum.",
        explainMixed: "Indikatorerne er uenige. En stabil markedsretning er endnu ikke bekræftet.",
        biasBear: "Nedadgående retning dominerer",
        biasBull: "Opadgående retning dominerer",
        biasMixed: "Retningen er endnu uklar",
        valuesTitle: "INDIKATORVÆRDIER",
        scoreNote: "Antallet af betingelser, der understøtter retningen, ikke sandsynligheden for en prognose.",
        note: "Baseret på historiske dagsdata. Trendstyrken estimeres ud fra EMA-spænd, SMA 200-hældning og indikatorernes sammenhæng. Ikke en handelsanbefaling."
    },
  no:     {
        title: "TEKNISKE INDIKATORER",
        subtitle: "Beregnet fra historiske dagspriser",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signallinje",
        histogram: "Histogram",
        loading: "Laster inn indikatorer...",
        error: "Kunne ikke laste inn indikatorene",
        above: "Over",
        below: "Under",
        neutral: "Nøytral",
        bullish: "MACD over signallinjen",
        bearish: "MACD under signallinjen",
        analysis: "SAMLET TEKNISK SIGNAL",
        strongBull: "Sterk oppadgående trend",
        bull: "Oppadgående trend",
        bear: "Nedadgående trend",
        strongBear: "Sterk nedadgående trend",
        recovery: "Gjenopprettingsmomentum",
        weakening: "Svekket oppadgående momentum",
        oversold: "RSI indikerer oversolgte forhold",
        overbought: "RSI indikerer overkjøpte forhold",
        mixed: "Blandede markedssignaler",
        alignment: "INDIKATORSAMSVAR",
        trendStrength: "TRENDSTYRKE",
        weak: "Svak",
        moderate: "Moderat",
        strong: "Sterk",
        confirmations: "bekreftelser",
        trendUnclear: "Trendretningen er uklar",
        emaSpread: "EMA 20–50-spredning",
        smaSlope: "SMA 200-endring over 20 dager",
        whySignal: "HVORFOR DETTE SIGNALET?",
        confirms: "Bekrefter retningen",
        opposes: "Motarbeider retningen",
        noOpposition: "Ingen tydelige motstridende indikatorer",
        noConfirmation: "Ingen bekreftende indikatorer",
        explainBear: "EMA-struktur, RSI og MACD viser markedssvakhet og en dominerende nedadgående retning.",
        explainRecovery: "Det positive MACD-histogrammet viser at kortsiktig momentum er i bedring, men bekrefter ennå ikke en langsiktig trendvending.",
        explainBull: "EMA-struktur, RSI og MACD indikerer stort sett en oppadgående retning.",
        explainWeakening: "Det negative MACD-histogrammet indikerer svekket oppadgående momentum.",
        explainMixed: "Indikatorene er uenige. En stabil markedsretning er ennå ikke bekreftet.",
        biasBear: "Nedadgående retning dominerer",
        biasBull: "Oppadgående retning dominerer",
        biasMixed: "Retningen er foreløpig uklar",
        valuesTitle: "INDIKATORVERDIER",
        scoreNote: "Antall vilkår som støtter retningen, ikke sannsynligheten for en prognose.",
        note: "Basert på historiske dagsdata. Trendstyrke anslås ved hjelp av EMA-spredning, SMA 200-helning og indikatorsamsvar. Ikke en handelsanbefaling."
    },
  fi:     {
        title: "TEKNISET INDIKAATTORIT",
        subtitle: "Laskettu historiallisista päivähinnoista",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signaaliviiva",
        histogram: "Histogrammi",
        loading: "Ladataan indikaattoreita...",
        error: "Indikaattoreita ei voitu ladata",
        above: "Yli",
        below: "Alle",
        neutral: "Neutraali",
        bullish: "MACD signaaliviivan yläpuolella",
        bearish: "MACD signaaliviivan alapuolella",
        analysis: "KOKONAISTEKNINEN SIGNAALI",
        strongBull: "Vahva nousutrendi",
        bull: "Nousutrendi",
        bear: "Laskutrendi",
        strongBear: "Vahva laskutrendi",
        recovery: "Palautuva momentum",
        weakening: "Heikkenevä nousumomentum",
        oversold: "RSI osoittaa ylimyytyä tilannetta",
        overbought: "RSI osoittaa yliostettua tilannetta",
        mixed: "Sekalaiset markkinasignaalit",
        alignment: "INDIKAATTOREIDEN YHTENÄISYYS",
        trendStrength: "TRENDIN VAHVUUS",
        weak: "Heikko",
        moderate: "Kohtalainen",
        strong: "Vahva",
        confirmations: "vahvistusta",
        trendUnclear: "Trendin suunta on epäselvä",
        emaSpread: "EMA 20–50 -ero",
        smaSlope: "SMA 200:n muutos 20 päivässä",
        whySignal: "MIKSI TÄMÄ SIGNAALI?",
        confirms: "Vahvistaa suunnan",
        opposes: "On ristiriidassa suunnan kanssa",
        noOpposition: "Ei selkeitä vastakkaisia indikaattoreita",
        noConfirmation: "Ei vahvistavia indikaattoreita",
        explainBear: "EMA-rakenne, RSI ja MACD osoittavat markkinoiden heikkoutta ja vallitsevaa laskusuuntaa.",
        explainRecovery: "Positiivinen MACD-histogrammi osoittaa lyhyen aikavälin momentumin elpyvän, mutta ei vielä vahvista pitkän aikavälin trendikäännettä.",
        explainBull: "EMA-rakenne, RSI ja MACD osoittavat pääosin noususuuntaa.",
        explainWeakening: "Negatiivinen MACD-histogrammi osoittaa nousumomentumin heikkenemistä.",
        explainMixed: "Indikaattorit ovat eri mieltä. Vakaata markkinasuuntaa ei ole vielä vahvistettu.",
        biasBear: "Laskusuunta vallitsee",
        biasBull: "Noususuunta vallitsee",
        biasMixed: "Suunta ei ole vielä selvä",
        valuesTitle: "INDIKAATTORIEN ARVOT",
        scoreNote: "Suunnan vahvistavien ehtojen määrä, ei ennusteen todennäköisyys.",
        note: "Perustuu historiallisiin päivätietoihin. Trendin vahvuus arvioidaan EMA-eron, SMA 200:n kulmakertoimen ja indikaattorien yhtenäisyyden avulla. Ei kaupankäyntisuositus."
    },
  et:     {
        title: "TEHNILISED INDIKAATORID",
        subtitle: "Arvutatud ajalooliste päevahindade põhjal",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signaalijoon",
        histogram: "Histogramm",
        loading: "Indikaatorite laadimine...",
        error: "Indikaatoreid ei õnnestunud laadida",
        above: "Üle",
        below: "Alla",
        neutral: "Neutraalne",
        bullish: "MACD on signaalijoonest kõrgemal",
        bearish: "MACD on signaalijoonest madalamal",
        analysis: "ÜLDINE TEHNILINE SIGNAAL",
        strongBull: "Tugev tõusutrend",
        bull: "Tõusutrend",
        bear: "Langustrend",
        strongBear: "Tugev langustrend",
        recovery: "Taastuv hoog",
        weakening: "Nõrgenev tõusumomentum",
        oversold: "RSI näitab ülemüüdud olukorda",
        overbought: "RSI näitab üleostetud olukorda",
        mixed: "Segased turusignaalid",
        alignment: "INDIKAATORITE KOOSKÕLA",
        trendStrength: "TRENDi TUGEVUS",
        weak: "Nõrk",
        moderate: "Mõõdukas",
        strong: "Tugev",
        confirmations: "kinnitust",
        trendUnclear: "Trendi suund on ebaselge",
        emaSpread: "EMA 20–50 vahe",
        smaSlope: "SMA 200 muutus 20 päeva jooksul",
        whySignal: "MIKS SEE SIGNAAL?",
        confirms: "Kinnitab suunda",
        opposes: "On suunaga vastuolus",
        noOpposition: "Selgeid vastassuunalisi indikaatoreid pole",
        noConfirmation: "Kinnitavaid indikaatoreid pole",
        explainBear: "EMA struktuur, RSI ja MACD näitavad turu nõrkust ning valitsevat langussuunda.",
        explainRecovery: "Positiivne MACD histogramm näitab lühiajalise hoo taastumist, kuid ei kinnita veel pikaajalist trendipööret.",
        explainBull: "EMA struktuur, RSI ja MACD viitavad peamiselt tõususuunale.",
        explainWeakening: "Negatiivne MACD histogramm näitab tõusumomendi nõrgenemist.",
        explainMixed: "Indikaatorid on vastuolulised. Stabiilset turusuunda pole veel kinnitatud.",
        biasBear: "Valitseb langussuund",
        biasBull: "Valitseb tõususuund",
        biasMixed: "Suund pole veel selge",
        valuesTitle: "INDIKAATORITE VÄÄRTUSED",
        scoreNote: "Suunda kinnitavate tingimuste arv, mitte prognoosi tõenäosus.",
        note: "Põhineb ajaloolistel päevaandmetel. Trendi tugevust hinnatakse EMA vahe, SMA 200 kalde ja indikaatorite kooskõla järgi. Ei ole kauplemissoovitus."
    },
  lv:     {
        title: "TEHNISKIE INDIKATORI",
        subtitle: "Aprēķināti no vēsturiskajām dienas cenām",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signāla līnija",
        histogram: "Histogramma",
        loading: "Ielādē indikatorus...",
        error: "Neizdevās ielādēt indikatorus",
        above: "Virs",
        below: "Zem",
        neutral: "Neitrāls",
        bullish: "MACD virs signāla līnijas",
        bearish: "MACD zem signāla līnijas",
        analysis: "KOPĒJAIS TEHNISKAIS SIGNĀLS",
        strongBull: "Spēcīga augšupejoša tendence",
        bull: "Augšupejoša tendence",
        bear: "Lejupslīdoša tendence",
        strongBear: "Spēcīga lejupslīdoša tendence",
        recovery: "Atjaunošanās impulss",
        weakening: "Vājinošs augšupejošs impulss",
        oversold: "RSI norāda uz pārpārdotu situāciju",
        overbought: "RSI norāda uz pārpirktu situāciju",
        mixed: "Jaukti tirgus signāli",
        alignment: "INDIKATORU SASKAŅOTĪBA",
        trendStrength: "TENDENCES SPĒKS",
        weak: "Vājš",
        moderate: "Mērens",
        strong: "Spēcīgs",
        confirmations: "apstiprinājumi",
        trendUnclear: "Tendences virziens nav skaidrs",
        emaSpread: "EMA 20–50 starpība",
        smaSlope: "SMA 200 izmaiņas 20 dienās",
        whySignal: "KĀPĒC ŠIS SIGNĀLS?",
        confirms: "Apstiprina virzienu",
        opposes: "Ir pretrunā virzienam",
        noOpposition: "Nav skaidru pretēju indikatoru",
        noConfirmation: "Nav apstiprinošu indikatoru",
        explainBear: "EMA struktūra, RSI un MACD norāda uz tirgus vājumu un dominējošu lejupslīdi.",
        explainRecovery: "Pozitīvā MACD histogramma rāda īstermiņa impulsa atjaunošanos, bet vēl neapstiprina ilgtermiņa tendences maiņu.",
        explainBull: "EMA struktūra, RSI un MACD pārsvarā norāda uz augšupejošu virzienu.",
        explainWeakening: "Negatīvā MACD histogramma norāda uz augšupejoša impulsa vājināšanos.",
        explainMixed: "Indikatori ir pretrunīgi. Stabils tirgus virziens vēl nav apstiprināts.",
        biasBear: "Dominē lejupslīdošs virziens",
        biasBull: "Dominē augšupejošs virziens",
        biasMixed: "Virziens vēl nav skaidrs",
        valuesTitle: "INDIKATORU VĒRTĪBAS",
        scoreNote: "Nosacījumu skaits, kas apstiprina virzienu, nevis prognozes varbūtība.",
        note: "Balstīts uz vēsturiskajiem dienas datiem. Tendences spēks tiek novērtēts pēc EMA starpības, SMA 200 slīpuma un indikatoru saskaņotības. Tas nav tirdzniecības ieteikums."
    },
  lt:     {
        title: "TECHNINIAI RODIKLIAI",
        subtitle: "Apskaičiuota pagal istorines dienos kainas",
        ema20: "EMA 20",
        ema50: "EMA 50",
        sma200: "SMA 200",
        rsi: "RSI 14",
        macd: "MACD",
        signal: "Signalo linija",
        histogram: "Histograma",
        loading: "Įkeliami rodikliai...",
        error: "Nepavyko įkelti rodiklių",
        above: "Virš",
        below: "Žemiau",
        neutral: "Neutralu",
        bullish: "MACD virš signalo linijos",
        bearish: "MACD žemiau signalo linijos",
        analysis: "BENDRAS TECHNINIS SIGNALAS",
        strongBull: "Stipri kilimo tendencija",
        bull: "Kilimo tendencija",
        bear: "Kritimo tendencija",
        strongBear: "Stipri kritimo tendencija",
        recovery: "Atsigavimo impulsas",
        weakening: "Silpnėjantis kilimo impulsas",
        oversold: "RSI rodo perpardavimo sąlygas",
        overbought: "RSI rodo perpirkimo sąlygas",
        mixed: "Mišrūs rinkos signalai",
        alignment: "RODIKLIŲ SUDERINAMUMAS",
        trendStrength: "TENDENCIJOS STIPRUMAS",
        weak: "Silpna",
        moderate: "Vidutinė",
        strong: "Stipri",
        confirmations: "patvirtinimai",
        trendUnclear: "Tendencijos kryptis neaiški",
        emaSpread: "EMA 20–50 skirtumas",
        smaSlope: "SMA 200 pokytis per 20 dienų",
        whySignal: "KODĖL ŠIS SIGNALAS?",
        confirms: "Patvirtina kryptį",
        opposes: "Prieštarauja krypčiai",
        noOpposition: "Nėra aiškių prieštaraujančių rodiklių",
        noConfirmation: "Nėra patvirtinančių rodiklių",
        explainBear: "EMA struktūra, RSI ir MACD rodo rinkos silpnumą ir vyraujančią kritimo kryptį.",
        explainRecovery: "Teigiama MACD histograma rodo atsigaunantį trumpalaikį impulsą, tačiau dar nepatvirtina ilgalaikio tendencijos pasikeitimo.",
        explainBull: "EMA struktūra, RSI ir MACD daugiausia rodo kilimo kryptį.",
        explainWeakening: "Neigiama MACD histograma rodo silpnėjantį kilimo impulsą.",
        explainMixed: "Rodikliai nesutampa. Stabili rinkos kryptis dar nepatvirtinta.",
        biasBear: "Vyrauja kritimo kryptis",
        biasBull: "Vyrauja kilimo kryptis",
        biasMixed: "Kryptis dar neaiški",
        valuesTitle: "RODIKLIŲ VERTĖS",
        scoreNote: "Sąlygų, patvirtinančių kryptį, skaičius, o ne prognozės tikimybė.",
        note: "Pagrįsta istoriniais dienos duomenimis. Tendencijos stiprumas vertinamas pagal EMA skirtumą, SMA 200 nuolydį ir rodiklių suderinamumą. Tai nėra prekybos rekomendacija."
    },
  en: {
    title: 'TECHNICAL INDICATORS',
    subtitle: 'Calculated from daily historical prices',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Signal line',
    histogram: 'Histogram',
    loading: 'Loading indicators...',
    error: 'Unable to load indicators',
    above: 'Above',
    below: 'Below',
    neutral: 'Neutral',
    bullish: 'MACD above signal line',
    bearish: 'MACD below signal line',
    analysis: 'OVERALL TECHNICAL SIGNAL',
    strongBull: 'Strong upward trend',
    bull: 'Upward trend',
    bear: 'Downward trend',
    strongBear: 'Strong downward trend',
    recovery: 'Recovery momentum',
    weakening: 'Weakening upward momentum',
    oversold: 'RSI indicates oversold conditions',
    overbought: 'RSI indicates overbought conditions',
    mixed: 'Mixed market signals',
    alignment: 'INDICATOR ALIGNMENT',
    trendStrength: 'TREND STRENGTH',
    weak: 'Weak',
    moderate: 'Moderate',
    strong: 'Strong',
    confirmations: 'confirmations',
    trendUnclear: 'Trend direction is unclear',
    emaSpread: 'EMA 20–50 spread',
    smaSlope: 'SMA 200 change over 20 days',
    whySignal: 'WHY THIS SIGNAL?',
    confirms: 'Confirm the direction',
    opposes: 'Conflict with the direction',
    noOpposition: 'No clear opposing indicators',
    noConfirmation: 'No confirming indicators',
    explainBear: 'EMA structure, RSI and MACD indicate market weakness and a prevailing downward direction.',
    explainRecovery: 'The positive MACD histogram shows recovering short-term momentum, but does not yet confirm a long-term trend reversal.',
    explainBull: 'EMA structure, RSI and MACD mostly indicate an upward direction.',
    explainWeakening: 'The negative MACD histogram indicates weakening upward momentum.',
    explainMixed: 'The indicators disagree. A stable market direction has not yet been confirmed.',
    biasBear: 'Downward direction prevails',
    biasBull: 'Upward direction prevails',
    biasMixed: 'Direction is not yet clear',
    valuesTitle: 'INDICATOR VALUES',
        scoreNote: "Number of conditions supporting the direction, not the probability of a forecast.",
    note: 'Based on daily historical data. Trend strength is estimated using EMA spread, SMA 200 slope and indicator alignment. Not a trading recommendation.'
  },

  es: {
    title: 'INDICADORES TÉCNICOS',
    subtitle: 'Cálculo basado en precios diarios',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Línea de señal',
    histogram: 'Histograma',
    loading: 'Cargando indicadores...',
    error: 'No se pudieron cargar los indicadores',
    above: 'Por encima',
    below: 'Por debajo',
    neutral: 'Neutral',
    bullish: 'MACD sobre la señal',
    bearish: 'MACD bajo la señal',
    analysis: 'SEÑAL TÉCNICA GENERAL',
    strongBull: 'Fuerte tendencia alcista',
    bull: 'Tendencia alcista',
    bear: 'Tendencia bajista',
    strongBear: 'Fuerte tendencia bajista',
    recovery: 'Impulso de recuperación',
    weakening: 'Debilitamiento del impulso alcista',
    oversold: 'RSI indica sobreventa',
    overbought: 'RSI indica sobrecompra',
    mixed: 'Señales de mercado mixtas',
    alignment: 'COHERENCIA DE LOS INDICADORES',
    trendStrength: 'FUERZA DE LA TENDENCIA',
    weak: 'Débil',
    moderate: 'Moderada',
    strong: 'Fuerte',
    confirmations: 'confirmaciones',
    trendUnclear: 'La dirección de la tendencia no está clara',
    emaSpread: 'Separación EMA 20–50',
    smaSlope: 'Cambio de SMA 200 en 20 días',
    whySignal: '¿POR QUÉ ESTA SEÑAL?',
    confirms: 'Confirman la dirección',
    opposes: 'Contradicen la dirección',
    noOpposition: 'No hay contradicciones claras',
    noConfirmation: 'No hay indicadores confirmatorios',
    explainBear: 'La estructura EMA, RSI y MACD indica debilidad del mercado y predominio de la tendencia bajista.',
    explainRecovery: 'El histograma MACD positivo muestra una recuperación del impulso a corto plazo, pero todavía no confirma un cambio de tendencia a largo plazo.',
    explainBull: 'La estructura EMA, RSI y MACD indica principalmente una dirección alcista.',
    explainWeakening: 'El histograma MACD negativo indica un debilitamiento del impulso alcista.',
    explainMixed: 'Los indicadores muestran señales diferentes. Todavía no se confirma una dirección estable.',
    biasBear: 'Predomina la dirección bajista',
    biasBull: 'Predomina la dirección alcista',
    biasMixed: 'La dirección aún no está clara',
    valuesTitle: 'VALORES DE LOS INDICADORES',
        scoreNote: "Número de condiciones que respaldan la dirección, no la probabilidad de una previsión.",
    note: 'Basado en datos históricos diarios. La fuerza de la tendencia se estima mediante la separación EMA, la pendiente de SMA 200 y la coherencia de los indicadores. No es una recomendación de inversión.'
  },

  fr: {
    title: 'INDICATEURS TECHNIQUES',
    subtitle: 'Calcul basé sur les prix quotidiens',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Ligne de signal',
    histogram: 'Histogramme',
    loading: 'Chargement des indicateurs...',
    error: 'Impossible de charger les indicateurs',
    above: 'Au-dessus',
    below: 'En dessous',
    neutral: 'Neutre',
    bullish: 'MACD au-dessus du signal',
    bearish: 'MACD sous le signal',
    analysis: 'SIGNAL TECHNIQUE GLOBAL',
    strongBull: 'Forte tendance haussière',
    bull: 'Tendance haussière',
    bear: 'Tendance baissière',
    strongBear: 'Forte tendance baissière',
    recovery: 'Impulsion de reprise',
    weakening: 'Affaiblissement de la dynamique haussière',
    oversold: 'RSI indique une situation de survente',
    overbought: 'RSI indique une situation de surachat',
    mixed: 'Signaux de marché mixtes',
    alignment: 'COHÉRENCE DES INDICATEURS',
    trendStrength: 'FORCE DE LA TENDANCE',
    weak: 'Faible',
    moderate: 'Modérée',
    strong: 'Forte',
    confirmations: 'confirmations',
    trendUnclear: 'Direction de tendance incertaine',
    emaSpread: 'Écart entre EMA 20 et 50',
    smaSlope: 'Variation de SMA 200 sur 20 jours',
    whySignal: 'POURQUOI CE SIGNAL ?',
    confirms: 'Confirment la direction',
    opposes: 'Contredisent la direction',
    noOpposition: 'Aucune contradiction claire',
    noConfirmation: 'Aucun indicateur de confirmation',
    explainBear: 'La structure EMA, le RSI et le MACD indiquent une faiblesse du marché et une tendance baissière dominante.',
    explainRecovery: 'L’histogramme MACD positif montre une reprise du momentum à court terme, mais ne confirme pas encore un retournement de tendance à long terme.',
    explainBull: 'La structure EMA, le RSI et le MACD indiquent principalement une direction haussière.',
    explainWeakening: 'L’histogramme MACD négatif indique un affaiblissement du momentum haussier.',
    explainMixed: 'Les indicateurs sont contradictoires. Aucune direction stable n’est encore confirmée.',
    biasBear: 'La tendance baissière domine',
    biasBull: 'La tendance haussière domine',
    biasMixed: 'La direction reste incertaine',
    valuesTitle: 'VALEURS DES INDICATEURS',
        scoreNote: "Nombre de conditions confirmant la direction, et non probabilité d’une prévision.",
    note: 'Basé sur les données historiques quotidiennes. La force de la tendance est estimée à partir de l’écart EMA, de la pente SMA 200 et de la cohérence des indicateurs. Pas un conseil financier.'
  },

  pt: {
    title: 'INDICADORES TÉCNICOS',
    subtitle: 'Cálculo baseado em preços diários',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Linha de sinal',
    histogram: 'Histograma',
    loading: 'A carregar indicadores...',
    error: 'Não foi possível carregar os indicadores',
    above: 'Acima',
    below: 'Abaixo',
    neutral: 'Neutro',
    bullish: 'MACD acima da linha de sinal',
    bearish: 'MACD abaixo da linha de sinal',
    analysis: 'SINAL TÉCNICO GERAL',
    strongBull: 'Tendência forte de alta',
    bull: 'Tendência de alta',
    bear: 'Tendência de baixa',
    strongBear: 'Tendência forte de baixa',
    recovery: 'Impulso de recuperação',
    weakening: 'Enfraquecimento do impulso de alta',
    oversold: 'RSI indica sobrevenda',
    overbought: 'RSI indica sobrecompra',
    mixed: 'Sinais de mercado mistos',
    alignment: 'CONCORDÂNCIA DOS INDICADORES',
    trendStrength: 'FORÇA DA TENDÊNCIA',
    weak: 'Fraca',
    moderate: 'Moderada',
    strong: 'Forte',
    confirmations: 'confirmações',
    trendUnclear: 'Direção da tendência indefinida',
    emaSpread: 'Distância entre EMA 20 e 50',
    smaSlope: 'Variação da SMA 200 em 20 dias',
    whySignal: 'POR QUE ESTE SINAL?',
    confirms: 'Confirmam a direção',
    opposes: 'Contradizem a direção',
    noOpposition: 'Sem contradições claras',
    noConfirmation: 'Sem indicadores de confirmação',
    explainBear: 'A estrutura EMA, RSI e MACD indica fraqueza do mercado e predominância da direção de baixa.',
    explainRecovery: 'O histograma MACD positivo mostra recuperação do impulso de curto prazo, mas ainda não confirma uma reversão da tendência de longo prazo.',
    explainBull: 'A estrutura EMA, RSI e MACD indica principalmente uma direção de alta.',
    explainWeakening: 'O histograma MACD negativo indica enfraquecimento do impulso de alta.',
    explainMixed: 'Os indicadores apresentam sinais divergentes. Uma direção estável ainda não foi confirmada.',
    biasBear: 'Predomina a direção de baixa',
    biasBull: 'Predomina a direção de alta',
    biasMixed: 'A direção ainda não está clara',
    valuesTitle: 'VALORES DOS INDICADORES',
        scoreNote: "Número de condições que confirmam a direção, não a probabilidade de uma previsão.",
    note: 'Baseado em dados históricos diários. A força da tendência é estimada pela distância EMA, inclinação da SMA 200 e concordância dos indicadores. Não é uma recomendação de negociação.'
  },

  tr: {
    title: 'TEKNİK GÖSTERGELER',
    subtitle: 'Günlük geçmiş fiyatlarla hesaplanır',
    ema20: 'EMA 20',
    ema50: 'EMA 50',
    sma200: 'SMA 200',
    rsi: 'RSI 14',
    macd: 'MACD',
    signal: 'Sinyal çizgisi',
    histogram: 'Histogram',
    loading: 'Göstergeler yükleniyor...',
    error: 'Göstergeler yüklenemedi',
    above: 'Üstünde',
    below: 'Altında',
    neutral: 'Nötr',
    bullish: 'MACD sinyal çizgisinin üzerinde',
    bearish: 'MACD sinyal çizgisinin altında',
    analysis: 'GENEL TEKNİK SİNYAL',
    strongBull: 'Güçlü yükseliş trendi',
    bull: 'Yükseliş trendi',
    bear: 'Düşüş trendi',
    strongBear: 'Güçlü düşüş trendi',
    recovery: 'Toparlanma momentumu',
    weakening: 'Yükseliş momentumunda zayıflama',
    oversold: 'RSI aşırı satımı gösteriyor',
    overbought: 'RSI aşırı alımı gösteriyor',
    mixed: 'Karışık piyasa sinyalleri',
    alignment: 'GÖSTERGE UYUMU',
    trendStrength: 'TREND GÜCÜ',
    weak: 'Zayıf',
    moderate: 'Orta',
    strong: 'Güçlü',
    confirmations: 'doğrulama',
    trendUnclear: 'Trend yönü net değil',
    emaSpread: 'EMA 20–50 farkı',
    smaSlope: 'SMA 200 değerinin 20 günlük değişimi',
    whySignal: 'BU SİNYAL NEDEN VERİLDİ?',
    confirms: 'Yönü doğrulayan göstergeler',
    opposes: 'Yönle çelişen göstergeler',
    noOpposition: 'Belirgin bir çelişki yok',
    noConfirmation: 'Doğrulayıcı gösterge yok',
    explainBear: 'EMA yapısı, RSI ve MACD piyasa zayıflığına ve düşüş yönünün baskın olduğuna işaret ediyor.',
    explainRecovery: 'Pozitif MACD histogramı kısa vadeli momentumun toparlandığını gösteriyor, ancak uzun vadeli trend dönüşünü henüz doğrulamıyor.',
    explainBull: 'EMA yapısı, RSI ve MACD ağırlıklı olarak yükseliş yönüne işaret ediyor.',
    explainWeakening: 'Negatif MACD histogramı yükseliş momentumunun zayıfladığını gösteriyor.',
    explainMixed: 'Göstergeler birbiriyle çelişiyor. İstikrarlı bir piyasa yönü henüz doğrulanmadı.',
    biasBear: 'Düşüş yönü baskın',
    biasBull: 'Yükseliş yönü baskın',
    biasMixed: 'Yön henüz net değil',
    valuesTitle: 'GÖSTERGE DEĞERLERİ',
        scoreNote: "Yönü destekleyen koşulların sayısıdır; tahmin olasılığı değildir.",
    note: 'Günlük geçmiş verilere dayanır. Trend gücü EMA farkı, SMA 200 eğimi ve gösterge uyumuyla tahmin edilir. Yatırım tavsiyesi değildir.'
  }
}

// Перевод числового показателя в баллы от 0 до 100.
function normalizeSpread(value) {
  if (value >= 8) return 100
  if (value >= 5) return 85
  if (value >= 3) return 70
  if (value >= 1.5) return 50
  if (value >= 0.75) return 30
  return 10
}

function normalizeSlope(value) {
  if (value >= 5) return 100
  if (value >= 3) return 85
  if (value >= 1.5) return 70
  if (value >= 0.75) return 50
  if (value >= 0.25) return 30
  return 10
}

function getMarketSignal(data, text) {
  const bearish = data.ema20 < data.ema50 && data.ema50 < data.sma200
  const bullish = data.ema20 > data.ema50 && data.ema50 > data.sma200

  const macdImproving = data.histogram > 0
  const macdWeakening = data.histogram < 0

  const bearishChecks = [
    { name: text.ema20, passed: data.ema20 < data.ema50 },
    { name: text.ema50, passed: data.ema50 < data.sma200 },
    { name: text.rsi, passed: data.rsi < 45 },
    { name: text.macd, passed: data.macd < 0 },
    { name: text.histogram, passed: data.histogram < 0 }
  ]

  const bullishChecks = [
    { name: text.ema20, passed: data.ema20 > data.ema50 },
    { name: text.ema50, passed: data.ema50 > data.sma200 },
    { name: text.rsi, passed: data.rsi > 55 },
    { name: text.macd, passed: data.macd > 0 },
    { name: text.histogram, passed: data.histogram > 0 }
  ]

  const bearishScore = bearishChecks.filter(item => item.passed).length
  const bullishScore = bullishChecks.filter(item => item.passed).length

  const direction = bearish
    ? 'bearish'
    : bullish
      ? 'bullish'
      : bearishScore > bullishScore
        ? 'bearish'
        : bullishScore > bearishScore
          ? 'bullish'
          : 'mixed'

  const activeChecks = direction === 'bearish'
    ? bearishChecks
    : direction === 'bullish'
      ? bullishChecks
      : []

  const score = direction === 'bearish'
    ? bearishScore
    : direction === 'bullish'
      ? bullishScore
      : 0

  const strength = score >= 5
    ? 'strong'
    : score >= 3
      ? 'moderate'
      : 'weak'

  const strengthColor = strength === 'strong'
    ? '#00f58a'
    : strength === 'moderate'
      ? '#f5c451'
      : '#89978e'

  const confirmed = activeChecks
    .filter(item => item.passed)
    .map(item => item.name)

  const opposed = activeChecks
    .filter(item => !item.passed)
    .map(item => item.name)

  // 1. Расхождение EMA: насколько выражено движение.
  const spread = Math.abs(data.trendSpreadPct || 0)
  const spreadScore = normalizeSpread(spread)

  // 2. Наклон SMA 200: учитываем не только величину,
  // но и совпадение направления с общим сигналом.
  const slope = Math.abs(data.sma200SlopePct || 0)

  const slopeAligned = direction === 'bearish'
    ? data.sma200SlopePct < 0
    : direction === 'bullish'
      ? data.sma200SlopePct > 0
      : false

  const slopeOpposed = direction === 'bearish'
    ? data.sma200SlopePct > 0
    : direction === 'bullish'
      ? data.sma200SlopePct < 0
      : false

  let slopeScore = normalizeSlope(slope)

  if (slopeOpposed) {
    slopeScore *= 0.2
  } else if (!slopeAligned) {
    slopeScore *= 0.35
  }

  // 3. Согласованность пяти условий.
  const alignmentScore = score / 5 * 100

  // Итоговая оценка: EMA 40%, SMA 30%, согласованность 30%.
  const trendStrengthScore = Math.round(
    spreadScore * 0.4 +
    slopeScore * 0.3 +
    alignmentScore * 0.3
  )

  // Без определённого направления сильный тренд не назначаем.
  const trendStrength = direction === 'mixed'
    ? 'weak'
    : trendStrengthScore >= 75 && score >= 4 && slopeAligned && spread >= 3
      ? 'strong'
      : trendStrengthScore >= 48 && score >= 3
        ? 'moderate'
        : 'weak'

  const trendStrengthColor = direction === 'bearish'
    ? '#ff5268'
    : direction === 'bullish'
      ? '#00f58a'
      : '#f5c451'

  let result

  if (bearish && macdImproving) {
    result = {
      title: text.bear,
      detail: text.recovery,
      color: '#f5c451'
    }
  } else if (bullish && macdWeakening) {
    result = {
      title: text.bull,
      detail: text.weakening,
      color: '#f5c451'
    }
  } else if (bullish) {
    result = {
      title: text.bull,
      detail: data.rsi >= 70 ? text.overbought : text.bullish,
      color: '#00f58a'
    }
  } else if (bearish) {
    result = {
      title: text.bear,
      detail: data.rsi <= 30 ? text.oversold : text.bearish,
      color: '#ff5268'
    }
  } else if (data.rsi <= 30) {
    result = {
      title: text.mixed,
      detail: text.oversold,
      color: '#f5c451'
    }
  } else if (data.rsi >= 70) {
    result = {
      title: text.mixed,
      detail: text.overbought,
      color: '#f5c451'
    }
  } else {
    result = {
      title: text.mixed,
      detail: macdImproving ? text.recovery : text.neutral,
      color: '#f5c451'
    }
  }

  let explanation

  if (direction === 'bearish') {
    explanation = bearish && macdImproving
      ? `${text.explainBear} ${text.explainRecovery}`
      : text.explainBear
  } else if (direction === 'bullish') {
    explanation = bullish && macdWeakening
      ? `${text.explainBull} ${text.explainWeakening}`
      : text.explainBull
  } else {
    explanation = text.explainMixed
  }

  const biasLabel = direction === 'bearish'
    ? text.biasBear
    : direction === 'bullish'
      ? text.biasBull
      : text.biasMixed

  return {
    ...result,
    direction,
    biasLabel,
    explanation,
    confirmed,
    opposed,
    strength,
    strengthColor,
    score,
    trendStrength,
    trendStrengthColor,
    trendStrengthScore,
    trendSpreadPct: data.trendSpreadPct,
    sma200SlopePct: data.sma200SlopePct
  }
}

export default function MarketIndicators({
  coin,
  currency = 'usd',
  language = 'en'
}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const localeMap = {
  en: 'en-US',
  de: 'de-DE',
  ru: 'ru-RU',
  uk: 'uk-UA',
  es: 'es-ES',
  fr: 'fr-FR',
  pt: 'pt-PT',
  tr: 'tr-TR',
  pl: 'pl-PL',
  cs: 'cs-CZ',
  ro: 'ro-RO',
  it: 'it-IT',
  nl: 'nl-NL',
  el: 'el-GR',
  sk: 'sk-SK',
  hu: 'hu-HU',
  hr: 'hr-HR',
  sl: 'sl-SI',
  bg: 'bg-BG',
  sv: 'sv-SE',
  da: 'da-DK',
  no: 'nb-NO',
  fi: 'fi-FI',
  et: 'et-EE',
  lv: 'lv-LV',
  lt: 'lt-LT'
}
  const locale = localeMap[language] || 'en-US'

  const text = translations[language] || translations.en

  useEffect(() => {
    if (!coin?.id) return

    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError('')
      setData(null)

      try {
        const params = new URLSearchParams({
          resource: 'market_chart',
          coin_id: coin.id,
          vs_currency: currency.toLowerCase(),
          days: '365'
        })

        const response = await fetch(
          `/.netlify/functions/coingecko?${params}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const result = await response.json()

        if (!Array.isArray(result.prices) || result.prices.length < 220) {
          throw new Error('Insufficient historical data')
        }

        setData(calculateIndicators(result.prices))
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => controller.abort()
  }, [coin?.id, currency])

  const number = (value, digits = 2) => Number(value).toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  })

  const percent = (value, digits = 2) => new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay: 'exceptZero'
  }).format(Number(value) / 100)

  const money = value => {
    if (value == null || !Number.isFinite(value)) return '—'

    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
        maximumSignificantDigits: 7
      }).format(value)
    } catch {
      return value.toLocaleString(locale)
    }
  }

  const cards = data ? [
    {
      name: text.ema20,
      value: money(data.ema20),
      color: '#00f58a',
      status: data.currentPrice >= data.ema20 ? text.above : text.below
    },
    {
      name: text.ema50,
      value: money(data.ema50),
      color: '#42a5f5',
      status: data.currentPrice >= data.ema50 ? text.above : text.below
    },
    {
      name: text.sma200,
      value: money(data.sma200),
      color: '#c084fc',
      status: data.currentPrice >= data.sma200 ? text.above : text.below
    },
    {
      name: text.rsi,
      value: number(data.rsi, 2),
      color: data.rsi >= 70
        ? '#ff5268'
        : data.rsi <= 30
          ? '#00f58a'
          : '#f5c451',
      status: data.rsi >= 70
        ? text.overbought
        : data.rsi <= 30
          ? text.oversold
          : text.neutral
    },
    {
      name: text.macd,
      value: number(data.macd, 6),
      color: data.macd >= 0 ? '#00f58a' : '#ff5268',
      status: data.histogram >= 0 ? text.bullish : text.bearish
    },
    {
      name: text.signal,
      value: number(data.signal, 6),
      color: '#42a5f5',
      status: `${text.histogram}: ${number(data.histogram, 6)}`
    }
  ] : []

  const marketSignal = data ? getMarketSignal(data, text) : null

  return (
    <section style={{
      margin: '22px 0',
      padding: 20,
      background: 'linear-gradient(145deg, #101913, #090e0b)',
      border: '1px solid #263a2e',
      borderRadius: 16,
      color: '#e8f3ec'
    }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{
          color: '#00f58a',
          fontSize: 11,
          letterSpacing: 2,
          fontWeight: 700
        }}>
          {text.title}
        </div>

        <div style={{
          color: '#89978e',
          fontSize: 12,
          marginTop: 5
        }}>
          {text.subtitle} · {coin?.symbol?.toUpperCase()}
        </div>
      </div>

      {loading && (
        <p style={{ color: '#aab8ae' }}>{text.loading}</p>
      )}

      {error && (
        <p style={{ color: '#ff7183' }}>
          {text.error}: {error}
        </p>
      )}

      {!loading && !error && data && (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            alignItems: 'stretch',
            gap: 14,
            marginBottom: 14
          }}>
          <div style={{
            minWidth: 0,
            height: '100%',
            padding: 16,
            background: 'rgba(255,255,255,0.035)',
            border: `1px solid ${marketSignal.color}55`,
            borderLeft: `3px solid ${marketSignal.color}`,
            borderRadius: 11
          }}>
            <div style={{
              color: '#89978e',
              fontSize: 11,
              letterSpacing: 1.5,
              fontWeight: 700
            }}>
              {text.analysis}
            </div>

            <div style={{
              color: marketSignal.color,
              fontSize: 20,
              fontWeight: 800,
              marginTop: 9
            }}>
              {marketSignal.title}
            </div>

            <div style={{
              color: '#c0ccc4',
              fontSize: 13,
              marginTop: 6
            }}>
              {marketSignal.detail}
            </div>

            <div style={{
              marginTop: 16,
              paddingTop: 13,
              borderTop: '1px solid #263a2e'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 8
              }}>
                <span style={{
                  color: '#89978e',
                  fontSize: 11,
                  letterSpacing: 1,
                  fontWeight: 700
                }}>
                  {text.alignment}
                </span>

                <span style={{
                  color: marketSignal.strengthColor,
                  fontSize: 13,
                  fontWeight: 800
                }}>
                  {marketSignal.score}/5 {text.confirmations}
                </span>
              </div>

              <div style={{
                display: 'flex',
                gap: 5,
                marginTop: 10
              }}>
                {[1, 2, 3, 4, 5].map(point => (
                  <div
                    key={point}
                    style={{
                      height: 5,
                      flex: 1,
                      borderRadius: 5,
                      background: point <= marketSignal.score
                        ? marketSignal.strengthColor
                        : '#263a2e'
                    }}
                  />
                ))}
              </div>

              <div style={{
                color: '#89978e',
                fontSize: 10,
                marginTop: 7
              }}>
                {marketSignal.score}/5 — {text.scoreNote}
              </div>
            </div>

            <div style={{
              marginTop: 15,
              paddingTop: 13,
              borderTop: '1px solid #263a2e'
            }}>
              <div style={{
                color: '#89978e',
                fontSize: 11,
                letterSpacing: 1,
                fontWeight: 700
              }}>
                {text.trendStrength}
              </div>

              <div style={{
                color: marketSignal.trendStrengthColor,
                fontSize: 17,
                fontWeight: 800,
                marginTop: 8
              }}>
                {text[marketSignal.trendStrength]}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: 10,
                marginTop: 12
              }}>
                <div style={{
                  padding: 10,
                  background: 'rgba(255,255,255,0.025)',
                  borderRadius: 8
                }}>
                  <div style={{
                    color: '#89978e',
                    fontSize: 10
                  }}>
                    {text.emaSpread}
                  </div>

                  <div style={{
                    color: '#e8f3ec',
                    fontSize: 14,
                    fontWeight: 700,
                    marginTop: 5
                  }}>
                    {percent(marketSignal.trendSpreadPct)}
                  </div>
                </div>

                <div style={{
                  padding: 10,
                  background: 'rgba(255,255,255,0.025)',
                  borderRadius: 8
                }}>
                  <div style={{
                    color: '#89978e',
                    fontSize: 10
                  }}>
                    {text.smaSlope}
                  </div>

                  <div style={{
                    color: marketSignal.sma200SlopePct >= 0
                      ? '#00f58a'
                      : '#ff5268',
                    fontSize: 14,
                    fontWeight: 700,
                    marginTop: 5
                  }}>
                    {percent(marketSignal.sma200SlopePct)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            minWidth: 0,
            height: '100%',
            padding: 16,
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid #263a2e',
            borderRadius: 11
          }}>
            <div style={{
              color: '#00f58a',
              fontSize: 11,
              letterSpacing: 1.5,
              fontWeight: 700,
              marginBottom: 10
            }}>
              {text.whySignal}
            </div>

            <div style={{
              color: '#e8f3ec',
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 7
            }}>
              {marketSignal.biasLabel}
            </div>

            <p style={{
              color: '#aab8ae',
              fontSize: 12,
              lineHeight: 1.65,
              margin: '0 0 14px'
            }}>
              {marketSignal.explanation}
            </p>

            <div style={{
              color: '#00f58a',
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 7
            }}>
              {text.confirms}
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7,
              marginBottom: 13
            }}>
              {marketSignal.confirmed.length > 0
                ? marketSignal.confirmed.map(name => (
                  <span key={name} style={{
                    padding: '5px 9px',
                    borderRadius: 6,
                    background: 'rgba(0,245,138,0.08)',
                    border: '1px solid rgba(0,245,138,0.2)',
                    color: '#00f58a',
                    fontSize: 11
                  }}>
                    {name}
                  </span>
                ))
                : (
                  <span style={{ color: '#89978e', fontSize: 11 }}>
                    {text.noConfirmation}
                  </span>
                )}
            </div>

            <div style={{
              color: '#f5c451',
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 7
            }}>
              {text.opposes}
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7
            }}>
              {marketSignal.opposed.length > 0
                ? marketSignal.opposed.map(name => (
                  <span key={name} style={{
                    padding: '5px 9px',
                    borderRadius: 6,
                    background: 'rgba(245,196,81,0.08)',
                    border: '1px solid rgba(245,196,81,0.2)',
                    color: '#f5c451',
                    fontSize: 11
                  }}>
                    {name}
                  </span>
                ))
                : (
                  <span style={{ color: '#89978e', fontSize: 11 }}>
                    {text.noOpposition}
                  </span>
                )}
            </div>
          </div>
          </div>

          <div style={{
            color: '#00f58a',
            fontSize: 11,
            letterSpacing: 1.5,
            fontWeight: 700,
            marginBottom: 10
          }}>
            {text.valuesTitle}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 185px), 1fr))',
            gap: 12
          }}>
            {cards.map(card => (
              <div key={card.name} style={{
                minWidth: 0,
                minHeight: 128,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 15,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid #263a2e',
                borderRadius: 11
              }}>
                <div style={{
                  color: '#9aa99f',
                  fontSize: 12
                }}>
                  {card.name}
                </div>

                <div style={{
                  color: card.color,
                  fontSize: 19,
                  fontWeight: 700,
                  marginTop: 9,
                  overflowWrap: 'anywhere'
                }}>
                  {card.value}
                </div>

                <div style={{
                  color: '#87958b',
                  fontSize: 11,
                  marginTop: 7
                }}>
                  {card.status}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <p style={{
        color: '#77877c',
        fontSize: 11,
        lineHeight: 1.5,
        margin: '16px 0 0'
      }}>
        {text.note}
      </p>
    </section>
  )
}
