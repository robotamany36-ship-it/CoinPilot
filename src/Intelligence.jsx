
import './Intelligence.css'

const translations = {
  pl: {
    eyebrow: "COINPILOT • ANALIZA RYNKU",
    title: "Analiza rynku",
    description: "Analiza rynku kryptowalut na podstawie aktualnych danych rynkowych.",
    live: "Dane rynkowe",
    loading: "Dane rynkowe są ładowane. Analiza pojawi się automatycznie.",
    coinsAnalyzed: "Monety w analizie",
    loadedAssets: "Załadowane aktywa",
    rising: "Wzrost w ciągu 24 godzin",
    risingSub: "Dodatnia zmiana",
    falling: "Spadek w ciągu 24 godzin",
    fallingSub: "Ujemna zmiana",
    average: "Średnia zmiana",
    averageSub: "Średnia dla monet z dostępnymi danymi",
    breadth: "Szerokość rynku",
    breadthDescription: "Rozkład monet według zmiany ceny w ciągu ostatnich 24 godzin.",
    growth: "Wzrost",
    unchanged: "Bez zmian",
    decline: "Spadek",
    gainers: "Największe wzrosty · 24 h",
    losers: "Największe spadki · 24 h",
    volumeLeaders: "Największy wolumen obrotu",
    noData: "Dane są obecnie niedostępne",
    marketCondition: "Stan rynku",
    bullish: "Przewaga wzrostów",
    bearish: "Przewaga spadków",
    neutral: "Rynek neutralny",
    mixed: "Rynek mieszany",
    conditionText: "Ocena opiera się na zmianach cen załadowanych monet w ciągu 24 godzin.",
    insight: "ANALIZA RYNKU",
    insightTitle: "Co dzieje się na rynku",
    positiveInsight: "Większość aktywów z dostępnymi danymi odnotowała wzrost przekraczający 0,1% w ciągu ostatnich 24 godzin.",
    negativeInsight: "Większość aktywów z dostępnymi danymi odnotowała spadek przekraczający 0,1% w ciągu ostatnich 24 godzin.",
    neutralInsight: "Rynek nie wykazuje wyraźnego kierunku. Zmiany cen są rozłożone stosunkowo równomiernie.",
    mixedInsight: "Średnia zmiana i udział aktywów rosnących oraz spadających wskazują na różne kierunki.",
    strongMove: "Średnia zmiana rynku jest wyraźnie dodatnia.",
    weakMove: "Średnia zmiana rynku jest wyraźnie ujemna.",
    mixedMove: "Średnia zmiana rynku jest bliska zeru.",
    signals: "Sygnały rynkowe",
    signalGrowth: "Szeroki wzrost",
    signalGrowthText: "Dodatnia dynamika występuje w przypadku większości monet.",
    signalDecline: "Szeroki spadek",
    signalDeclineText: "Ujemna dynamika występuje w przypadku większości monet.",
    signalVolume: "Wysoka aktywność handlowa",
    signalVolumeText: "Niektóre aktywa wykazują szczególnie wysoki wolumen obrotu.",
    signalNone: "Brak wyraźnych sygnałów rynkowych.",
    bitcoin: "Bitcoin",
    btcPrice: "Cena BTC",
    btcChange: "Zmiana BTC",
    btcVolume: "Wolumen BTC",
    btcUnavailable: "Dane Bitcoin są obecnie niedostępne.",
    disclaimer: "Analiza ma charakter wyłącznie informacyjny i nie stanowi porady inwestycyjnej."
  },
  cs: {
    eyebrow: "COINPILOT • ANALÝZA TRHU",
    title: "Analýza trhu",
    description: "Analýza trhu kryptoměn na základě aktuálních tržních dat.",
    live: "Tržní data",
    loading: "Načítání tržních dat. Analýza se zobrazí automaticky.",
    coinsAnalyzed: "Analyzované mince",
    loadedAssets: "Načtená aktiva",
    rising: "Růst za 24 hodin",
    risingSub: "Kladná změna",
    falling: "Pokles za 24 hodin",
    fallingSub: "Záporná změna",
    average: "Průměrná změna",
    averageSub: "Průměr u mincí s dostupnými daty",
    breadth: "Šíře trhu",
    breadthDescription: "Rozložení mincí podle změny ceny za posledních 24 hodin.",
    growth: "Růst",
    unchanged: "Beze změny",
    decline: "Pokles",
    gainers: "Největší růsty · 24 h",
    losers: "Největší poklesy · 24 h",
    volumeLeaders: "Nejvyšší objem obchodování",
    noData: "Data zatím nejsou k dispozici",
    marketCondition: "Stav trhu",
    bullish: "Převažuje růst",
    bearish: "Převažuje pokles",
    neutral: "Neutrální trh",
    mixed: "Smíšený trh",
    conditionText: "Hodnocení vychází ze změn cen načtených mincí za posledních 24 hodin.",
    insight: "ANALÝZA TRHU",
    insightTitle: "Co se děje na trhu",
    positiveInsight: "Většina aktiv s dostupnými daty za posledních 24 hodin vzrostla o více než 0,1 %.",
    negativeInsight: "Většina aktiv s dostupnými daty za posledních 24 hodin klesla o více než 0,1 %.",
    neutralInsight: "Trh nevykazuje jasný směr. Pohyby cen jsou rozloženy poměrně rovnoměrně.",
    mixedInsight: "Průměrná změna a rozložení rostoucích a klesajících aktiv ukazují různé směry.",
    strongMove: "Průměrná změna trhu je výrazně kladná.",
    weakMove: "Průměrná změna trhu je výrazně záporná.",
    mixedMove: "Průměrná změna trhu se blíží nule.",
    signals: "Tržní signály",
    signalGrowth: "Široký růst",
    signalGrowthText: "Pozitivní vývoj vykazuje většina mincí.",
    signalDecline: "Široký pokles",
    signalDeclineText: "Negativní vývoj vykazuje většina mincí.",
    signalVolume: "Vysoká obchodní aktivita",
    signalVolumeText: "U některých aktiv je patrný mimořádně vysoký objem obchodů.",
    signalNone: "Žádné výrazné tržní signály.",
    bitcoin: "Bitcoin",
    btcPrice: "Cena BTC",
    btcChange: "Změna BTC",
    btcVolume: "Objem BTC",
    btcUnavailable: "Data o Bitcoinu nejsou momentálně dostupná.",
    disclaimer: "Analýza slouží pouze k informačním účelům a nepředstavuje investiční doporučení."
  },
  ro: {
    eyebrow: "COINPILOT • ANALIZA PIEȚEI",
    title: "Analiza pieței",
    description: "Analiza pieței criptomonedelor pe baza datelor actuale ale pieței.",
    live: "Date de piață",
    loading: "Datele pieței se încarcă. Analiza va apărea automat.",
    coinsAnalyzed: "Monede analizate",
    loadedAssets: "Active încărcate",
    rising: "În creștere în 24 de ore",
    risingSub: "Modificare pozitivă",
    falling: "În scădere în 24 de ore",
    fallingSub: "Modificare negativă",
    average: "Modificare medie",
    averageSub: "Media monedelor cu date disponibile",
    breadth: "Amplitudinea pieței",
    breadthDescription: "Distribuția monedelor în funcție de modificarea prețului în ultimele 24 de ore.",
    growth: "Creștere",
    unchanged: "Neschimbat",
    decline: "Scădere",
    gainers: "Cele mai mari creșteri · 24 h",
    losers: "Cele mai mari scăderi · 24 h",
    volumeLeaders: "Cel mai mare volum de tranzacționare",
    noData: "Datele nu sunt disponibile momentan",
    marketCondition: "Starea pieței",
    bullish: "Predomină creșterea",
    bearish: "Predomină scăderea",
    neutral: "Piață neutră",
    mixed: "Piață mixtă",
    conditionText: "Evaluarea se bazează pe modificarea prețurilor monedelor încărcate în ultimele 24 de ore.",
    insight: "ANALIZA PIEȚEI",
    insightTitle: "Ce se întâmplă pe piață",
    positiveInsight: "Majoritatea activelor cu date disponibile au înregistrat o creștere de peste 0,1% în ultimele 24 de ore.",
    negativeInsight: "Majoritatea activelor cu date disponibile au înregistrat o scădere de peste 0,1% în ultimele 24 de ore.",
    neutralInsight: "Piața nu indică o direcție clară. Mișcările monedelor sunt distribuite relativ uniform.",
    mixedInsight: "Modificarea medie și distribuția activelor în creștere și în scădere indică direcții diferite.",
    strongMove: "Modificarea medie a pieței este semnificativ pozitivă.",
    weakMove: "Modificarea medie a pieței este semnificativ negativă.",
    mixedMove: "Modificarea medie a pieței este aproape de zero.",
    signals: "Semnale de piață",
    signalGrowth: "Creștere generalizată",
    signalGrowthText: "Majoritatea monedelor înregistrează o evoluție pozitivă.",
    signalDecline: "Scădere generalizată",
    signalDeclineText: "Majoritatea monedelor înregistrează o evoluție negativă.",
    signalVolume: "Activitate ridicată de tranzacționare",
    signalVolumeText: "Unele active înregistrează volume de tranzacționare deosebit de mari.",
    signalNone: "Nu există semnale clare ale pieței.",
    bitcoin: "Bitcoin",
    btcPrice: "Preț BTC",
    btcChange: "Modificare BTC",
    btcVolume: "Volum BTC",
    btcUnavailable: "Datele despre Bitcoin nu sunt disponibile momentan.",
    disclaimer: "Analiza are doar scop informativ și nu reprezintă o recomandare de investiții."
  },

  sv: {
      "eyebrow": "COINPILOT • MARKNADSANALYS",
      "title": "Marknadsanalys",
      "description": "Analys av kryptomarknaden baserad på aktuella marknadsdata.",
      "live": "Marknadsdata",
      "loading": "Marknadsdata laddas. Analysen visas automatiskt.",
      "coinsAnalyzed": "Analyserade kryptovalutor",
      "loadedAssets": "Inlästa tillgångar",
      "rising": "Stiger under 24 timmar",
      "risingSub": "Positiv förändring",
      "falling": "Sjunker under 24 timmar",
      "fallingSub": "Negativ förändring",
      "average": "Genomsnittlig förändring",
      "averageSub": "Genomsnitt för tillgångar med tillgängliga data",
      "breadth": "Marknadsbredd",
      "breadthDescription": "Fördelning av kryptovalutor efter prisförändring under de senaste 24 timmarna.",
      "growth": "Uppgång",
      "unchanged": "Oförändrat",
      "decline": "Nedgång",
      "gainers": "Största uppgångar · 24 h",
      "losers": "Största nedgångar · 24 h",
      "volumeLeaders": "Högst handelsvolym",
      "noData": "Data är inte tillgängliga just nu",
      "marketCondition": "Marknadsläge",
      "bullish": "Övervägande uppgång",
      "bearish": "Övervägande nedgång",
      "neutral": "Neutral marknad",
      "mixed": "Blandad marknad",
      "conditionText": "Bedömningen baseras på prisförändringen för inlästa tillgångar under 24 timmar.",
      "insight": "MARKNADSANALYS",
      "insightTitle": "Vad händer på marknaden?",
      "positiveInsight": "De flesta tillgångar med tillgängliga data har stigit med mer än 0,1 % under de senaste 24 timmarna.",
      "negativeInsight": "De flesta tillgångar med tillgängliga data har fallit med mer än 0,1 % under de senaste 24 timmarna.",
      "neutralInsight": "Marknaden visar ingen tydlig riktning. Prisrörelserna är relativt jämnt fördelade.",
      "mixedInsight": "Genomsnittlig förändring och fördelningen mellan stigande och fallande tillgångar pekar åt olika håll.",
      "strongMove": "Marknadens genomsnittliga förändring är tydligt positiv.",
      "weakMove": "Marknadens genomsnittliga förändring är tydligt negativ.",
      "mixedMove": "Marknadens genomsnittliga förändring ligger nära noll.",
      "signals": "Marknadssignaler",
      "signalGrowth": "Bred uppgång",
      "signalGrowthText": "De flesta kryptovalutor visar positiv utveckling.",
      "signalDecline": "Bred nedgång",
      "signalDeclineText": "De flesta kryptovalutor visar negativ utveckling.",
      "signalVolume": "Hög handelsaktivitet",
      "signalVolumeText": "Vissa tillgångar har särskilt hög handelsvolym.",
      "signalNone": "Inga tydliga marknadssignaler.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC-pris",
      "btcChange": "BTC-förändring",
      "btcVolume": "BTC-volym",
      "btcUnavailable": "Bitcoin-data är inte tillgängliga just nu.",
      "disclaimer": "Analysen är endast avsedd för informationsändamål och utgör inte investeringsrådgivning."
    },
  da: {
      "eyebrow": "COINPILOT • MARKEDSANALYSE",
      "title": "Markedsanalyse",
      "description": "Analyse af kryptomarkedet baseret på aktuelle markedsdata.",
      "live": "Markedsdata",
      "loading": "Markedsdata indlæses. Analysen vises automatisk.",
      "coinsAnalyzed": "Analyserede kryptovalutaer",
      "loadedAssets": "Indlæste aktiver",
      "rising": "Stiger over 24 timer",
      "risingSub": "Positiv ændring",
      "falling": "Falder over 24 timer",
      "fallingSub": "Negativ ændring",
      "average": "Gennemsnitlig ændring",
      "averageSub": "Gennemsnit for aktiver med tilgængelige data",
      "breadth": "Markedsbredde",
      "breadthDescription": "Fordeling af kryptovalutaer efter prisændring i de seneste 24 timer.",
      "growth": "Stigning",
      "unchanged": "Uændret",
      "decline": "Fald",
      "gainers": "Største stigninger · 24 t",
      "losers": "Største fald · 24 t",
      "volumeLeaders": "Højeste handelsvolumen",
      "noData": "Data er ikke tilgængelige lige nu",
      "marketCondition": "Markedstilstand",
      "bullish": "Overvejende stigning",
      "bearish": "Overvejende fald",
      "neutral": "Neutralt marked",
      "mixed": "Blandet marked",
      "conditionText": "Vurderingen er baseret på prisændringer for indlæste aktiver over 24 timer.",
      "insight": "MARKEDSANALYSE",
      "insightTitle": "Hvad sker der på markedet?",
      "positiveInsight": "De fleste aktiver med tilgængelige data er steget med mere end 0,1 % i løbet af de seneste 24 timer.",
      "negativeInsight": "De fleste aktiver med tilgængelige data er faldet med mere end 0,1 % i løbet af de seneste 24 timer.",
      "neutralInsight": "Markedet viser ingen tydelig retning. Prisbevægelserne er relativt jævnt fordelt.",
      "mixedInsight": "Den gennemsnitlige ændring og fordelingen mellem stigende og faldende aktiver peger i forskellige retninger.",
      "strongMove": "Markedets gennemsnitlige ændring er tydeligt positiv.",
      "weakMove": "Markedets gennemsnitlige ændring er tydeligt negativ.",
      "mixedMove": "Markedets gennemsnitlige ændring er tæt på nul.",
      "signals": "Markedssignaler",
      "signalGrowth": "Bred stigning",
      "signalGrowthText": "De fleste kryptovalutaer viser positiv udvikling.",
      "signalDecline": "Bredt fald",
      "signalDeclineText": "De fleste kryptovalutaer viser negativ udvikling.",
      "signalVolume": "Høj handelsaktivitet",
      "signalVolumeText": "Nogle aktiver har særligt høj handelsvolumen.",
      "signalNone": "Ingen tydelige markedssignaler.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC-pris",
      "btcChange": "BTC-ændring",
      "btcVolume": "BTC-volumen",
      "btcUnavailable": "Bitcoin-data er ikke tilgængelige lige nu.",
      "disclaimer": "Analysen er kun til informationsformål og udgør ikke investeringsrådgivning."
    },
  no: {
      "eyebrow": "COINPILOT • MARKEDSANALYSE",
      "title": "Markedsanalyse",
      "description": "Analyse av kryptomarkedet basert på aktuelle markedsdata.",
      "live": "Markedsdata",
      "loading": "Markedsdata lastes inn. Analysen vises automatisk.",
      "coinsAnalyzed": "Analyserte kryptovalutaer",
      "loadedAssets": "Innlastede aktiva",
      "rising": "Stiger siste 24 timer",
      "risingSub": "Positiv endring",
      "falling": "Faller siste 24 timer",
      "fallingSub": "Negativ endring",
      "average": "Gjennomsnittlig endring",
      "averageSub": "Gjennomsnitt for aktiva med tilgjengelige data",
      "breadth": "Markedsbredde",
      "breadthDescription": "Fordeling av kryptovalutaer etter prisendring de siste 24 timene.",
      "growth": "Oppgang",
      "unchanged": "Uendret",
      "decline": "Nedgang",
      "gainers": "Største oppganger · 24 t",
      "losers": "Største nedganger · 24 t",
      "volumeLeaders": "Høyest handelsvolum",
      "noData": "Data er ikke tilgjengelig akkurat nå",
      "marketCondition": "Markedstilstand",
      "bullish": "Overveiende oppgang",
      "bearish": "Overveiende nedgang",
      "neutral": "Nøytralt marked",
      "mixed": "Blandet marked",
      "conditionText": "Vurderingen er basert på prisendringer for innlastede aktiva over 24 timer.",
      "insight": "MARKEDSANALYSE",
      "insightTitle": "Hva skjer i markedet?",
      "positiveInsight": "De fleste aktiva med tilgjengelige data har steget mer enn 0,1 % de siste 24 timene.",
      "negativeInsight": "De fleste aktiva med tilgjengelige data har falt mer enn 0,1 % de siste 24 timene.",
      "neutralInsight": "Markedet viser ingen tydelig retning. Prisbevegelsene er relativt jevnt fordelt.",
      "mixedInsight": "Gjennomsnittlig endring og fordelingen mellom stigende og fallende aktiva peker i ulike retninger.",
      "strongMove": "Markedets gjennomsnittlige endring er tydelig positiv.",
      "weakMove": "Markedets gjennomsnittlige endring er tydelig negativ.",
      "mixedMove": "Markedets gjennomsnittlige endring ligger nær null.",
      "signals": "Markedssignaler",
      "signalGrowth": "Bred oppgang",
      "signalGrowthText": "De fleste kryptovalutaene viser positiv utvikling.",
      "signalDecline": "Bred nedgang",
      "signalDeclineText": "De fleste kryptovalutaene viser negativ utvikling.",
      "signalVolume": "Høy handelsaktivitet",
      "signalVolumeText": "Noen aktiva har spesielt høyt handelsvolum.",
      "signalNone": "Ingen tydelige markedssignaler.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC-pris",
      "btcChange": "BTC-endring",
      "btcVolume": "BTC-volum",
      "btcUnavailable": "Bitcoin-data er ikke tilgjengelig akkurat nå.",
      "disclaimer": "Analysen er kun ment som informasjon og er ikke investeringsrådgivning."
    },
  fi: {
      "eyebrow": "COINPILOT • MARKKINA-ANALYYSI",
      "title": "Markkina-analyysi",
      "description": "Kryptomarkkinoiden analyysi ajantasaisten markkinatietojen perusteella.",
      "live": "Markkinatiedot",
      "loading": "Markkinatietoja ladataan. Analyysi näytetään automaattisesti.",
      "coinsAnalyzed": "Analysoidut kryptovaluutat",
      "loadedAssets": "Ladatut varat",
      "rising": "Nousussa 24 tunnin aikana",
      "risingSub": "Positiivinen muutos",
      "falling": "Laskussa 24 tunnin aikana",
      "fallingSub": "Negatiivinen muutos",
      "average": "Keskimääräinen muutos",
      "averageSub": "Keskiarvo varoista, joista on saatavilla tietoja",
      "breadth": "Markkinoiden laajuus",
      "breadthDescription": "Kryptovaluuttojen jakauma hinnanmuutoksen mukaan viimeisten 24 tunnin aikana.",
      "growth": "Nousu",
      "unchanged": "Muuttumaton",
      "decline": "Lasku",
      "gainers": "Suurimmat nousijat · 24 h",
      "losers": "Suurimmat laskijat · 24 h",
      "volumeLeaders": "Suurin kaupankäyntivolyymi",
      "noData": "Tietoja ei ole tällä hetkellä saatavilla",
      "marketCondition": "Markkinatilanne",
      "bullish": "Nousu hallitsee",
      "bearish": "Lasku hallitsee",
      "neutral": "Neutraalit markkinat",
      "mixed": "Sekalaiset markkinat",
      "conditionText": "Arvio perustuu ladattujen varojen 24 tunnin hinnanmuutoksiin.",
      "insight": "MARKKINA-ANALYYSI",
      "insightTitle": "Mitä markkinoilla tapahtuu?",
      "positiveInsight": "Useimpien niiden varojen arvo, joista on saatavilla tietoja, nousi yli 0,1 % viimeisten 24 tunnin aikana.",
      "negativeInsight": "Useimpien niiden varojen arvo, joista on saatavilla tietoja, laski yli 0,1 % viimeisten 24 tunnin aikana.",
      "neutralInsight": "Markkinoilla ei ole selvää suuntaa. Hintaliikkeet jakautuvat melko tasaisesti.",
      "mixedInsight": "Keskimääräinen muutos sekä nousevien ja laskevien varojen osuudet viittaavat eri suuntiin.",
      "strongMove": "Markkinoiden keskimääräinen muutos on selvästi positiivinen.",
      "weakMove": "Markkinoiden keskimääräinen muutos on selvästi negatiivinen.",
      "mixedMove": "Markkinoiden keskimääräinen muutos on lähellä nollaa.",
      "signals": "Markkinasignaalit",
      "signalGrowth": "Laaja nousu",
      "signalGrowthText": "Useimpien kryptovaluuttojen kehitys on positiivista.",
      "signalDecline": "Laaja lasku",
      "signalDeclineText": "Useimpien kryptovaluuttojen kehitys on negatiivista.",
      "signalVolume": "Vilkas kaupankäynti",
      "signalVolumeText": "Joidenkin varojen kaupankäyntivolyymi on poikkeuksellisen suuri.",
      "signalNone": "Selkeitä markkinasignaaleja ei ole.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC-hinta",
      "btcChange": "BTC-muutos",
      "btcVolume": "BTC-volyymi",
      "btcUnavailable": "Bitcoin-tietoja ei ole tällä hetkellä saatavilla.",
      "disclaimer": "Analyysi on tarkoitettu vain tiedoksi, eikä se ole sijoitusneuvontaa."
    },
  et: {
      "eyebrow": "COINPILOT • TURUANALÜÜS",
      "title": "Turuanalüüs",
      "description": "Krüptoturu analüüs ajakohaste turuandmete põhjal.",
      "live": "Turuandmed",
      "loading": "Turuandmeid laaditakse. Analüüs kuvatakse automaatselt.",
      "coinsAnalyzed": "Analüüsitud krüptovaluutad",
      "loadedAssets": "Laaditud varad",
      "rising": "Tõus 24 tunni jooksul",
      "risingSub": "Positiivne muutus",
      "falling": "Langus 24 tunni jooksul",
      "fallingSub": "Negatiivne muutus",
      "average": "Keskmine muutus",
      "averageSub": "Keskmine nende varade kohta, mille andmed on saadaval",
      "breadth": "Turu ulatus",
      "breadthDescription": "Krüptovaluutade jaotus hinnamuutuse järgi viimase 24 tunni jooksul.",
      "growth": "Tõus",
      "unchanged": "Muutumatu",
      "decline": "Langus",
      "gainers": "Suurimad tõusjad · 24 h",
      "losers": "Suurimad langejad · 24 h",
      "volumeLeaders": "Suurim kauplemismaht",
      "noData": "Andmed pole praegu saadaval",
      "marketCondition": "Turuolukord",
      "bullish": "Ülekaalus on tõus",
      "bearish": "Ülekaalus on langus",
      "neutral": "Neutraalne turg",
      "mixed": "Segaturg",
      "conditionText": "Hinnang põhineb laaditud varade 24 tunni hinnamuutustel.",
      "insight": "TURUANALÜÜS",
      "insightTitle": "Mis turul toimub?",
      "positiveInsight": "Enamiku varade väärtus, mille andmed on saadaval, tõusis viimase 24 tunni jooksul üle 0,1%.",
      "negativeInsight": "Enamiku varade väärtus, mille andmed on saadaval, langes viimase 24 tunni jooksul üle 0,1%.",
      "neutralInsight": "Turul puudub selge suund. Hinnaliikumised jagunevad suhteliselt ühtlaselt.",
      "mixedInsight": "Keskmine muutus ning tõusvate ja langevate varade osakaal näitavad eri suundi.",
      "strongMove": "Turu keskmine muutus on selgelt positiivne.",
      "weakMove": "Turu keskmine muutus on selgelt negatiivne.",
      "mixedMove": "Turu keskmine muutus on nulli lähedal.",
      "signals": "Turusignaalid",
      "signalGrowth": "Lai tõus",
      "signalGrowthText": "Enamiku krüptovaluutade dünaamika on positiivne.",
      "signalDecline": "Lai langus",
      "signalDeclineText": "Enamiku krüptovaluutade dünaamika on negatiivne.",
      "signalVolume": "Suur kauplemisaktiivsus",
      "signalVolumeText": "Mõne vara kauplemismaht on eriti suur.",
      "signalNone": "Selgeid turusignaale pole.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC hind",
      "btcChange": "BTC muutus",
      "btcVolume": "BTC maht",
      "btcUnavailable": "Bitcoini andmed pole praegu saadaval.",
      "disclaimer": "Analüüs on ainult informatiivne ega kujuta endast investeerimissoovitust."
    },
  lv: {
      "eyebrow": "COINPILOT • TIRGUS ANALĪZE",
      "title": "Tirgus analīze",
      "description": "Kriptovalūtu tirgus analīze, balstoties uz aktuālajiem tirgus datiem.",
      "live": "Tirgus dati",
      "loading": "Tirgus dati tiek ielādēti. Analīze tiks parādīta automātiski.",
      "coinsAnalyzed": "Analizētās kriptovalūtas",
      "loadedAssets": "Ielādētie aktīvi",
      "rising": "Pieaugums 24 stundu laikā",
      "risingSub": "Pozitīvas izmaiņas",
      "falling": "Kritums 24 stundu laikā",
      "fallingSub": "Negatīvas izmaiņas",
      "average": "Vidējās izmaiņas",
      "averageSub": "Vidējais rādītājs aktīviem ar pieejamiem datiem",
      "breadth": "Tirgus plašums",
      "breadthDescription": "Kriptovalūtu sadalījums pēc cenas izmaiņām pēdējo 24 stundu laikā.",
      "growth": "Pieaugums",
      "unchanged": "Bez izmaiņām",
      "decline": "Kritums",
      "gainers": "Lielākais pieaugums · 24 h",
      "losers": "Lielākais kritums · 24 h",
      "volumeLeaders": "Lielākais tirdzniecības apjoms",
      "noData": "Dati pašlaik nav pieejami",
      "marketCondition": "Tirgus stāvoklis",
      "bullish": "Pārsvarā pieaugums",
      "bearish": "Pārsvarā kritums",
      "neutral": "Neitrāls tirgus",
      "mixed": "Jaukts tirgus",
      "conditionText": "Novērtējums balstīts uz ielādēto aktīvu cenu izmaiņām 24 stundu laikā.",
      "insight": "TIRGUS ANALĪZE",
      "insightTitle": "Kas notiek tirgū?",
      "positiveInsight": "Lielākā daļa aktīvu ar pieejamiem datiem pēdējo 24 stundu laikā pieauga par vairāk nekā 0,1%.",
      "negativeInsight": "Lielākā daļa aktīvu ar pieejamiem datiem pēdējo 24 stundu laikā samazinājās par vairāk nekā 0,1%.",
      "neutralInsight": "Tirgū nav skaidra virziena. Cenu kustības ir sadalītas samērā vienmērīgi.",
      "mixedInsight": "Vidējās izmaiņas un augošo un krītošo aktīvu sadalījums norāda uz dažādiem virzieniem.",
      "strongMove": "Tirgus vidējās izmaiņas ir izteikti pozitīvas.",
      "weakMove": "Tirgus vidējās izmaiņas ir izteikti negatīvas.",
      "mixedMove": "Tirgus vidējās izmaiņas ir tuvu nullei.",
      "signals": "Tirgus signāli",
      "signalGrowth": "Plašs pieaugums",
      "signalGrowthText": "Lielākajai daļai kriptovalūtu vērojama pozitīva dinamika.",
      "signalDecline": "Plašs kritums",
      "signalDeclineText": "Lielākajai daļai kriptovalūtu vērojama negatīva dinamika.",
      "signalVolume": "Augsta tirdzniecības aktivitāte",
      "signalVolumeText": "Dažiem aktīviem ir īpaši liels tirdzniecības apjoms.",
      "signalNone": "Nav skaidru tirgus signālu.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC cena",
      "btcChange": "BTC izmaiņas",
      "btcVolume": "BTC apjoms",
      "btcUnavailable": "Bitcoin dati pašlaik nav pieejami.",
      "disclaimer": "Analīze ir paredzēta tikai informatīviem nolūkiem un nav ieguldījumu ieteikums."
    },
  lt: {
      "eyebrow": "COINPILOT • RINKOS ANALIZĖ",
      "title": "Rinkos analizė",
      "description": "Kriptovaliutų rinkos analizė pagal naujausius rinkos duomenis.",
      "live": "Rinkos duomenys",
      "loading": "Įkeliami rinkos duomenys. Analizė bus parodyta automatiškai.",
      "coinsAnalyzed": "Analizuojamos kriptovaliutos",
      "loadedAssets": "Įkelti aktyvai",
      "rising": "Kẏla per 24 valandas",
      "risingSub": "Teigiamas pokytis",
      "falling": "Krenta per 24 valandas",
      "fallingSub": "Neigiamas pokytis",
      "average": "Vidutinis pokytis",
      "averageSub": "Aktyvų, kurių duomenys prieinami, vidurkis",
      "breadth": "Rinkos plotis",
      "breadthDescription": "Kriptovaliutų pasiskirstymas pagal kainos pokytį per pastarąsias 24 valandas.",
      "growth": "Kilimas",
      "unchanged": "Be pokyčių",
      "decline": "Kritimas",
      "gainers": "Didžiausias augimas · 24 val.",
      "losers": "Didžiausias kritimas · 24 val.",
      "volumeLeaders": "Didžiausia prekybos apimtis",
      "noData": "Duomenys šiuo metu neprieinami",
      "marketCondition": "Rinkos būklė",
      "bullish": "Vyrauja augimas",
      "bearish": "Vyrauja kritimas",
      "neutral": "Neutrali rinka",
      "mixed": "Mišri rinka",
      "conditionText": "Vertinimas pagrįstas įkeltų aktyvų kainų pokyčiais per 24 valandas.",
      "insight": "RINKOS ANALIZĖ",
      "insightTitle": "Kas vyksta rinkoje?",
      "positiveInsight": "Daugumos aktyvų, kurių duomenys prieinami, vertė per pastarąsias 24 valandas pakilo daugiau nei 0,1%.",
      "negativeInsight": "Daugumos aktyvų, kurių duomenys prieinami, vertė per pastarąsias 24 valandas sumažėjo daugiau nei 0,1%.",
      "neutralInsight": "Rinka neturi aiškios krypties. Kainų pokyčiai pasiskirstę gana tolygiai.",
      "mixedInsight": "Vidutinis pokytis ir kylančių bei krentančių aktyvų dalis rodo skirtingas kryptis.",
      "strongMove": "Vidutinis rinkos pokytis yra aiškiai teigiamas.",
      "weakMove": "Vidutinis rinkos pokytis yra aiškiai neigiamas.",
      "mixedMove": "Vidutinis rinkos pokytis artimas nuliui.",
      "signals": "Rinkos signalai",
      "signalGrowth": "Platus augimas",
      "signalGrowthText": "Daugumos kriptovaliutų dinamika yra teigiama.",
      "signalDecline": "Platus kritimas",
      "signalDeclineText": "Daugumos kriptovaliutų dinamika yra neigiama.",
      "signalVolume": "Didelis prekybos aktyvumas",
      "signalVolumeText": "Kai kurių aktyvų prekybos apimtis ypač didelė.",
      "signalNone": "Aiškių rinkos signalų nėra.",
      "bitcoin": "Bitcoin",
      "btcPrice": "BTC kaina",
      "btcChange": "BTC pokytis",
      "btcVolume": "BTC apimtis",
      "btcUnavailable": "Bitcoin duomenys šiuo metu neprieinami.",
      "disclaimer": "Analizė skirta tik informaciniams tikslams ir nėra investavimo rekomendacija."
    },
  ru: {
    eyebrow: 'COINPILOT • РЫНОЧНАЯ АНАЛИТИКА',
    title: 'Рыночная аналитика',
    description: 'Анализ криптовалютного рынка на основе актуальных рыночных данных.',
    live: 'Рыночные данные',
    loading: 'Данные рынка загружаются. Аналитика появится автоматически.',
    coinsAnalyzed: 'Монет в анализе',
    loadedAssets: 'Загруженные активы',
    rising: 'Растут за 24 часа',
    risingSub: 'Положительное изменение',
    falling: 'Падают за 24 часа',
    fallingSub: 'Отрицательное изменение',
    average: 'Среднее изменение',
    averageSub: 'Среднее по монетам с доступными данными',
    breadth: 'Ширина рынка',
    breadthDescription: 'Распределение монет по изменению цены за последние 24 часа.',
    growth: 'Рост',
    unchanged: 'Без изменений',
    decline: 'Снижение',
    gainers: 'Лидеры роста · 24 ч',
    losers: 'Лидеры снижения · 24 ч',
    volumeLeaders: 'Наибольший объём торгов',
    noData: 'Данные пока недоступны',
    marketCondition: 'Состояние рынка',
    bullish: 'Преобладает рост',
    bearish: 'Преобладает снижение',
    neutral: 'Нейтральный рынок',
    mixed: 'Смешанный рынок',
    conditionText: 'Оценка основана на изменении цен загруженных монет за 24 часа.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Что происходит на рынке',
    positiveInsight: 'Большинство активов с доступными данными показывает рост более 0,1% за последние 24 часа.',
    negativeInsight: 'Большинство активов с доступными данными показывает снижение более 0,1% за последние 24 часа.',
    neutralInsight: 'Рынок не демонстрирует выраженного направления. Движение монет распределено относительно равномерно.',
    mixedInsight: 'Среднее изменение и распределение растущих и падающих активов указывают на разные направления.',
    strongMove: 'Среднее изменение рынка заметно положительное.',
    weakMove: 'Среднее изменение рынка заметно отрицательное.',
    mixedMove: 'Среднее изменение рынка находится около нуля.',
    signals: 'Рыночные сигналы',
    signalGrowth: 'Широкий рост',
    signalGrowthText: 'Положительная динамика наблюдается у большинства монет.',
    signalDecline: 'Широкое снижение',
    signalDeclineText: 'Отрицательная динамика наблюдается у большинства монет.',
    signalVolume: 'Высокая торговая активность',
    signalVolumeText: 'У некоторых активов наблюдаются особенно высокие объёмы торгов.',
    signalNone: 'Выраженных сигналов пока нет.',
    bitcoin: 'Анализ Bitcoin',
    btcPrice: 'Текущая цена',
    btcChange: 'Изменение за 24 часа',
    btcVolume: 'Объём торгов за 24 часа',
    btcUnavailable: 'Данные Bitcoin пока недоступны.',
    disclaimer: 'Аналитика основана на рыночных данных и предназначена только для информационных целей. Она не является инвестиционной рекомендацией. Автоматические выводы не являются прогнозом цены.'
  },

  it: {
    "eyebrow": "COINPILOT • ANALISI DI MERCATO",
    "title": "Intelligence di mercato",
    "description": "Analisi del mercato delle criptovalute basata sui dati di mercato attuali.",
    "live": "Dati di mercato",
    "loading": "Caricamento dei dati di mercato. Le analisi appariranno automaticamente.",
    "coinsAnalyzed": "Monete analizzate",
    "loadedAssets": "Asset caricati",
    "rising": "In rialzo nelle ultime 24 ore",
    "risingSub": "Variazione positiva",
    "falling": "In ribasso nelle ultime 24 ore",
    "fallingSub": "Variazione negativa",
    "average": "Variazione media",
    "averageSub": "Media delle monete con dati disponibili",
    "breadth": "Ampiezza del mercato",
    "breadthDescription": "Distribuzione delle monete in base alla variazione di prezzo nelle ultime 24 ore.",
    "growth": "In rialzo",
    "unchanged": "Invariato",
    "decline": "In ribasso",
    "gainers": "Maggiori rialzi · 24 h",
    "losers": "Maggiori ribassi · 24 h",
    "volumeLeaders": "Maggiori volumi di scambio",
    "noData": "Dati attualmente non disponibili",
    "marketCondition": "Condizione del mercato",
    "bullish": "Prevalentemente positiva",
    "bearish": "Prevalentemente negativa",
    "neutral": "Mercato neutrale",
    "mixed": "Mercato misto",
    "conditionText": "Basato sulle variazioni di prezzo a 24 ore delle monete caricate.",
    "insight": "ANALISI DI MERCATO",
    "insightTitle": "Cosa sta succedendo sul mercato",
    "positiveInsight": "La maggior parte degli asset con dati disponibili è in rialzo di oltre lo 0,1% nelle ultime 24 ore.",
    "negativeInsight": "La maggior parte degli asset con dati disponibili è in calo di oltre lo 0,1% nelle ultime 24 ore.",
    "neutralInsight": "Il mercato non mostra una direzione chiara. I movimenti delle monete sono relativamente equilibrati.",
    "mixedInsight": "La variazione media dei prezzi e l'equilibrio tra asset in rialzo e in ribasso indicano direzioni diverse.",
    "strongMove": "La variazione media del mercato è decisamente positiva.",
    "weakMove": "La variazione media del mercato è decisamente negativa.",
    "mixedMove": "La variazione media del mercato è vicina allo zero.",
    "signals": "Segnali di mercato",
    "signalGrowth": "Crescita diffusa del mercato",
    "signalGrowthText": "La maggior parte delle monete mostra un andamento positivo.",
    "signalDecline": "Calo diffuso del mercato",
    "signalDeclineText": "La maggior parte delle monete mostra un andamento negativo.",
    "signalVolume": "Elevata attività di trading",
    "signalVolumeText": "Alcuni asset registrano volumi di scambio particolarmente elevati.",
    "signalNone": "Nessun segnale significativo rilevato per ora.",
    "bitcoin": "Analisi di Bitcoin",
    "btcPrice": "Prezzo attuale",
    "btcChange": "Variazione 24 ore",
    "btcVolume": "Volume di scambio 24 ore",
    "btcUnavailable": "I dati di Bitcoin non sono attualmente disponibili.",
    "disclaimer": "Questa analisi si basa sui dati di mercato ed è fornita solo a scopo informativo. Non costituisce consulenza finanziaria. Le analisi automatiche non sono previsioni dei prezzi."
  },
  nl: {
    "eyebrow": "COINPILOT • MARKTANALYSE",
    "title": "Marktinzicht",
    "description": "Analyse van de cryptomarkt op basis van actuele marktgegevens.",
    "live": "Marktgegevens",
    "loading": "Marktgegevens worden geladen. De analyse verschijnt automatisch.",
    "coinsAnalyzed": "Geanalyseerde munten",
    "loadedAssets": "Geladen activa",
    "rising": "Stijgend in 24 uur",
    "risingSub": "Positieve verandering",
    "falling": "Dalend in 24 uur",
    "fallingSub": "Negatieve verandering",
    "average": "Gemiddelde verandering",
    "averageSub": "Gemiddelde van munten met beschikbare gegevens",
    "breadth": "Marktbreedte",
    "breadthDescription": "Verdeling van munten naar prijsverandering in de afgelopen 24 uur.",
    "growth": "Stijgend",
    "unchanged": "Onveranderd",
    "decline": "Dalend",
    "gainers": "Sterkste stijgers · 24 uur",
    "losers": "Sterkste dalers · 24 uur",
    "volumeLeaders": "Hoogste handelsvolumes",
    "noData": "Gegevens zijn momenteel niet beschikbaar",
    "marketCondition": "Marktconditie",
    "bullish": "Overwegend positief",
    "bearish": "Overwegend negatief",
    "neutral": "Neutrale markt",
    "mixed": "Gemengde markt",
    "conditionText": "Gebaseerd op prijsveranderingen over 24 uur van geladen munten.",
    "insight": "MARKTINZICHT",
    "insightTitle": "Wat gebeurt er op de markt",
    "positiveInsight": "De meeste activa met beschikbare gegevens zijn de afgelopen 24 uur meer dan 0,1% gestegen.",
    "negativeInsight": "De meeste activa met beschikbare gegevens zijn de afgelopen 24 uur meer dan 0,1% gedaald.",
    "neutralInsight": "De markt heeft geen duidelijke richting. De bewegingen van munten zijn relatief evenwichtig.",
    "mixedInsight": "De gemiddelde prijsverandering en de verhouding tussen stijgende en dalende activa wijzen in verschillende richtingen.",
    "strongMove": "De gemiddelde marktverandering is duidelijk positief.",
    "weakMove": "De gemiddelde marktverandering is duidelijk negatief.",
    "mixedMove": "De gemiddelde marktverandering ligt dicht bij nul.",
    "signals": "Marktsignalen",
    "signalGrowth": "Brede marktgroei",
    "signalGrowthText": "De meeste munten laten een positieve beweging zien.",
    "signalDecline": "Brede marktdaling",
    "signalDeclineText": "De meeste munten laten een negatieve beweging zien.",
    "signalVolume": "Hoge handelsactiviteit",
    "signalVolumeText": "Sommige activa hebben bijzonder hoge handelsvolumes.",
    "signalNone": "Er zijn nog geen belangrijke signalen gevonden.",
    "bitcoin": "Bitcoin-analyse",
    "btcPrice": "Huidige prijs",
    "btcChange": "Verandering in 24 uur",
    "btcVolume": "Handelsvolume in 24 uur",
    "btcUnavailable": "Bitcoin-gegevens zijn momenteel niet beschikbaar.",
    "disclaimer": "Deze analyse is gebaseerd op marktgegevens en is uitsluitend bedoeld ter informatie. Dit is geen beleggingsadvies. Automatische inzichten zijn geen prijsvoorspellingen."
  },
  el: {
    "eyebrow": "COINPILOT • ΑΝΑΛΥΣΗ ΑΓΟΡΑΣ",
    "title": "Νοημοσύνη αγοράς",
    "description": "Ανάλυση της αγοράς κρυπτονομισμάτων με βάση τα τρέχοντα δεδομένα της αγοράς.",
    "live": "Δεδομένα αγοράς",
    "loading": "Τα δεδομένα αγοράς φορτώνονται. Η ανάλυση θα εμφανιστεί αυτόματα.",
    "coinsAnalyzed": "Νομίσματα που αναλύθηκαν",
    "loadedAssets": "Φορτωμένα περιουσιακά στοιχεία",
    "rising": "Άνοδος σε 24 ώρες",
    "risingSub": "Θετική μεταβολή",
    "falling": "Πτώση σε 24 ώρες",
    "fallingSub": "Αρνητική μεταβολή",
    "average": "Μέση μεταβολή",
    "averageSub": "Μέσος όρος για νομίσματα με διαθέσιμα δεδομένα",
    "breadth": "Εύρος αγοράς",
    "breadthDescription": "Κατανομή νομισμάτων ανάλογα με τη μεταβολή τιμής τις τελευταίες 24 ώρες.",
    "growth": "Άνοδος",
    "unchanged": "Αμετάβλητο",
    "decline": "Πτώση",
    "gainers": "Μεγαλύτερες άνοδοι · 24 ώρες",
    "losers": "Μεγαλύτερες πτώσεις · 24 ώρες",
    "volumeLeaders": "Υψηλότερος όγκος συναλλαγών",
    "noData": "Τα δεδομένα δεν είναι προς το παρόν διαθέσιμα",
    "marketCondition": "Κατάσταση αγοράς",
    "bullish": "Κυρίως θετική",
    "bearish": "Κυρίως αρνητική",
    "neutral": "Ουδέτερη αγορά",
    "mixed": "Μικτή αγορά",
    "conditionText": "Βασίζεται στις μεταβολές τιμών 24 ωρών των φορτωμένων νομισμάτων.",
    "insight": "ΕΙΚΟΝΑ ΑΓΟΡΑΣ",
    "insightTitle": "Τι συμβαίνει στην αγορά",
    "positiveInsight": "Τα περισσότερα περιουσιακά στοιχεία με διαθέσιμα δεδομένα έχουν αυξηθεί πάνω από 0,1% τις τελευταίες 24 ώρες.",
    "negativeInsight": "Τα περισσότερα περιουσιακά στοιχεία με διαθέσιμα δεδομένα έχουν μειωθεί πάνω από 0,1% τις τελευταίες 24 ώρες.",
    "neutralInsight": "Η αγορά δεν έχει σαφή κατεύθυνση. Οι κινήσεις των νομισμάτων είναι σχετικά ισορροπημένες.",
    "mixedInsight": "Η μέση μεταβολή τιμών και η ισορροπία μεταξύ ανοδικών και πτωτικών στοιχείων δείχνουν διαφορετικές κατευθύνσεις.",
    "strongMove": "Η μέση μεταβολή της αγοράς είναι αισθητά θετική.",
    "weakMove": "Η μέση μεταβολή της αγοράς είναι αισθητά αρνητική.",
    "mixedMove": "Η μέση μεταβολή της αγοράς είναι κοντά στο μηδέν.",
    "signals": "Σήματα αγοράς",
    "signalGrowth": "Ευρεία ανάπτυξη της αγοράς",
    "signalGrowthText": "Τα περισσότερα νομίσματα παρουσιάζουν θετική κίνηση.",
    "signalDecline": "Ευρεία πτώση της αγοράς",
    "signalDeclineText": "Τα περισσότερα νομίσματα παρουσιάζουν αρνητική κίνηση.",
    "signalVolume": "Υψηλή συναλλακτική δραστηριότητα",
    "signalVolumeText": "Ορισμένα περιουσιακά στοιχεία έχουν ιδιαίτερα υψηλούς όγκους συναλλαγών.",
    "signalNone": "Δεν έχουν εντοπιστεί ακόμη σημαντικά σήματα.",
    "bitcoin": "Ανάλυση Bitcoin",
    "btcPrice": "Τρέχουσα τιμή",
    "btcChange": "Μεταβολή 24 ωρών",
    "btcVolume": "Όγκος συναλλαγών 24 ωρών",
    "btcUnavailable": "Τα δεδομένα Bitcoin δεν είναι προς το παρόν διαθέσιμα.",
    "disclaimer": "Αυτή η ανάλυση βασίζεται σε δεδομένα αγοράς και παρέχεται μόνο για ενημερωτικούς σκοπούς. Δεν αποτελεί επενδυτική συμβουλή. Οι αυτοματοποιημένες πληροφορίες δεν είναι προβλέψεις τιμών."
  },
  en: {
    eyebrow: 'COINPILOT • MARKET RESEARCH',
    title: 'Market Intelligence',
    description: 'Cryptocurrency market analysis based on current market data.',
    live: 'Market data',
    loading: 'Market data is loading. Analytics will appear automatically.',
    coinsAnalyzed: 'Coins analyzed',
    loadedAssets: 'Loaded assets',
    rising: 'Rising in 24 hours',
    risingSub: 'Positive change',
    falling: 'Falling in 24 hours',
    fallingSub: 'Negative change',
    average: 'Average change',
    averageSub: 'Average for coins with available data',
    breadth: 'Market breadth',
    breadthDescription: 'Distribution of coins by price change over the last 24 hours.',
    growth: 'Rising',
    unchanged: 'Unchanged',
    decline: 'Falling',
    gainers: 'Top gainers · 24h',
    losers: 'Top losers · 24h',
    volumeLeaders: 'Highest trading volume',
    noData: 'Data is currently unavailable',
    marketCondition: 'Market condition',
    bullish: 'Broadly positive',
    bearish: 'Broadly negative',
    neutral: 'Neutral market',
    mixed: 'Mixed market',
    conditionText: 'Based on 24-hour price changes across loaded coins.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'What is happening in the market',
    positiveInsight: 'Most assets with available data are up by more than 0.1% over the last 24 hours.',
    negativeInsight: 'Most assets with available data are down by more than 0.1% over the last 24 hours.',
    neutralInsight: 'The market has no clear direction. Coin movements are relatively balanced.',
    mixedInsight: 'The average price change and the balance of rising and falling assets point in different directions.',
    strongMove: 'The average market change is notably positive.',
    weakMove: 'The average market change is notably negative.',
    mixedMove: 'The average market change is close to zero.',
    signals: 'Market signals',
    signalGrowth: 'Broad market growth',
    signalGrowthText: 'Most coins are showing positive movement.',
    signalDecline: 'Broad market decline',
    signalDeclineText: 'Most coins are showing negative movement.',
    signalVolume: 'High trading activity',
    signalVolumeText: 'Some assets have particularly high trading volumes.',
    signalNone: 'No significant signals detected yet.',
    bitcoin: 'Bitcoin analysis',
    btcPrice: 'Current price',
    btcChange: '24-hour change',
    btcVolume: '24-hour trading volume',
    btcUnavailable: 'Bitcoin data is currently unavailable.',
    disclaimer: 'This analysis is based on market data and is provided for informational purposes only. It is not investment advice. Automated insights are not price forecasts.'
  },
  sk: {
    eyebrow: 'COINPILOT • ANALÝZA TRHU',
    title: 'Analýza trhu',
    description: 'Analýza trhu s kryptomenami založená na aktuálnych trhových údajoch.',
    live: 'Trhové údaje',
    loading: 'Načítavajú sa trhové údaje. Analýza sa zobrazí automaticky.',
    coinsAnalyzed: 'Analyzované kryptomeny',
    loadedAssets: 'Načítané aktíva',
    rising: 'Rast za 24 hodín',
    risingSub: 'Pozitívna zmena',
    falling: 'Pokles za 24 hodín',
    fallingSub: 'Negatívna zmena',
    average: 'Priemerná zmena',
    averageSub: 'Priemer kryptomien s dostupnými údajmi',
    breadth: 'Šírka trhu',
    breadthDescription: 'Rozdelenie kryptomien podľa zmeny ceny za posledných 24 hodín.',
    growth: 'Rastúce',
    unchanged: 'Bez zmeny',
    decline: 'Klesajúce',
    gainers: 'Najväčší rast · 24 h',
    losers: 'Najväčší pokles · 24 h',
    volumeLeaders: 'Najvyšší objem obchodovania',
    noData: 'Údaje momentálne nie sú k dispozícii',
    marketCondition: 'Stav trhu',
    bullish: 'Prevažne pozitívny',
    bearish: 'Prevažne negatívny',
    neutral: 'Neutrálny trh',
    mixed: 'Zmiešaný trh',
    conditionText: 'Na základe 24-hodinových zmien cien načítaných kryptomien.',
    insight: 'POHĽAD NA TRH',
    insightTitle: 'Čo sa deje na trhu',
    positiveInsight: 'Väčšina aktív s dostupnými údajmi za posledných 24 hodín vzrástla o viac ako 0,1 %.',
    negativeInsight: 'Väčšina aktív s dostupnými údajmi za posledných 24 hodín klesla o viac ako 0,1 %.',
    neutralInsight: 'Trh nemá jasný smer. Pohyby kryptomien sú relatívne vyrovnané.',
    mixedInsight: 'Priemerná zmena cien a pomer rastúcich a klesajúcich aktív ukazujú opačný smer.',
    strongMove: 'Priemerná zmena trhu je výrazne pozitívna.',
    weakMove: 'Priemerná zmena trhu je výrazne negatívna.',
    mixedMove: 'Priemerná zmena trhu sa blíži k nule.',
    signals: 'Trhové signály',
    signalGrowth: 'Široký rast trhu',
    signalGrowthText: 'Väčšina kryptomien vykazuje pozitívny pohyb.',
    signalDecline: 'Široký pokles trhu',
    signalDeclineText: 'Väčšina kryptomien vykazuje negatívny pohyb.',
    signalVolume: 'Vysoká obchodná aktivita',
    signalVolumeText: 'Niektoré aktíva majú mimoriadne vysoký objem obchodovania.',
    signalNone: 'Zatiaľ sa nezistili žiadne významné signály.',
    bitcoin: 'Analýza Bitcoinu',
    btcPrice: 'Aktuálna cena',
    btcChange: 'Zmena za 24 hodín',
    btcVolume: 'Objem obchodovania za 24 hodín',
    btcUnavailable: 'Údaje o Bitcoine momentálne nie sú k dispozícii.',
    disclaimer: 'Táto analýza vychádza z trhových údajov a slúži iba na informačné účely. Nejde o investičné poradenstvo. Automatické poznatky nie sú cenové predpovede.'
  },
  hu: {
    eyebrow: 'COINPILOT • PIACI ELEMZÉS',
    title: 'Piaci elemzés',
    description: 'A kriptovalutapiac elemzése az aktuális piaci adatok alapján.',
    live: 'Piaci adatok',
    loading: 'A piaci adatok betöltése folyamatban. Az elemzés automatikusan megjelenik.',
    coinsAnalyzed: 'Elemzett kriptovaluták',
    loadedAssets: 'Betöltött eszközök',
    rising: 'Emelkedés 24 órán belül',
    risingSub: 'Pozitív változás',
    falling: 'Csökkenés 24 órán belül',
    fallingSub: 'Negatív változás',
    average: 'Átlagos változás',
    averageSub: 'A rendelkezésre álló adatokkal rendelkező érmék átlaga',
    breadth: 'Piaci szélesség',
    breadthDescription: 'Az érmék megoszlása az elmúlt 24 óra árfolyamváltozása szerint.',
    growth: 'Emelkedő',
    unchanged: 'Változatlan',
    decline: 'Csökkenő',
    gainers: 'Legnagyobb emelkedők · 24 óra',
    losers: 'Legnagyobb csökkenők · 24 óra',
    volumeLeaders: 'Legnagyobb kereskedési forgalom',
    noData: 'Az adatok jelenleg nem érhetők el',
    marketCondition: 'Piaci állapot',
    bullish: 'Többségében pozitív',
    bearish: 'Többségében negatív',
    neutral: 'Semleges piac',
    mixed: 'Vegyes piac',
    conditionText: 'A betöltött érmék 24 órás árfolyamváltozásai alapján.',
    insight: 'PIACI HELYZETKÉP',
    insightTitle: 'Mi történik a piacon?',
    positiveInsight: 'A rendelkezésre álló adatokkal rendelkező eszközök többsége több mint 0,1%-kal emelkedett az elmúlt 24 órában.',
    negativeInsight: 'A rendelkezésre álló adatokkal rendelkező eszközök többsége több mint 0,1%-kal csökkent az elmúlt 24 órában.',
    neutralInsight: 'A piacnak nincs egyértelmű iránya. Az érmék ármozgásai viszonylag kiegyensúlyozottak.',
    mixedInsight: 'Az átlagos árfolyamváltozás és az emelkedő, illetve csökkenő eszközök aránya eltérő irányt jelez.',
    strongMove: 'A piac átlagos változása jelentősen pozitív.',
    weakMove: 'A piac átlagos változása jelentősen negatív.',
    mixedMove: 'A piac átlagos változása közel nulla.',
    signals: 'Piaci jelzések',
    signalGrowth: 'Széles körű piaci emelkedés',
    signalGrowthText: 'A legtöbb érme pozitív elmozdulást mutat.',
    signalDecline: 'Széles körű piaci csökkenés',
    signalDeclineText: 'A legtöbb érme negatív elmozdulást mutat.',
    signalVolume: 'Magas kereskedési aktivitás',
    signalVolumeText: 'Néhány eszköz kereskedési forgalma különösen magas.',
    signalNone: 'Eddig nem észlelhetők jelentős jelzések.',
    bitcoin: 'Bitcoin-elemzés',
    btcPrice: 'Aktuális ár',
    btcChange: '24 órás változás',
    btcVolume: '24 órás kereskedési forgalom',
    btcUnavailable: 'A Bitcoin adatai jelenleg nem érhetők el.',
    disclaimer: 'Ez az elemzés piaci adatokon alapul, és kizárólag tájékoztatási célokat szolgál. Nem minősül befektetési tanácsadásnak. Az automatikus elemzések nem árfolyam-előrejelzések.'
  },
  hr: {
    eyebrow: 'COINPILOT • ANALIZA TRŽIŠTA',
    title: 'Tržišna analitika',
    description: 'Analiza tržišta kriptovaluta na temelju aktualnih tržišnih podataka.',
    live: 'Tržišni podaci',
    loading: 'Tržišni podaci se učitavaju. Analitika će se prikazati automatski.',
    coinsAnalyzed: 'Analizirane kriptovalute',
    loadedAssets: 'Učitana imovina',
    rising: 'Rast u 24 sata',
    risingSub: 'Pozitivna promjena',
    falling: 'Pad u 24 sata',
    fallingSub: 'Negativna promjena',
    average: 'Prosječna promjena',
    averageSub: 'Prosjek za kriptovalute s dostupnim podacima',
    breadth: 'Širina tržišta',
    breadthDescription: 'Raspodjela kriptovaluta prema promjeni cijene tijekom posljednja 24 sata.',
    growth: 'Rastuće',
    unchanged: 'Bez promjene',
    decline: 'Padajuće',
    gainers: 'Najveći dobitnici · 24 h',
    losers: 'Najveći gubitnici · 24 h',
    volumeLeaders: 'Najveći obujam trgovanja',
    noData: 'Podaci trenutačno nisu dostupni',
    marketCondition: 'Stanje tržišta',
    bullish: 'Uglavnom pozitivno',
    bearish: 'Uglavnom negativno',
    neutral: 'Neutralno tržište',
    mixed: 'Mješovito tržište',
    conditionText: 'Na temelju 24-satnih promjena cijena učitanih kriptovaluta.',
    insight: 'UVID U TRŽIŠTE',
    insightTitle: 'Što se događa na tržištu',
    positiveInsight: 'Većina imovine s dostupnim podacima porasla je za više od 0,1 % tijekom posljednja 24 sata.',
    negativeInsight: 'Većina imovine s dostupnim podacima pala je za više od 0,1 % tijekom posljednja 24 sata.',
    neutralInsight: 'Tržište nema jasan smjer. Kretanja cijena kriptovaluta relativno su uravnotežena.',
    mixedInsight: 'Prosječna promjena cijena i omjer rastuće i padajuće imovine upućuju na različite smjerove.',
    strongMove: 'Prosječna promjena tržišta izrazito je pozitivna.',
    weakMove: 'Prosječna promjena tržišta izrazito je negativna.',
    mixedMove: 'Prosječna promjena tržišta blizu je nule.',
    signals: 'Tržišni signali',
    signalGrowth: 'Široki rast tržišta',
    signalGrowthText: 'Većina kriptovaluta bilježi pozitivan pomak.',
    signalDecline: 'Široki pad tržišta',
    signalDeclineText: 'Većina kriptovaluta bilježi negativan pomak.',
    signalVolume: 'Visoka aktivnost trgovanja',
    signalVolumeText: 'Neka imovina ima osobito velik obujam trgovanja.',
    signalNone: 'Još nisu otkriveni značajni signali.',
    bitcoin: 'Analiza Bitcoina',
    btcPrice: 'Trenutačna cijena',
    btcChange: 'Promjena u 24 sata',
    btcVolume: 'Obujam trgovanja u 24 sata',
    btcUnavailable: 'Podaci o Bitcoinu trenutačno nisu dostupni.',
    disclaimer: 'Ova se analiza temelji na tržišnim podacima i služi isključivo u informativne svrhe. Nije investicijski savjet. Automatski uvidi nisu prognoze cijena.'
  },
  sl: {
    eyebrow: 'COINPILOT • ANALIZA TRGA',
    title: 'Tržna analitika',
    description: 'Analiza trga kriptovalut na podlagi aktualnih tržnih podatkov.',
    live: 'Tržni podatki',
    loading: 'Tržni podatki se nalagajo. Analitika bo prikazana samodejno.',
    coinsAnalyzed: 'Analizirane kriptovalute',
    loadedAssets: 'Naložena sredstva',
    rising: 'Rast v 24 urah',
    risingSub: 'Pozitivna sprememba',
    falling: 'Padec v 24 urah',
    fallingSub: 'Negativna sprememba',
    average: 'Povprečna sprememba',
    averageSub: 'Povprečje za kovance z razpoložljivimi podatki',
    breadth: 'Širina trga',
    breadthDescription: 'Porazdelitev kovancev glede na spremembo cene v zadnjih 24 urah.',
    growth: 'Rast',
    unchanged: 'Brez spremembe',
    decline: 'Padec',
    gainers: 'Največji porast · 24 h',
    losers: 'Največji padec · 24 h',
    volumeLeaders: 'Največji obseg trgovanja',
    noData: 'Podatki trenutno niso na voljo',
    marketCondition: 'Stanje trga',
    bullish: 'Pretežno pozitivno',
    bearish: 'Pretežno negativno',
    neutral: 'Nevtralen trg',
    mixed: 'Mešan trg',
    conditionText: 'Na podlagi 24-urnih sprememb cen naloženih kovancev.',
    insight: 'PREGLED TRGA',
    insightTitle: 'Kaj se dogaja na trgu',
    positiveInsight: 'Večina sredstev z razpoložljivimi podatki je v zadnjih 24 urah pridobila več kot 0,1 %.',
    negativeInsight: 'Večina sredstev z razpoložljivimi podatki je v zadnjih 24 urah izgubila več kot 0,1 %.',
    neutralInsight: 'Trg nima jasne smeri. Gibanje cen kovancev je razmeroma uravnoteženo.',
    mixedInsight: 'Povprečna sprememba cen in razmerje med rastočimi ter padajočimi sredstvi kažeta različni smeri.',
    strongMove: 'Povprečna sprememba trga je izrazito pozitivna.',
    weakMove: 'Povprečna sprememba trga je izrazito negativna.',
    mixedMove: 'Povprečna sprememba trga je blizu ničle.',
    signals: 'Tržni signali',
    signalGrowth: 'Široka rast trga',
    signalGrowthText: 'Večina kovancev kaže pozitivno gibanje.',
    signalDecline: 'Širok padec trga',
    signalDeclineText: 'Večina kovancev kaže negativno gibanje.',
    signalVolume: 'Visoka trgovalna aktivnost',
    signalVolumeText: 'Nekatera sredstva imajo posebej velik obseg trgovanja.',
    signalNone: 'Za zdaj ni zaznanih pomembnih signalov.',
    bitcoin: 'Analiza Bitcoina',
    btcPrice: 'Trenutna cena',
    btcChange: 'Sprememba v 24 urah',
    btcVolume: 'Obseg trgovanja v 24 urah',
    btcUnavailable: 'Podatki o Bitcoinu trenutno niso na voljo.',
    disclaimer: 'Ta analiza temelji na tržnih podatkih in je namenjena samo informativnim namenom. Ne predstavlja naložbenega nasveta. Samodejni vpogledi niso napovedi cen.'
  },
  bg: {
    eyebrow: 'COINPILOT • ПАЗАРЕН АНАЛИЗ',
    title: 'Пазарен анализ',
    description: 'Анализ на пазара на криптовалути въз основа на текущите пазарни данни.',
    live: 'Пазарни данни',
    loading: 'Пазарните данни се зареждат. Анализът ще се покаже автоматично.',
    coinsAnalyzed: 'Анализирани криптовалути',
    loadedAssets: 'Заредени активи',
    rising: 'Ръст за 24 часа',
    risingSub: 'Положителна промяна',
    falling: 'Спад за 24 часа',
    fallingSub: 'Отрицателна промяна',
    average: 'Средна промяна',
    averageSub: 'Средно за монетите с налични данни',
    breadth: 'Ширина на пазара',
    breadthDescription: 'Разпределение на монетите според промяната в цената през последните 24 часа.',
    growth: 'Покачване',
    unchanged: 'Без промяна',
    decline: 'Спад',
    gainers: 'Най-голям ръст · 24 ч.',
    losers: 'Най-голям спад · 24 ч.',
    volumeLeaders: 'Най-голям обем на търговия',
    noData: 'В момента няма налични данни',
    marketCondition: 'Състояние на пазара',
    bullish: 'Преобладаващо положителен',
    bearish: 'Преобладаващо отрицателен',
    neutral: 'Неутрален пазар',
    mixed: 'Смесен пазар',
    conditionText: 'Въз основа на 24-часовите промени в цените на заредените монети.',
    insight: 'ПАЗАРЕН АНАЛИЗ',
    insightTitle: 'Какво се случва на пазара',
    positiveInsight: 'Повечето активи с налични данни са поскъпнали с повече от 0,1% през последните 24 часа.',
    negativeInsight: 'Повечето активи с налични данни са поевтинели с повече от 0,1% през последните 24 часа.',
    neutralInsight: 'Пазарът няма ясна посока. Движенията на монетите са сравнително балансирани.',
    mixedInsight: 'Средната промяна в цените и съотношението между покачващите се и спадащите активи показват различни посоки.',
    strongMove: 'Средната промяна на пазара е отчетливо положителна.',
    weakMove: 'Средната промяна на пазара е отчетливо отрицателна.',
    mixedMove: 'Средната промяна на пазара е близо до нула.',
    signals: 'Пазарни сигнали',
    signalGrowth: 'Широк пазарен ръст',
    signalGrowthText: 'Повечето монети показват положително движение.',
    signalDecline: 'Широк пазарен спад',
    signalDeclineText: 'Повечето монети показват отрицателно движение.',
    signalVolume: 'Висока търговска активност',
    signalVolumeText: 'Някои активи имат особено голям обем на търговия.',
    signalNone: 'Все още не са открити значими сигнали.',
    bitcoin: 'Анализ на Bitcoin',
    btcPrice: 'Текуща цена',
    btcChange: 'Промяна за 24 часа',
    btcVolume: 'Обем на търговия за 24 часа',
    btcUnavailable: 'В момента няма налични данни за Bitcoin.',
    disclaimer: 'Този анализ се основава на пазарни данни и е предоставен само с информационна цел. Не представлява инвестиционен съвет. Автоматизираните анализи не са прогнози за цените.'
  },


  de: {
    eyebrow: 'COINPILOT • MARKTANALYSE',
    title: 'Marktanalyse',
    description: 'Analyse des Kryptomarktes auf Grundlage aktueller Marktdaten.',
    live: 'Marktdaten',
    loading: 'Marktdaten werden geladen.',
    coinsAnalyzed: 'Analysierte Coins',
    loadedAssets: 'Geladene Assets',
    rising: 'Steigend in 24 Stunden',
    risingSub: 'Positive Veränderung',
    falling: 'Fallend in 24 Stunden',
    fallingSub: 'Negative Veränderung',
    average: 'Durchschnittliche Veränderung',
    averageSub: 'Durchschnitt aller verfügbaren Daten',
    breadth: 'Marktbreite',
    breadthDescription: 'Verteilung der Coins nach Preisveränderung der letzten 24 Stunden.',
    growth: 'Steigend',
    unchanged: 'Unverändert',
    decline: 'Fallend',
    gainers: 'Größte Gewinner · 24 Std.',
    losers: 'Größte Verlierer · 24 Std.',
    volumeLeaders: 'Höchstes Handelsvolumen',
    noData: 'Daten derzeit nicht verfügbar',
    marketCondition: 'Marktlage',
    bullish: 'Überwiegend positiv',
    bearish: 'Überwiegend negativ',
    neutral: 'Neutraler Markt',
    mixed: 'Gemischter Markt',
    conditionText: 'Basierend auf den 24-Stunden-Preisänderungen.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Was passiert am Markt?',
    positiveInsight: 'Die meisten Assets mit verfügbaren Daten liegen in den letzten 24 Stunden mehr als 0,1 % im Plus.',
    negativeInsight: 'Die meisten Assets mit verfügbaren Daten liegen in den letzten 24 Stunden mehr als 0,1 % im Minus.',
    neutralInsight: 'Der Markt zeigt keine klare Richtung. Die Kursbewegungen sind relativ ausgeglichen.',
    mixedInsight: 'Die durchschnittliche Preisänderung und das Verhältnis steigender und fallender Assets weisen in unterschiedliche Richtungen.',
    strongMove: 'Die durchschnittliche Marktveränderung ist deutlich positiv.',
    weakMove: 'Die durchschnittliche Marktveränderung ist deutlich negativ.',
    mixedMove: 'Die durchschnittliche Marktveränderung liegt nahe null.',
    signals: 'Marktsignale',
    signalGrowth: 'Breiter Marktanstieg',
    signalGrowthText: 'Die meisten Coins zeigen eine positive Entwicklung.',
    signalDecline: 'Breiter Marktrückgang',
    signalDeclineText: 'Die meisten Coins zeigen eine negative Entwicklung.',
    signalVolume: 'Hohe Handelsaktivität',
    signalVolumeText: 'Einige Assets weisen besonders hohe Handelsvolumen auf.',
    signalNone: 'Noch keine deutlichen Signale erkannt.',
    bitcoin: 'Bitcoin-Analyse',
    btcPrice: 'Aktueller Preis',
    btcChange: 'Veränderung in 24 Stunden',
    btcVolume: 'Handelsvolumen in 24 Stunden',
    btcUnavailable: 'Bitcoin-Daten derzeit nicht verfügbar.',
    disclaimer: 'Diese Analyse dient ausschließlich Informationszwecken und ist keine Anlageberatung. Automatische Erkenntnisse sind keine Kursprognosen.'
  },

  uk: {
    eyebrow: 'COINPILOT • РИНКОВА АНАЛІТИКА',
    title: 'Ринкова аналітика',
    description: 'Аналіз криптовалютного ринку на основі актуальних даних.',
    live: 'Ринкові дані',
    loading: 'Ринкові дані завантажуються.',
    coinsAnalyzed: 'Монет в аналізі',
    loadedAssets: 'Завантажені активи',
    rising: 'Зростають за 24 години',
    risingSub: 'Позитивна зміна',
    falling: 'Падають за 24 години',
    fallingSub: 'Негативна зміна',
    average: 'Середня зміна',
    averageSub: 'Середнє за доступними даними',
    breadth: 'Ширина ринку',
    breadthDescription: 'Розподіл монет за зміною ціни за останні 24 години.',
    growth: 'Зростання',
    unchanged: 'Без змін',
    decline: 'Зниження',
    gainers: 'Лідери зростання · 24 год',
    losers: 'Лідери падіння · 24 год',
    volumeLeaders: 'Найбільший обсяг торгів',
    noData: 'Дані поки недоступні',
    marketCondition: 'Стан ринку',
    bullish: 'Переважає зростання',
    bearish: 'Переважає зниження',
    neutral: 'Нейтральний ринок',
    mixed: 'Змішаний ринок',
    conditionText: 'Оцінка базується на зміні цін за 24 години.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Що відбувається на ринку',
    positiveInsight: 'Більшість активів із доступними даними зросла більш ніж на 0,1% за останні 24 години.',
    negativeInsight: 'Більшість активів із доступними даними знизилася більш ніж на 0,1% за останні 24 години.',
    neutralInsight: 'Ринок не має вираженого напрямку. Рух монет відносно збалансований.',
    mixedInsight: 'Середня зміна ціни та співвідношення активів, що зростають і падають, вказують на різні напрямки.',
    strongMove: 'Середня зміна ринку помітно позитивна.',
    weakMove: 'Середня зміна ринку помітно негативна.',
    mixedMove: 'Середня зміна ринку близька до нуля.',
    signals: 'Ринкові сигнали',
    signalGrowth: 'Широке зростання',
    signalGrowthText: 'Більшість монет демонструє позитивну динаміку.',
    signalDecline: 'Широке зниження',
    signalDeclineText: 'Більшість монет демонструє негативну динаміку.',
    signalVolume: 'Висока торгова активність',
    signalVolumeText: 'Деякі активи мають особливо високі обсяги торгів.',
    signalNone: 'Поки немає виражених сигналів.',
    bitcoin: 'Аналіз Bitcoin',
    btcPrice: 'Поточна ціна',
    btcChange: 'Зміна за 24 години',
    btcVolume: 'Обсяг торгів за 24 години',
    btcUnavailable: 'Дані Bitcoin поки недоступні.',
    disclaimer: 'Аналітика призначена лише для інформаційних цілей і не є інвестиційною рекомендацією. Автоматичні висновки не є прогнозом ціни.'
  },

  es: {
    eyebrow: 'COINPILOT • ANÁLISIS DEL MERCADO',
    title: 'Inteligencia de mercado',
    description: 'Análisis del mercado basado en datos actuales.',
    live: 'Datos del mercado',
    loading: 'Cargando datos del mercado.',
    coinsAnalyzed: 'Monedas analizadas',
    loadedAssets: 'Activos cargados',
    rising: 'Suben en 24 horas',
    risingSub: 'Cambio positivo',
    falling: 'Bajan en 24 horas',
    fallingSub: 'Cambio negativo',
    average: 'Cambio promedio',
    averageSub: 'Promedio de datos disponibles',
    breadth: 'Amplitud del mercado',
    breadthDescription: 'Distribución según el cambio de precio en las últimas 24 horas.',
    growth: 'Subida',
    unchanged: 'Sin cambios',
    decline: 'Bajada',
    gainers: 'Mayores subidas · 24 h',
    losers: 'Mayores caídas · 24 h',
    volumeLeaders: 'Mayor volumen de negociación',
    noData: 'Datos no disponibles',
    marketCondition: 'Estado del mercado',
    bullish: 'Predominio positivo',
    bearish: 'Predominio negativo',
    neutral: 'Mercado neutral',
    mixed: 'Mercado mixto',
    conditionText: 'Basado en los cambios de precio de las últimas 24 horas.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Qué está pasando en el mercado',
    positiveInsight: 'La mayoría de los activos con datos disponibles subió más de un 0,1 % en las últimas 24 horas.',
    negativeInsight: 'La mayoría de los activos con datos disponibles bajó más de un 0,1 % en las últimas 24 horas.',
    neutralInsight: 'El mercado no muestra una dirección clara.',
    mixedInsight: 'El cambio medio y el equilibrio entre activos al alza y a la baja apuntan en direcciones distintas.',
    strongMove: 'El cambio medio del mercado es notablemente positivo.',
    weakMove: 'El cambio medio del mercado es notablemente negativo.',
    mixedMove: 'El cambio medio del mercado está cerca de cero.',
    signals: 'Señales del mercado',
    signalGrowth: 'Subida generalizada',
    signalGrowthText: 'La mayoría de las monedas muestra una evolución positiva.',
    signalDecline: 'Caída generalizada',
    signalDeclineText: 'La mayoría de las monedas muestra una evolución negativa.',
    signalVolume: 'Alta actividad comercial',
    signalVolumeText: 'Algunos activos presentan volúmenes especialmente altos.',
    signalNone: 'Todavía no hay señales significativas.',
    bitcoin: 'Análisis de Bitcoin',
    btcPrice: 'Precio actual',
    btcChange: 'Cambio en 24 horas',
    btcVolume: 'Volumen en 24 horas',
    btcUnavailable: 'Datos de Bitcoin no disponibles.',
    disclaimer: 'Análisis informativo, no constituye asesoramiento de inversión. Los resultados automáticos no son previsiones de precios.'
  },

  fr: {
    eyebrow: 'COINPILOT • ANALYSE DU MARCHÉ',
    title: 'Analyse du marché',
    description: 'Analyse du marché basée sur les données actuelles.',
    live: 'Données du marché',
    loading: 'Chargement des données du marché.',
    coinsAnalyzed: 'Cryptomonnaies analysées',
    loadedAssets: 'Actifs chargés',
    rising: 'En hausse sur 24 heures',
    risingSub: 'Variation positive',
    falling: 'En baisse sur 24 heures',
    fallingSub: 'Variation négative',
    average: 'Variation moyenne',
    averageSub: 'Moyenne des données disponibles',
    breadth: 'Largeur du marché',
    breadthDescription: 'Répartition selon la variation des prix sur 24 heures.',
    growth: 'Hausse',
    unchanged: 'Inchangé',
    decline: 'Baisse',
    gainers: 'Plus fortes hausses · 24 h',
    losers: 'Plus fortes baisses · 24 h',
    volumeLeaders: 'Volumes les plus élevés',
    noData: 'Données indisponibles',
    marketCondition: 'État du marché',
    bullish: 'Tendance positive',
    bearish: 'Tendance négative',
    neutral: 'Marché neutre',
    mixed: 'Marché contrasté',
    conditionText: 'Basé sur les variations de prix des dernières 24 heures.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Que se passe-t-il sur le marché ?',
    positiveInsight: 'La majorité des actifs disposant de données a progressé de plus de 0,1 % au cours des dernières 24 heures.',
    negativeInsight: 'La majorité des actifs disposant de données a reculé de plus de 0,1 % au cours des dernières 24 heures.',
    neutralInsight: 'Le marché ne montre pas de direction claire.',
    mixedInsight: 'La variation moyenne et l’équilibre entre actifs en hausse et en baisse indiquent des directions différentes.',
    strongMove: 'La variation moyenne du marché est nettement positive.',
    weakMove: 'La variation moyenne du marché est nettement négative.',
    mixedMove: 'La variation moyenne du marché est proche de zéro.',
    signals: 'Signaux du marché',
    signalGrowth: 'Hausse généralisée',
    signalGrowthText: 'La majorité des cryptomonnaies évolue positivement.',
    signalDecline: 'Baisse généralisée',
    signalDeclineText: 'La majorité des cryptomonnaies évolue négativement.',
    signalVolume: 'Activité élevée',
    signalVolumeText: 'Certains actifs affichent des volumes particulièrement élevés.',
    signalNone: 'Aucun signal significatif pour le moment.',
    bitcoin: 'Analyse de Bitcoin',
    btcPrice: 'Prix actuel',
    btcChange: 'Variation sur 24 heures',
    btcVolume: 'Volume sur 24 heures',
    btcUnavailable: 'Données Bitcoin indisponibles.',
    disclaimer: 'Analyse à titre informatif uniquement, sans conseil en investissement. Les conclusions automatiques ne sont pas des prévisions de prix.'
  },

  pt: {
    eyebrow: 'COINPILOT • ANÁLISE DE MERCADO',
    title: 'Inteligência de mercado',
    description: 'Análise do mercado com base em dados atuais.',
    live: 'Dados do mercado',
    loading: 'A carregar dados do mercado.',
    coinsAnalyzed: 'Moedas analisadas',
    loadedAssets: 'Ativos carregados',
    rising: 'Em alta nas últimas 24 horas',
    risingSub: 'Variação positiva',
    falling: 'Em queda nas últimas 24 horas',
    fallingSub: 'Variação negativa',
    average: 'Variação média',
    averageSub: 'Média dos dados disponíveis',
    breadth: 'Amplitude do mercado',
    breadthDescription: 'Distribuição pela variação de preço nas últimas 24 horas.',
    growth: 'Alta',
    unchanged: 'Sem alteração',
    decline: 'Queda',
    gainers: 'Maiores altas · 24 h',
    losers: 'Maiores quedas · 24 h',
    volumeLeaders: 'Maior volume de negociação',
    noData: 'Dados indisponíveis',
    marketCondition: 'Estado do mercado',
    bullish: 'Predomínio positivo',
    bearish: 'Predomínio negativo',
    neutral: 'Mercado neutro',
    mixed: 'Mercado misto',
    conditionText: 'Com base nas variações de preço das últimas 24 horas.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'O que está a acontecer no mercado',
    positiveInsight: 'A maioria dos ativos com dados disponíveis subiu mais de 0,1% nas últimas 24 horas.',
    negativeInsight: 'A maioria dos ativos com dados disponíveis caiu mais de 0,1% nas últimas 24 horas.',
    neutralInsight: 'O mercado não apresenta uma direção clara.',
    mixedInsight: 'A variação média e o equilíbrio entre ativos em alta e em queda apontam para direções diferentes.',
    strongMove: 'A variação média do mercado é significativamente positiva.',
    weakMove: 'A variação média do mercado é significativamente negativa.',
    mixedMove: 'A variação média do mercado está próxima de zero.',
    signals: 'Sinais do mercado',
    signalGrowth: 'Subida generalizada',
    signalGrowthText: 'A maioria das moedas apresenta evolução positiva.',
    signalDecline: 'Queda generalizada',
    signalDeclineText: 'A maioria das moedas apresenta evolução negativa.',
    signalVolume: 'Atividade elevada',
    signalVolumeText: 'Alguns ativos apresentam volumes particularmente elevados.',
    signalNone: 'Ainda não existem sinais significativos.',
    bitcoin: 'Análise do Bitcoin',
    btcPrice: 'Preço atual',
    btcChange: 'Variação em 24 horas',
    btcVolume: 'Volume em 24 horas',
    btcUnavailable: 'Dados do Bitcoin indisponíveis.',
    disclaimer: 'Análise apenas informativa, não constitui aconselhamento de investimento. As conclusões automáticas não são previsões de preços.'
  },

  tr: {
    eyebrow: 'COINPILOT • PİYASA ANALİZİ',
    title: 'Piyasa Analizi',
    description: 'Güncel piyasa verilerine dayalı analiz.',
    live: 'Piyasa verileri',
    loading: 'Piyasa verileri yükleniyor.',
    coinsAnalyzed: 'Analiz edilen coinler',
    loadedAssets: 'Yüklenen varlıklar',
    rising: 'Son 24 saatte yükselenler',
    risingSub: 'Pozitif değişim',
    falling: 'Son 24 saatte düşenler',
    fallingSub: 'Negatif değişim',
    average: 'Ortalama değişim',
    averageSub: 'Mevcut verilerin ortalaması',
    breadth: 'Piyasa genişliği',
    breadthDescription: 'Son 24 saatteki fiyat değişimlerine göre dağılım.',
    growth: 'Yükseliş',
    unchanged: 'Değişmedi',
    decline: 'Düşüş',
    gainers: 'En çok yükselenler · 24 sa',
    losers: 'En çok düşenler · 24 sa',
    volumeLeaders: 'En yüksek işlem hacmi',
    noData: 'Veriler şu anda kullanılamıyor',
    marketCondition: 'Piyasa durumu',
    bullish: 'Genel yükseliş',
    bearish: 'Genel düşüş',
    neutral: 'Nötr piyasa',
    mixed: 'Karma piyasa',
    conditionText: 'Son 24 saatlik fiyat değişimlerine dayanır.',
    insight: 'MARKET INSIGHT',
    insightTitle: 'Piyasada neler oluyor?',
    positiveInsight: "Verisi bulunan varlıkların çoğu son 24 saatte %0,1'den fazla yükseldi.",
    negativeInsight: "Verisi bulunan varlıkların çoğu son 24 saatte %0,1'den fazla düştü.",
    neutralInsight: 'Piyasada belirgin bir yön bulunmuyor.',
    mixedInsight: 'Ortalama fiyat değişimi ile yükselen ve düşen varlıkların dağılımı farklı yönlere işaret ediyor.',
    strongMove: 'Ortalama piyasa değişimi belirgin şekilde pozitif.',
    weakMove: 'Ortalama piyasa değişimi belirgin şekilde negatif.',
    mixedMove: 'Ortalama piyasa değişimi sıfıra yakın.',
    signals: 'Piyasa sinyalleri',
    signalGrowth: 'Genel yükseliş',
    signalGrowthText: 'Coinlerin çoğu pozitif hareket gösteriyor.',
    signalDecline: 'Genel düşüş',
    signalDeclineText: 'Coinlerin çoğu negatif hareket gösteriyor.',
    signalVolume: 'Yüksek işlem aktivitesi',
    signalVolumeText: 'Bazı varlıklarda özellikle yüksek işlem hacmi görülüyor.',
    signalNone: 'Henüz belirgin sinyal yok.',
    bitcoin: 'Bitcoin analizi',
    btcPrice: 'Güncel fiyat',
    btcChange: '24 saatlik değişim',
    btcVolume: '24 saatlik işlem hacmi',
    btcUnavailable: 'Bitcoin verileri şu anda kullanılamıyor.',
    disclaimer: 'Bu analiz yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir. Otomatik sonuçlar fiyat tahmini değildir.'
  }
}

const premiumGateCopy = {
  pl: {
    title: "Zaawansowana analityka Premium",
    description: "Uzyskaj dostęp do sygnałów rynkowych, zaawansowanych wskaźników i rankingów kryptowalut.",
    features: "Premium obejmuje sygnały rynkowe, pokrycie danych, siłę ruchu, koncentrację wolumenu i rankingi aktywów.",
    action: "Otwórz subskrypcję",
    checking: "Sprawdzanie statusu subskrypcji…",
  },
  cs: {
    title: "Pokročilá analytika Premium",
    description: "Získejte přístup k tržním signálům, pokročilým ukazatelům a žebříčkům kryptoměn.",
    features: "Premium zahrnuje tržní signály, pokrytí dat, sílu pohybu, koncentraci objemu a žebříčky aktiv.",
    action: "Otevřít předplatné",
    checking: "Kontroluje se stav předplatného…",
  },
  ro: {
    title: "Analiză Premium avansată",
    description: "Accesează semnale de piață, indicatori avansați și clasamente ale criptomonedelor.",
    features: "Premium include semnale de piață, acoperirea datelor, puterea mișcării, concentrarea volumului și clasamentele activelor.",
    action: "Deschide abonamentul",
    checking: "Se verifică starea abonamentului…",
  },
  it: {
    title: "Analisi Premium avanzata",
    description: "Accedi ai segnali di mercato, agli indicatori avanzati e alle classifiche delle criptovalute.",
    features: "Premium include segnali di mercato, copertura dei dati, forza del movimento, concentrazione dei volumi e classifiche degli asset.",
    action: "Apri abbonamento",
    checking: "Verifica dello stato dell'abbonamento…",
  },
  nl: {
    title: "Geavanceerde Premium-analyse",
    description: "Krijg toegang tot marktsignalen, geavanceerde statistieken en ranglijsten van cryptovaluta.",
    features: "Premium bevat marktsignalen, datadekking, bewegingskracht, volumeconcentratie en ranglijsten van activa.",
    action: "Abonnement openen",
    checking: "Abonnementsstatus controleren…",
  },
  el: {
    title: "Προηγμένη ανάλυση Premium",
    description: "Αποκτήστε πρόσβαση σε σήματα αγοράς, προηγμένες μετρήσεις και κατατάξεις κρυπτονομισμάτων.",
    features: "Το Premium περιλαμβάνει σήματα αγοράς, κάλυψη δεδομένων, ισχύ κίνησης, συγκέντρωση όγκου και κατατάξεις στοιχείων.",
    action: "Άνοιγμα συνδρομής",
    checking: "Έλεγχος κατάστασης συνδρομής…",
  },
  sk: {
    title: "Pokročilá analytika Premium",
    description: "Získajte prístup k trhovým signálom, pokročilým ukazovateľom a rebríčkom kryptomien.",
    features: "Premium zahŕňa trhové signály, pokrytie údajov, silu pohybu, koncentráciu objemu a rebríčky aktív.",
    action: "Otvoriť predplatné",
    checking: "Kontroluje sa stav predplatného…",
  },
  hu: {
    title: "Fejlett Premium-elemzés",
    description: "Férj hozzá a piaci jelzésekhez, a fejlett mutatókhoz és a kriptovaluta-ranglistákhoz.",
    features: "A Premium piaci jelzéseket, adatlefedettséget, mozgáserősséget, forgalomkoncentrációt és eszközranglistákat tartalmaz.",
    action: "Előfizetés megnyitása",
    checking: "Előfizetés állapotának ellenőrzése…",
  },
  hr: {
    title: "Napredna Premium analitika",
    description: "Pristupite tržišnim signalima, naprednim pokazateljima i rang-listama kriptovaluta.",
    features: "Premium uključuje tržišne signale, pokrivenost podataka, snagu kretanja, koncentraciju volumena i rang-liste sredstava.",
    action: "Otvori pretplatu",
    checking: "Provjera statusa pretplate…",
  },
  sl: {
    title: "Napredna analitika Premium",
    description: "Pridobite dostop do tržnih signalov, naprednih kazalnikov in lestvic kriptovalut.",
    features: "Premium vključuje tržne signale, pokritost podatkov, moč gibanja, koncentracijo obsega in lestvice sredstev.",
    action: "Odpri naročnino",
    checking: "Preverjanje stanja naročnine…",
  },
  bg: {
    title: "Разширена Premium аналитика",
    description: "Получете достъп до пазарни сигнали, разширени показатели и класации на криптовалути.",
    features: "Premium включва пазарни сигнали, покритие на данните, сила на движението, концентрация на обема и класации на активите.",
    action: "Отвори абонамента",
    checking: "Проверка на състоянието на абонамента…",
  },
  sv: {
    title: "Avancerad Premium-analys",
    description: "Få tillgång till marknadssignaler, avancerade mätvärden och kryptovalutarankningar.",
    features: "Premium innehåller marknadssignaler, datatäckning, rörelsestyrka, volymkoncentration och tillgångsrankningar.",
    action: "Öppna prenumeration",
    checking: "Kontrollerar prenumerationsstatus…",
  },
  da: {
    title: "Avanceret Premium-analyse",
    description: "Få adgang til markedssignaler, avancerede målinger og ranglister over kryptovalutaer.",
    features: "Premium omfatter markedssignaler, datadækning, bevægelsesstyrke, volumenkoncentration og aktivranglister.",
    action: "Åbn abonnement",
    checking: "Kontrollerer abonnementsstatus…",
  },
  no: {
    title: "Avansert Premium-analyse",
    description: "Få tilgang til markedssignaler, avanserte måltall og rangeringer av kryptovalutaer.",
    features: "Premium inkluderer markedssignaler, datadekning, bevegelsesstyrke, volumkonsentrasjon og aktivarangeringer.",
    action: "Åpne abonnement",
    checking: "Kontrollerer abonnementsstatus…",
  },
  fi: {
    title: "Premiumin edistynyt analytiikka",
    description: "Saat käyttöösi markkinasignaalit, edistyneet mittarit ja kryptovaluuttojen sijoitukset.",
    features: "Premium sisältää markkinasignaalit, tietojen kattavuuden, liikkeen voimakkuuden, volyymin keskittymisen ja omaisuuserien sijoitukset.",
    action: "Avaa tilaus",
    checking: "Tarkistetaan tilauksen tilaa…",
  },
  et: {
    title: "Premiumi täiustatud analüütika",
    description: "Kasuta turusignaale, täiustatud näitajaid ja krüptovaluutade järjestusi.",
    features: "Premium sisaldab turusignaale, andmete katvust, liikumise tugevust, kauplemismahu koondumist ja varade järjestusi.",
    action: "Ava tellimus",
    checking: "Tellimuse oleku kontrollimine…",
  },
  lv: {
    title: "Premium paplašinātā analītika",
    description: "Iegūstiet piekļuvi tirgus signāliem, paplašinātiem rādītājiem un kriptovalūtu reitingiem.",
    features: "Premium ietver tirgus signālus, datu pārklājumu, kustības spēku, apjoma koncentrāciju un aktīvu reitingus.",
    action: "Atvērt abonementu",
    checking: "Tiek pārbaudīts abonementa statuss…",
  },
  lt: {
    title: "Išplėstinė Premium analizė",
    description: "Gaukite prieigą prie rinkos signalų, išplėstinių rodiklių ir kriptovaliutų reitingų.",
    features: "Premium apima rinkos signalus, duomenų aprėptį, judėjimo stiprumą, apimties koncentraciją ir aktyvų reitingus.",
    action: "Atidaryti prenumeratą",
    checking: "Tikrinama prenumeratos būsena…",
  },
  ru: {
    title: 'Расширенная аналитика Premium',
    description: 'Получите доступ к рыночным сигналам, расширенным показателям и рейтингам криптовалют.',
    features: 'В Premium доступны: рыночные сигналы, покрытие данных, сила движения, концентрация объёмов и списки лидеров.',
    action: 'Открыть раздел Подписка',
    checking: 'Проверяем статус подписки…'
  },
  en: {
    title: 'Advanced Premium analytics',
    description: 'Unlock market signals, advanced metrics and cryptocurrency rankings.',
    features: 'Premium includes market signals, data coverage, move strength, volume concentration and asset rankings.',
    action: 'Open Subscription',
    checking: 'Checking subscription status…'
  },
  de: {
    title: 'Erweiterte Premium-Analyse',
    description: 'Erhalten Sie Zugriff auf Marktsignale, erweiterte Kennzahlen und Krypto-Rankings.',
    features: 'Premium umfasst Marktsignale, Datenabdeckung, Bewegungsstärke, Volumenkonzentration und Asset-Rankings.',
    action: 'Abonnement öffnen',
    checking: 'Abonnementstatus wird geprüft…'
  },
  uk: {
    title: 'Розширена аналітика Premium',
    description: 'Отримайте доступ до ринкових сигналів, розширених показників і рейтингів криптовалют.',
    features: 'У Premium доступні ринкові сигнали, покриття даних, сила руху, концентрація обсягів і списки лідерів.',
    action: 'Відкрити розділ Підписка',
    checking: 'Перевіряємо статус підписки…'
  },
  es: {
    title: 'Análisis avanzado Premium',
    description: 'Accede a señales del mercado, métricas avanzadas y clasificaciones de criptomonedas.',
    features: 'Premium incluye señales del mercado, cobertura de datos, fuerza del movimiento, concentración de volumen y rankings.',
    action: 'Abrir Suscripción',
    checking: 'Comprobando el estado de la suscripción…'
  },
  fr: {
    title: 'Analyse avancée Premium',
    description: 'Accédez aux signaux du marché, aux indicateurs avancés et aux classements des cryptomonnaies.',
    features: 'Premium comprend les signaux du marché, la couverture des données, la force du mouvement, la concentration des volumes et les classements.',
    action: 'Ouvrir Abonnement',
    checking: 'Vérification de l’abonnement…'
  },
  pt: {
    title: 'Análise avançada Premium',
    description: 'Aceda a sinais de mercado, métricas avançadas e classificações de criptomoedas.',
    features: 'O Premium inclui sinais de mercado, cobertura de dados, força do movimento, concentração de volume e rankings.',
    action: 'Abrir Subscrição',
    checking: 'A verificar o estado da subscrição…'
  },
  tr: {
    title: 'Gelişmiş Premium analizi',
    description: 'Piyasa sinyallerine, gelişmiş metriklere ve kripto para sıralamalarına erişin.',
    features: 'Premium; piyasa sinyalleri, veri kapsamı, hareket gücü, hacim yoğunlaşması ve varlık sıralamalarını içerir.',
    action: 'Aboneliği aç',
    checking: 'Abonelik durumu kontrol ediliyor…'
  }
}

const locales = {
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

const decodeHtmlEntities = value => String(value ?? '').replace(
  /&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,
  (match, entity) => {
    const named = {
      amp: '&',
      lt: '<',
      gt: '>',
      quot: '"',
      apos: "'",
      nbsp: '\u00a0'
    }

    if (entity[0] !== '#') return named[entity.toLowerCase()] ?? match

    const isHex = entity[1]?.toLowerCase() === 'x'
    const digits = entity.slice(isHex ? 2 : 1)
    const codePoint = Number.parseInt(digits, isHex ? 16 : 10)

    if (!Number.isFinite(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
      return match
    }

    try {
      return String.fromCodePoint(codePoint)
    } catch {
      return match
    }
  }
)

const analyticsCopy = {
  pl: {
    coverage: "Pokrycie danych",
    missing: "Brak danych",
    flatBand: "Prawie bez zmian (±0,1%)",
    momentum: "Siła ruchu",
    subdued: "Niska",
    moderate: "Umiarkowana",
    strong: "Wysoka",
    concentration: "Udział wolumenu TOP 5",
    concentrationText: "Pięć największych aktywów odpowiada za",
    signalFlat: "Mieszany ruch rynku",
    signalFlatText: "Większość zmian cen mieści się w wąskim przedziale wokół zera.",
    signalMixed: "Sprzeczne sygnały rynkowe",
    signalMixedText: "Średnia zmiana oraz proporcja aktywów rosnących i spadających wskazują różne kierunki.",
    signalCoverage: "Niepełne pokrycie danych",
    signalCoverageText: "Niektóre załadowane aktywa są pomijane przy obliczaniu kierunku rynku.",
    signalConcentration: "Koncentracja wolumenu",
    signalConcentrationText: "Znaczna część całkowitego wolumenu obrotu skupia się w kilku aktywach.",
    volumeMeasured: "Aktywa z danymi o wolumenie",
    marketBasedOn: "Udział obliczany jest tylko dla aktywów z dostępnymi danymi o zmianie ceny.",
  },
  cs: {
    coverage: "Pokrytí dat",
    missing: "Bez dat",
    flatBand: "Téměř beze změny (±0,1 %)",
    momentum: "Síla pohybu",
    subdued: "Nízká",
    moderate: "Střední",
    strong: "Vysoká",
    concentration: "Podíl objemu TOP 5",
    concentrationText: "Pět největších aktiv tvoří",
    signalFlat: "Smíšený pohyb trhu",
    signalFlatText: "Většina změn cen se pohybuje v úzkém rozmezí kolem nuly.",
    signalMixed: "Rozporuplné tržní signály",
    signalMixedText: "Průměrná změna a poměr rostoucích a klesajících aktiv ukazují různými směry.",
    signalCoverage: "Neúplné pokrytí dat",
    signalCoverageText: "Některá načtená aktiva jsou z výpočtu směru trhu vynechána.",
    signalConcentration: "Koncentrace objemu",
    signalConcentrationText: "Významná část celkového obchodního objemu je soustředěna v několika aktivech.",
    volumeMeasured: "Aktiva s údaji o objemu",
    marketBasedOn: "Podíl se počítá pouze z aktiv s dostupnými údaji o změně ceny.",
  },
  ro: {
    coverage: "Acoperirea datelor",
    missing: "Fără date",
    flatBand: "Aproape neschimbat (±0,1%)",
    momentum: "Puterea mișcării",
    subdued: "Scăzută",
    moderate: "Moderată",
    strong: "Ridicată",
    concentration: "Ponderea volumului TOP 5",
    concentrationText: "Cele mai mari cinci active reprezintă",
    signalFlat: "Mișcare mixtă a pieței",
    signalFlatText: "Majoritatea variațiilor de preț se află într-un interval restrâns în jurul valorii zero.",
    signalMixed: "Semnale de piață contradictorii",
    signalMixedText: "Variația medie și raportul dintre activele în creștere și cele în scădere indică direcții diferite.",
    signalCoverage: "Acoperire incompletă a datelor",
    signalCoverageText: "Unele active încărcate sunt excluse din calculul direcției pieței.",
    signalConcentration: "Concentrarea volumului",
    signalConcentrationText: "O parte semnificativă din volumul total de tranzacționare este concentrată în câteva active.",
    volumeMeasured: "Active cu date despre volum",
    marketBasedOn: "Ponderea este calculată numai pentru activele cu date disponibile despre variația prețului.",
  },
  it: {
    coverage: "Copertura dei dati",
    missing: "Dati non disponibili",
    flatBand: "Quasi invariato (±0,1%)",
    momentum: "Forza del movimento",
    subdued: "Bassa",
    moderate: "Moderata",
    strong: "Alta",
    concentration: "Quota di volume dei primi 5",
    concentrationText: "I cinque asset principali rappresentano",
    signalFlat: "Movimento di mercato misto",
    signalFlatText: "La maggior parte delle variazioni di prezzo è concentrata in un intervallo ristretto intorno allo zero.",
    signalMixed: "Segnali di mercato contrastanti",
    signalMixedText: "La variazione media e l'equilibrio tra asset in rialzo e in ribasso indicano direzioni diverse.",
    signalCoverage: "Copertura dei dati incompleta",
    signalCoverageText: "Alcuni asset caricati sono esclusi dal calcolo della direzione del mercato.",
    signalConcentration: "Concentrazione dei volumi",
    signalConcentrationText: "Una parte significativa del volume totale degli scambi è concentrata in pochi asset.",
    volumeMeasured: "Asset con dati sul volume",
    marketBasedOn: "La quota è calcolata solo sugli asset con dati disponibili sulla variazione del prezzo.",
  },
  nl: {
    coverage: "Datadekking",
    missing: "Geen gegevens",
    flatBand: "Vrijwel onveranderd (±0,1%)",
    momentum: "Bewegingskracht",
    subdued: "Laag",
    moderate: "Gemiddeld",
    strong: "Hoog",
    concentration: "Volumeaandeel top 5",
    concentrationText: "De vijf grootste activa zijn goed voor",
    signalFlat: "Gemengde marktbeweging",
    signalFlatText: "De meeste prijsveranderingen liggen binnen een smalle band rond nul.",
    signalMixed: "Tegenstrijdige marktsignalen",
    signalMixedText: "De gemiddelde verandering en de verhouding tussen stijgende en dalende activa wijzen in verschillende richtingen.",
    signalCoverage: "Onvolledige datadekking",
    signalCoverageText: "Sommige geladen activa worden niet meegenomen in de berekening van de marktrichting.",
    signalConcentration: "Volumeconcentratie",
    signalConcentrationText: "Een aanzienlijk deel van het totale handelsvolume is geconcentreerd in enkele activa.",
    volumeMeasured: "Activa met volumegegevens",
    marketBasedOn: "Het aandeel wordt alleen berekend op basis van activa met beschikbare prijsveranderingsgegevens.",
  },
  el: {
    coverage: "Κάλυψη δεδομένων",
    missing: "Χωρίς δεδομένα",
    flatBand: "Σχεδόν αμετάβλητο (±0,1%)",
    momentum: "Ισχύς κίνησης",
    subdued: "Χαμηλή",
    moderate: "Μέτρια",
    strong: "Υψηλή",
    concentration: "Μερίδιο όγκου των 5 κορυφαίων",
    concentrationText: "Τα πέντε μεγαλύτερα περιουσιακά στοιχεία αντιστοιχούν σε",
    signalFlat: "Μικτή κίνηση αγοράς",
    signalFlatText: "Οι περισσότερες μεταβολές τιμών βρίσκονται σε στενό εύρος γύρω από το μηδέν.",
    signalMixed: "Αντικρουόμενα σήματα αγοράς",
    signalMixedText: "Η μέση μεταβολή και η ισορροπία μεταξύ ανοδικών και πτωτικών στοιχείων δείχνουν διαφορετικές κατευθύνσεις.",
    signalCoverage: "Ελλιπής κάλυψη δεδομένων",
    signalCoverageText: "Ορισμένα φορτωμένα στοιχεία εξαιρούνται από τον υπολογισμό της κατεύθυνσης της αγοράς.",
    signalConcentration: "Συγκέντρωση όγκου",
    signalConcentrationText: "Σημαντικό μέρος του συνολικού όγκου συναλλαγών συγκεντρώνεται σε λίγα στοιχεία.",
    volumeMeasured: "Στοιχεία με δεδομένα όγκου",
    marketBasedOn: "Το μερίδιο υπολογίζεται μόνο από στοιχεία με διαθέσιμα δεδομένα μεταβολής τιμής.",
  },
  sk: {
    coverage: "Pokrytie údajov",
    missing: "Bez údajov",
    flatBand: "Takmer bez zmeny (±0,1 %)",
    momentum: "Sila pohybu",
    subdued: "Nízka",
    moderate: "Stredná",
    strong: "Vysoká",
    concentration: "Podiel objemu TOP 5",
    concentrationText: "Päť najväčších aktív predstavuje",
    signalFlat: "Zmiešaný pohyb trhu",
    signalFlatText: "Väčšina cenových zmien sa nachádza v úzkom pásme okolo nuly.",
    signalMixed: "Protichodné trhové signály",
    signalMixedText: "Priemerná zmena a pomer rastúcich a klesajúcich aktív ukazujú rôznymi smermi.",
    signalCoverage: "Neúplné pokrytie údajov",
    signalCoverageText: "Niektoré načítané aktíva sú vynechané z výpočtu smerovania trhu.",
    signalConcentration: "Koncentrácia objemu",
    signalConcentrationText: "Významná časť celkového objemu obchodovania je sústredená v niekoľkých aktívach.",
    volumeMeasured: "Aktíva s údajmi o objeme",
    marketBasedOn: "Podiel sa počíta iba z aktív s dostupnými údajmi o zmene ceny.",
  },
  hu: {
    coverage: "Adatlefedettség",
    missing: "Nincs adat",
    flatBand: "Szinte változatlan (±0,1%)",
    momentum: "Mozgás erőssége",
    subdued: "Alacsony",
    moderate: "Közepes",
    strong: "Magas",
    concentration: "A top 5 forgalmi részesedése",
    concentrationText: "Az öt legnagyobb eszköz részesedése",
    signalFlat: "Vegyes piaci mozgás",
    signalFlatText: "A legtöbb árfolyamváltozás a nulla körüli szűk tartományban található.",
    signalMixed: "Ellentmondásos piaci jelzések",
    signalMixedText: "Az átlagos változás és az emelkedő, illetve csökkenő eszközök aránya eltérő irányt jelez.",
    signalCoverage: "Hiányos adatlefedettség",
    signalCoverageText: "Néhány betöltött eszköz kimarad a piaci irány számításából.",
    signalConcentration: "Forgalomkoncentráció",
    signalConcentrationText: "A teljes kereskedési forgalom jelentős része néhány eszközre összpontosul.",
    volumeMeasured: "Forgalmi adattal rendelkező eszközök",
    marketBasedOn: "A részesedés számítása csak az elérhető árfolyamváltozási adattal rendelkező eszközökre terjed ki.",
  },
  hr: {
    coverage: "Pokrivenost podataka",
    missing: "Nema podataka",
    flatBand: "Gotovo bez promjene (±0,1 %)",
    momentum: "Snaga kretanja",
    subdued: "Niska",
    moderate: "Umjerena",
    strong: "Visoka",
    concentration: "Udio volumena TOP 5",
    concentrationText: "Pet najvećih sredstava čini",
    signalFlat: "Mješovito kretanje tržišta",
    signalFlatText: "Većina promjena cijena nalazi se u uskom rasponu oko nule.",
    signalMixed: "Proturječni tržišni signali",
    signalMixedText: "Prosječna promjena i omjer rastućih i padajućih sredstava upućuju na različite smjerove.",
    signalCoverage: "Nepotpuna pokrivenost podataka",
    signalCoverageText: "Neka učitana sredstva isključena su iz izračuna smjera tržišta.",
    signalConcentration: "Koncentracija volumena",
    signalConcentrationText: "Značajan dio ukupnog volumena trgovanja koncentriran je u nekoliko sredstava.",
    volumeMeasured: "Sredstva s podacima o volumenu",
    marketBasedOn: "Udio se izračunava samo za sredstva s dostupnim podacima o promjeni cijene.",
  },
  sl: {
    coverage: "Pokritost podatkov",
    missing: "Ni podatkov",
    flatBand: "Skoraj nespremenjeno (±0,1 %)",
    momentum: "Moč gibanja",
    subdued: "Nizka",
    moderate: "Zmerna",
    strong: "Visoka",
    concentration: "Delež obsega TOP 5",
    concentrationText: "Pet največjih sredstev predstavlja",
    signalFlat: "Mešano gibanje trga",
    signalFlatText: "Večina sprememb cen je v ozkem razponu okoli ničle.",
    signalMixed: "Nasprotujoči si tržni signali",
    signalMixedText: "Povprečna sprememba ter razmerje med rastočimi in padajočimi sredstvi kažeta v različni smeri.",
    signalCoverage: "Nepopolna pokritost podatkov",
    signalCoverageText: "Nekatera naložena sredstva so izključena iz izračuna smeri trga.",
    signalConcentration: "Koncentracija obsega",
    signalConcentrationText: "Pomemben del skupnega obsega trgovanja je skoncentriran v nekaj sredstvih.",
    volumeMeasured: "Sredstva s podatki o obsegu",
    marketBasedOn: "Delež se izračuna samo za sredstva z razpoložljivimi podatki o spremembi cene.",
  },
  bg: {
    coverage: "Покритие на данните",
    missing: "Няма данни",
    flatBand: "Почти без промяна (±0,1%)",
    momentum: "Сила на движението",
    subdued: "Ниска",
    moderate: "Умерена",
    strong: "Висока",
    concentration: "Дял на обема на топ 5",
    concentrationText: "Петте най-големи актива формират",
    signalFlat: "Смесено движение на пазара",
    signalFlatText: "Повечето ценови промени са в тесен диапазон около нулата.",
    signalMixed: "Противоречиви пазарни сигнали",
    signalMixedText: "Средната промяна и съотношението между покачващите се и спадащите активи сочат различни посоки.",
    signalCoverage: "Непълно покритие на данните",
    signalCoverageText: "Някои заредени активи са изключени от изчисляването на пазарната посока.",
    signalConcentration: "Концентрация на обема",
    signalConcentrationText: "Значителна част от общия търговски обем е концентрирана в няколко актива.",
    volumeMeasured: "Активи с данни за обема",
    marketBasedOn: "Делът се изчислява само за активи с налични данни за промяната на цената.",
  },
  sv: {
    coverage: "Datatäckning",
    missing: "Inga data",
    flatBand: "Nästan oförändrat (±0,1 %)",
    momentum: "Rörelsestyrka",
    subdued: "Låg",
    moderate: "Måttlig",
    strong: "Hög",
    concentration: "Topp 5:s volymandel",
    concentrationText: "De fem största tillgångarna står för",
    signalFlat: "Blandad marknadsrörelse",
    signalFlatText: "De flesta prisförändringar ligger inom ett smalt intervall runt noll.",
    signalMixed: "Motstridiga marknadssignaler",
    signalMixedText: "Genomsnittlig förändring och balansen mellan stigande och fallande tillgångar pekar åt olika håll.",
    signalCoverage: "Ofullständig datatäckning",
    signalCoverageText: "Vissa inlästa tillgångar ingår inte i beräkningen av marknadsriktningen.",
    signalConcentration: "Volymkoncentration",
    signalConcentrationText: "En betydande del av den totala handelsvolymen är koncentrerad till några få tillgångar.",
    volumeMeasured: "Tillgångar med volymdata",
    marketBasedOn: "Andelen beräknas endast utifrån tillgångar med tillgängliga prisförändringsdata.",
  },
  da: {
    coverage: "Datadækning",
    missing: "Ingen data",
    flatBand: "Næsten uændret (±0,1 %)",
    momentum: "Bevægelsens styrke",
    subdued: "Lav",
    moderate: "Moderat",
    strong: "Høj",
    concentration: "Top 5's volumenandel",
    concentrationText: "De fem største aktiver står for",
    signalFlat: "Blandet markedsbevægelse",
    signalFlatText: "De fleste prisændringer ligger i et snævert interval omkring nul.",
    signalMixed: "Modstridende markedssignaler",
    signalMixedText: "Den gennemsnitlige ændring og balancen mellem stigende og faldende aktiver peger i forskellige retninger.",
    signalCoverage: "Ufuldstændig datadækning",
    signalCoverageText: "Nogle indlæste aktiver er udeladt fra beregningen af markedsretningen.",
    signalConcentration: "Volumenkoncentration",
    signalConcentrationText: "En betydelig del af den samlede handelsvolumen er koncentreret i få aktiver.",
    volumeMeasured: "Aktiver med volumenoplysninger",
    marketBasedOn: "Andelen beregnes kun ud fra aktiver med tilgængelige prisændringsdata.",
  },
  no: {
    coverage: "Datadekning",
    missing: "Ingen data",
    flatBand: "Nesten uendret (±0,1 %)",
    momentum: "Bevegelsesstyrke",
    subdued: "Lav",
    moderate: "Moderat",
    strong: "Høy",
    concentration: "Topp 5s volumandel",
    concentrationText: "De fem største aktivaene står for",
    signalFlat: "Blandet markedsbevegelse",
    signalFlatText: "De fleste prisendringene ligger i et smalt område rundt null.",
    signalMixed: "Motstridende markedssignaler",
    signalMixedText: "Gjennomsnittlig endring og balansen mellom stigende og fallende aktiva peker i ulike retninger.",
    signalCoverage: "Ufullstendig datadekning",
    signalCoverageText: "Noen innlastede aktiva er utelatt fra beregningen av markedsretningen.",
    signalConcentration: "Volumkonsentrasjon",
    signalConcentrationText: "En betydelig del av det totale handelsvolumet er konsentrert i noen få aktiva.",
    volumeMeasured: "Aktiva med volumdata",
    marketBasedOn: "Andelen beregnes bare ut fra aktiva med tilgjengelige prisendringsdata.",
  },
  fi: {
    coverage: "Tietojen kattavuus",
    missing: "Ei tietoja",
    flatBand: "Lähes muuttumaton (±0,1 %)",
    momentum: "Liikkeen voimakkuus",
    subdued: "Matala",
    moderate: "Kohtalainen",
    strong: "Korkea",
    concentration: "Viiden suurimman volyymiosuus",
    concentrationText: "Viiden suurimman omaisuuserän osuus on",
    signalFlat: "Sekalainen markkinaliike",
    signalFlatText: "Useimmat hinnanmuutokset sijoittuvat kapealle nollan ympärillä olevalle alueelle.",
    signalMixed: "Ristiriitaiset markkinasignaalit",
    signalMixedText: "Keskimääräinen muutos sekä nousevien ja laskevien omaisuuserien suhde osoittavat eri suuntiin.",
    signalCoverage: "Puutteellinen tietojen kattavuus",
    signalCoverageText: "Osa ladatuista omaisuuseristä jätetään markkinasuunnan laskennan ulkopuolelle.",
    signalConcentration: "Volyymin keskittyminen",
    signalConcentrationText: "Merkittävä osa kaupankäynnin kokonaisvolyymista keskittyy muutamaan omaisuuserään.",
    volumeMeasured: "Omaisuuserät, joilla on volyymitietoja",
    marketBasedOn: "Osuus lasketaan vain omaisuuseristä, joista on saatavilla hintamuutostiedot.",
  },
  et: {
    coverage: "Andmete katvus",
    missing: "Andmed puuduvad",
    flatBand: "Peaaegu muutumatu (±0,1%)",
    momentum: "Liikumise tugevus",
    subdued: "Madal",
    moderate: "Mõõdukas",
    strong: "Kõrge",
    concentration: "Viie suurima mahuosa",
    concentrationText: "Viis suurimat vara moodustavad",
    signalFlat: "Segane turuliikumine",
    signalFlatText: "Enamik hinnamuutusi jääb kitsasse nulli ümbruse vahemikku.",
    signalMixed: "Vastuolulised turusignaalid",
    signalMixedText: "Keskmine muutus ning tõusvate ja langevate varade osakaal näitavad eri suundi.",
    signalCoverage: "Andmete osaline katvus",
    signalCoverageText: "Mõned laaditud varad jäetakse turusuuna arvutustest välja.",
    signalConcentration: "Kauplemismahu koondumine",
    signalConcentrationText: "Märkimisväärne osa kogu kauplemismahust koondub vähestesse varadesse.",
    volumeMeasured: "Mahuteabega varad",
    marketBasedOn: "Osakaal arvutatakse ainult nende varade põhjal, mille hinnamuutuse andmed on saadaval.",
  },
  lv: {
    coverage: "Datu pārklājums",
    missing: "Nav datu",
    flatBand: "Gandrīz bez izmaiņām (±0,1 %)",
    momentum: "Kustības spēks",
    subdued: "Zems",
    moderate: "Mērens",
    strong: "Augsts",
    concentration: "Top 5 apjoma daļa",
    concentrationText: "Pieci lielākie aktīvi veido",
    signalFlat: "Jaukta tirgus kustība",
    signalFlatText: "Lielākā daļa cenu izmaiņu atrodas šaurā diapazonā ap nulli.",
    signalMixed: "Pretrunīgi tirgus signāli",
    signalMixedText: "Vidējās izmaiņas un augošo un krītošo aktīvu attiecība norāda uz dažādiem virzieniem.",
    signalCoverage: "Nepilnīgs datu pārklājums",
    signalCoverageText: "Daļa ielādēto aktīvu netiek iekļauta tirgus virziena aprēķinos.",
    signalConcentration: "Tirdzniecības apjoma koncentrācija",
    signalConcentrationText: "Būtiska kopējā tirdzniecības apjoma daļa koncentrēta dažos aktīvos.",
    volumeMeasured: "Aktīvi ar apjoma datiem",
    marketBasedOn: "Daļa tiek aprēķināta tikai tiem aktīviem, kuriem pieejamas cenu izmaiņu ziņas.",
  },
  lt: {
    coverage: "Duomenų aprėptis",
    missing: "Duomenų nėra",
    flatBand: "Beveik nepakitę (±0,1 %)",
    momentum: "Pokyčio stiprumas",
    subdued: "Žemas",
    moderate: "Vidutinis",
    strong: "Aukštas",
    concentration: "5 didžiausiųjų apimties dalis",
    concentrationText: "Penki didžiausi aktyvai sudaro",
    signalFlat: "Mišrus rinkos judėjimas",
    signalFlatText: "Dauguma kainų pokyčių telkiasi siaurame intervale aplink nulį.",
    signalMixed: "Prieštaringi rinkos signalai",
    signalMixedText: "Vidutinis pokytis ir kylančių bei krentančių aktyvų santykis rodo skirtingas kryptis.",
    signalCoverage: "Nepakankama duomenų aprėptis",
    signalCoverageText: "Kai kurie įkelti aktyvai neįtraukiami į rinkos krypties skaičiavimus.",
    signalConcentration: "Prekybos apimties koncentracija",
    signalConcentrationText: "Didelė bendros prekybos apimties dalis sutelkta keliuose aktyvuose.",
    volumeMeasured: "Aktyvai su apimties duomenimis",
    marketBasedOn: "Dalis apskaičiuojama tik pagal aktyvus, kurių kainų pokyčio duomenys prieinami.",
  },
  ru: {
    coverage: 'Покрытие данных',
    missing: 'Без данных',
    flatBand: 'Почти без изменений (±0,1%)',
    momentum: 'Сила движения',
    subdued: 'Слабая',
    moderate: 'Умеренная',
    strong: 'Сильная',
    concentration: 'Доля топ-5 по объёму',
    concentrationText: 'Пять крупнейших активов формируют',
    signalFlat: 'Смешанная динамика',
    signalFlatText: 'Большинство изменений находится в узком диапазоне около нуля.',
    signalMixed: 'Противоречивые рыночные сигналы',
    signalMixedText: 'Среднее изменение и распределение растущих и падающих активов указывают на разные направления.',
    signalCoverage: 'Неполное покрытие данных',
    signalCoverageText: 'Часть загруженных активов исключена из расчётов направления рынка.',
    signalConcentration: 'Концентрация объёма',
    signalConcentrationText: 'Значительная часть общего торгового объёма сосредоточена в нескольких активах.',
    volumeMeasured: 'Активов с данными об объёме',
    marketBasedOn: 'Доля рассчитана только по активам с доступным изменением цены.'
  },
  en: {
    coverage: 'Data coverage',
    missing: 'No data',
    flatBand: 'Near unchanged (±0.1%)',
    momentum: 'Move strength',
    subdued: 'Low',
    moderate: 'Moderate',
    strong: 'High',
    concentration: 'Top-5 volume share',
    concentrationText: 'The five largest assets account for',
    signalFlat: 'Mixed market movement',
    signalFlatText: 'Most price changes are clustered in a narrow range around zero.',
    signalMixed: 'Conflicting market signals',
    signalMixedText: 'The average change and the balance of rising and falling assets point in different directions.',
    signalCoverage: 'Incomplete data coverage',
    signalCoverageText: 'Some loaded assets are excluded from market-direction calculations.',
    signalConcentration: 'Volume concentration',
    signalConcentrationText: 'A significant share of total trading volume is concentrated in a few assets.',
    volumeMeasured: 'Assets with volume data',
    marketBasedOn: 'Share is calculated only from assets with available price-change data.'
  },
  de: {
    coverage: 'Datenabdeckung',
    missing: 'Keine Daten',
    flatBand: 'Nahezu unverändert (±0,1%)',
    momentum: 'Bewegungsstärke',
    subdued: 'Gering',
    moderate: 'Mittel',
    strong: 'Stark',
    concentration: 'Volumenanteil der Top 5',
    concentrationText: 'Die fünf größten Assets machen aus',
    signalFlat: 'Gemischte Marktbewegung',
    signalFlatText: 'Die meisten Preisänderungen liegen nahe null.',
    signalMixed: 'Widersprüchliche Marktsignale',
    signalMixedText: 'Die durchschnittliche Veränderung und das Verhältnis steigender und fallender Assets weisen in unterschiedliche Richtungen.',
    signalCoverage: 'Unvollständige Daten',
    signalCoverageText: 'Einige geladene Assets werden bei der Marktrichtungsberechnung ausgeschlossen.',
    signalConcentration: 'Volumenkonzentration',
    signalConcentrationText: 'Ein erheblicher Teil des Handelsvolumens entfällt auf wenige Assets.',
    volumeMeasured: 'Assets mit Volumendaten',
    marketBasedOn: 'Der Anteil basiert nur auf Assets mit verfügbaren Kursänderungen.'
  },
  uk: {
    coverage: 'Покриття даних',
    missing: 'Без даних',
    flatBand: 'Майже без змін (±0,1%)',
    momentum: 'Сила руху',
    subdued: 'Слабка',
    moderate: 'Помірна',
    strong: 'Сильна',
    concentration: 'Частка топ-5 за обсягом',
    concentrationText: 'П’ять найбільших активів формують',
    signalFlat: 'Змішана динаміка',
    signalFlatText: 'Більшість змін перебуває у вузькому діапазоні біля нуля.',
    signalMixed: 'Суперечливі ринкові сигнали',
    signalMixedText: 'Середня зміна та співвідношення активів, що зростають і падають, вказують на різні напрямки.',
    signalCoverage: 'Неповне покриття даних',
    signalCoverageText: 'Частину завантажених активів виключено з розрахунку напрямку ринку.',
    signalConcentration: 'Концентрація обсягу',
    signalConcentrationText: 'Значна частина загального обсягу торгів зосереджена в кількох активах.',
    volumeMeasured: 'Активів із даними про обсяг',
    marketBasedOn: 'Частка розрахована лише за активами з доступною зміною ціни.'
  },
  es: {
    coverage: 'Cobertura de datos',
    missing: 'Sin datos',
    flatBand: 'Casi sin cambios (±0,1%)',
    momentum: 'Fuerza del movimiento',
    subdued: 'Baja',
    moderate: 'Moderada',
    strong: 'Alta',
    concentration: 'Cuota de volumen de los 5 principales',
    concentrationText: 'Los cinco activos principales representan',
    signalFlat: 'Movimiento mixto',
    signalFlatText: 'La mayoría de los cambios se concentra cerca de cero.',
    signalMixed: 'Señales de mercado contradictorias',
    signalMixedText: 'El cambio medio y el equilibrio entre activos al alza y a la baja apuntan en direcciones distintas.',
    signalCoverage: 'Cobertura de datos incompleta',
    signalCoverageText: 'Algunos activos cargados se excluyen del cálculo de la dirección del mercado.',
    signalConcentration: 'Concentración del volumen',
    signalConcentrationText: 'Una parte importante del volumen total se concentra en pocos activos.',
    volumeMeasured: 'Activos con datos de volumen',
    marketBasedOn: 'La cuota se calcula solo con activos que tienen datos de cambio de precio.'
  },
  fr: {
    coverage: 'Couverture des données',
    missing: 'Sans données',
    flatBand: 'Presque inchangé (±0,1%)',
    momentum: 'Force du mouvement',
    subdued: 'Faible',
    moderate: 'Modérée',
    strong: 'Forte',
    concentration: 'Part de volume du top 5',
    concentrationText: 'Les cinq principaux actifs représentent',
    signalFlat: 'Mouvement de marché mitigé',
    signalFlatText: 'La plupart des variations restent proches de zéro.',
    signalMixed: 'Signaux de marché contradictoires',
    signalMixedText: 'La variation moyenne et l’équilibre entre actifs en hausse et en baisse indiquent des directions différentes.',
    signalCoverage: 'Couverture incomplète',
    signalCoverageText: 'Certains actifs chargés sont exclus du calcul de la direction du marché.',
    signalConcentration: 'Concentration des volumes',
    signalConcentrationText: 'Une part importante du volume total est concentrée sur quelques actifs.',
    volumeMeasured: 'Actifs avec données de volume',
    marketBasedOn: 'La part est calculée uniquement sur les actifs avec une variation disponible.'
  },
  pt: {
    coverage: 'Cobertura de dados',
    missing: 'Sem dados',
    flatBand: 'Quase sem alteração (±0,1%)',
    momentum: 'Força do movimento',
    subdued: 'Baixa',
    moderate: 'Moderada',
    strong: 'Forte',
    concentration: 'Quota de volume dos 5 maiores',
    concentrationText: 'Os cinco maiores ativos representam',
    signalFlat: 'Movimento misto',
    signalFlatText: 'A maioria das variações está concentrada perto de zero.',
    signalMixed: 'Sinais de mercado contraditórios',
    signalMixedText: 'A variação média e o equilíbrio entre ativos em alta e em queda apontam para direções diferentes.',
    signalCoverage: 'Cobertura de dados incompleta',
    signalCoverageText: 'Alguns ativos carregados são excluídos do cálculo da direção do mercado.',
    signalConcentration: 'Concentração de volume',
    signalConcentrationText: 'Uma parte significativa do volume total está concentrada em poucos ativos.',
    volumeMeasured: 'Ativos com dados de volume',
    marketBasedOn: 'A quota é calculada apenas com ativos que têm variação de preço disponível.'
  },
  tr: {
    coverage: 'Veri kapsamı',
    missing: 'Veri yok',
    flatBand: 'Neredeyse değişmedi (±%0,1)',
    momentum: 'Hareket gücü',
    subdued: 'Düşük',
    moderate: 'Orta',
    strong: 'Yüksek',
    concentration: 'İlk 5 hacim payı',
    concentrationText: 'En büyük beş varlık toplamın',
    signalFlat: 'Karışık piyasa hareketi',
    signalFlatText: 'Fiyat değişimlerinin çoğu sıfıra yakın dar bir aralıkta.',
    signalMixed: 'Çelişkili piyasa sinyalleri',
    signalMixedText: 'Ortalama değişim ile yükselen ve düşen varlıkların dağılımı farklı yönlere işaret ediyor.',
    signalCoverage: 'Eksik veri kapsamı',
    signalCoverageText: 'Yüklenen bazı varlıklar piyasa yönü hesaplamasına dahil edilmez.',
    signalConcentration: 'Hacim yoğunlaşması',
    signalConcentrationText: 'Toplam işlem hacminin önemli bir bölümü birkaç varlıkta yoğunlaşmıştır.',
    volumeMeasured: 'Hacim verisi olan varlıklar',
    marketBasedOn: 'Pay yalnızca fiyat değişimi verisi bulunan varlıklara göre hesaplanır.'
  }
}

const decodeTranslationObject = source => Object.fromEntries(
  Object.entries(source).map(([key, value]) => [
    key,
    typeof value === 'string' ? decodeHtmlEntities(value) : value
  ])
)

const CoinList = ({
  title,
  items,
  type,
  t,
  money,
  price,
  percent,
  changeClass
}) => (
  <section className="intel-card">
    <h2>{title}</h2>

    {items.length === 0 ? (
      <p className="intel-muted">{t.noData}</p>
    ) : (
      <div className="intel-list">
        {items.map(coin => (
          <div className="intel-coin" key={coin.id}>
            <div className="intel-coin-name">
              {coin.image && (
                <img
                  src={coin.image}
                  alt=""
                  loading="lazy"
                />
              )}

              <div>
                <strong>{decodeHtmlEntities(coin.name)}</strong>
                <span>{decodeHtmlEntities(coin.symbol).toUpperCase()}</span>
              </div>
            </div>

            <div className="intel-coin-value">
              {type === 'volume' ? (
                <strong>{money(coin.total_volume)}</strong>
              ) : (
                <>
                  <strong>{price(coin.current_price)}</strong>
                  <span className={changeClass(
                    coin.price_change_percentage_24h
                  )}>
                    {percent(coin.price_change_percentage_24h)}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
)

const PremiumGate = ({ gate, onNavigate }) => (
  <section
    className="intel-card intel-premium-gate"
    style={{
      border: '1px solid rgba(0, 245, 138, 0.28)',
      background: 'linear-gradient(135deg, rgba(0, 245, 138, 0.08), rgba(10, 20, 15, 0.7))',
      padding: '24px',
      marginTop: '20px'
    }}
  >
    <span className="intel-eyebrow">COINPILOT PREMIUM</span>
    <h2>{gate.title}</h2>
    <p>{gate.description}</p>
    <p className="intel-insight-secondary">{gate.features}</p>

    <button
      type="button"
      onClick={() => onNavigate('subscription')}
      style={{
        background: 'rgba(0, 245, 138, 0.12)',
        border: '1px solid rgba(0, 245, 138, 0.4)',
        color: '#00f58a',
        fontWeight: 600,
        padding: '12px 18px',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '12px'
      }}
    >
      {gate.action} →
    </button>
  </section>
)
export default function Intelligence({
  coins = [],
  currency = 'eur',
  language = 'ru',
  isPremium = false,
  subscriptionChecking = false,
  onNavigate = () => {}
}) {
  const t = decodeTranslationObject(translations[language] || translations.en)
  const a = decodeTranslationObject(analyticsCopy[language] || analyticsCopy.en)
  const gate = decodeTranslationObject(premiumGateCopy[language] || premiumGateCopy.en)
  const locale = locales[language] || 'en-US'

  const validCoins = Array.isArray(coins)
    ? coins.filter(coin =>
        coin &&
        coin.current_price !== null &&
        coin.current_price !== undefined &&
        Number.isFinite(Number(coin.current_price))
      )
    : []

  const coinsWithChange = validCoins.filter(coin =>
    coin.price_change_percentage_24h !== null &&
    coin.price_change_percentage_24h !== undefined &&
    Number.isFinite(Number(coin.price_change_percentage_24h))
  )

  const missingChangeData = Math.max(0, validCoins.length - coinsWithChange.length)
  const dataCoverage = validCoins.length ? coinsWithChange.length / validCoins.length : 0
  const flatThreshold = 0.1

  const positive = coinsWithChange.filter(
    coin => Number(coin.price_change_percentage_24h) > flatThreshold
  ).length

  const negative = coinsWithChange.filter(
    coin => Number(coin.price_change_percentage_24h) < -flatThreshold
  ).length

  const unchanged = coinsWithChange.length - positive - negative

  const averageChange = coinsWithChange.length
    ? coinsWithChange.reduce(
        (sum, coin) => sum + Number(coin.price_change_percentage_24h),
        0
      ) / coinsWithChange.length
    : null

  const averageAbsoluteChange = coinsWithChange.length
    ? coinsWithChange.reduce(
        (sum, coin) => sum + Math.abs(Number(coin.price_change_percentage_24h)),
        0
      ) / coinsWithChange.length
    : 0

  const positiveShare = coinsWithChange.length ? positive / coinsWithChange.length : 0
  const negativeShare = coinsWithChange.length ? negative / coinsWithChange.length : 0
  const unchangedShare = coinsWithChange.length ? unchanged / coinsWithChange.length : 0

  const breadthDifference = coinsWithChange.length
    ? Math.abs(positive - negative) / coinsWithChange.length
    : 0

  const breadthDirection = breadthDifference <= 0.05
    ? 'balanced'
    : positive > negative
      ? 'bullish'
      : 'bearish'

  const averageDirection = averageChange === null || Math.abs(averageChange) <= 0.25
    ? 'neutral'
    : averageChange > 0
      ? 'bullish'
      : 'bearish'

  const marketState = !coinsWithChange.length
    ? 'neutral'
    : averageDirection === 'neutral'
      ? breadthDirection === 'balanced' ? 'neutral' : 'mixed'
      : breadthDirection === 'balanced' || breadthDirection === averageDirection
        ? averageDirection
        : 'mixed'

  const marketLabel = {
    bullish: t.bullish,
    bearish: t.bearish,
    neutral: t.neutral,
    mixed: t.mixed
  }[marketState]

  const marketInsight = {
    bullish: t.positiveInsight,
    bearish: t.negativeInsight,
    neutral: t.neutralInsight,
    mixed: t.mixedInsight
  }[marketState]

  const movementStrength = averageAbsoluteChange >= 5
    ? a.strong
    : averageAbsoluteChange >= 2
      ? a.moderate
      : a.subdued

  const gainers = [...coinsWithChange]
    .sort((a, b) =>
      Number(b.price_change_percentage_24h) -
      Number(a.price_change_percentage_24h)
    )
    .slice(0, 5)

  const losers = [...coinsWithChange]
    .sort((a, b) =>
      Number(a.price_change_percentage_24h) -
      Number(b.price_change_percentage_24h)
    )
    .slice(0, 5)

  const volumeLeaders = [...validCoins]
    .sort((a, b) =>
      (Number(b.total_volume) || 0) -
      (Number(a.total_volume) || 0)
    )
    .slice(0, 5)

  const bitcoin = validCoins.find(
    coin => coin.id === 'bitcoin' || coin.symbol?.toLowerCase() === 'btc'
  )

  const money = value => {
    const number = Number(value)

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumFractionDigits: 2,
      notation: 'compact'
    }).format(Number.isFinite(number) ? number : 0)
  }

  const price = value => {
    const number = Number(value)

    if (!Number.isFinite(number)) return '—'

    if (number === 0) {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
        maximumFractionDigits: 2
      }).format(0)
    }

    if (Math.abs(number) >= 1) {
      return money(number)
    }

    const fractionDigits = Math.min(
      14,
      Math.max(2, Math.ceil(-Math.log10(Math.abs(number))) + 4)
    )

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: fractionDigits,
      notation: 'standard'
    }).format(number)
  }

  const percent = value => {
    const number = Number(value)
    if (!Number.isFinite(number)) return '—'
    return new Intl.NumberFormat(locale, {
      style: 'percent',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      signDisplay: 'exceptZero'
    }).format(number / 100)
  }

  const plainPercent = (ratio, digits = 1) => new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(ratio)

  const changeClass = value =>
    Number(value) > 0
      ? 'positive'
      : Number(value) < 0
        ? 'negative'
        : ''

  const volumeCoins = validCoins.filter(coin =>
    Number.isFinite(Number(coin.total_volume)) && Number(coin.total_volume) > 0
  )

  const totalVolume = volumeCoins.reduce(
    (sum, coin) => sum + Number(coin.total_volume), 0
  )

  const averageVolume = volumeCoins.length ? totalVolume / volumeCoins.length : 0

  const highVolumeCoins = averageVolume > 0
    ? volumeCoins.filter(coin => Number(coin.total_volume) > averageVolume * 3)
    : []

  const topFiveVolume = [...volumeCoins]
    .sort((a, b) => Number(b.total_volume) - Number(a.total_volume))
    .slice(0, 5)
    .reduce((sum, coin) => sum + Number(coin.total_volume), 0)

  const topFiveVolumeShare = totalVolume > 0 ? topFiveVolume / totalVolume : 0

  const signals = []

  if (marketState === 'bullish') {
    signals.push({
      type: 'positive',
      title: t.signalGrowth,
      description: t.signalGrowthText
    })
  } else if (marketState === 'bearish') {
    signals.push({
      type: 'negative',
      title: t.signalDecline,
      description: t.signalDeclineText
    })
  } else if (marketState === 'mixed') {
    signals.push({
      type: 'neutral',
      title: a.signalMixed,
      description: a.signalMixedText
    })
  } else if (coinsWithChange.length) {
    signals.push({
      type: 'neutral',
      title: a.signalFlat,
      description: a.signalFlatText
    })
  }

  if (highVolumeCoins.length > 0) {
    signals.push({
      type: 'neutral',
      title: t.signalVolume,
      description: t.signalVolumeText
    })
  }

  if (missingChangeData > 0) {
    signals.push({
      type: 'neutral',
      title: a.signalCoverage,
      description: a.signalCoverageText
    })
  }

  if (topFiveVolumeShare >= 0.5) {
    signals.push({
      type: 'neutral',
      title: a.signalConcentration,
      description: a.signalConcentrationText
    })
  }


  return (
    <main className="intelligence-page">
      <div className="intel-heading">
        <div>
          <span className="intel-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </div>

        <div className="intel-live">
          <span />
          {t.live}
        </div>
      </div>

      {validCoins.length === 0 ? (
        <div className="intel-empty">{t.loading}</div>
      ) : (
        <>
          <section className="intel-market-state">
            <div>
              <span className="intel-eyebrow">{t.marketCondition}</span>
              <h2 className={`intel-state-${marketState}`}>
                {marketLabel}
              </h2>
              <p>{t.conditionText}</p>
            </div>

            <div className={`intel-state-indicator intel-state-indicator-${marketState}`}>
              {percent(averageChange)}
            </div>
          </section>

          <div className="intel-stats">
            <div className="intel-stat">
              <span>{t.coinsAnalyzed}</span>
              <strong>{validCoins.length}</strong>
              <small>{t.loadedAssets}</small>
            </div>

            <div className="intel-stat">
              <span>{t.rising}</span>
              <strong className="positive">{positive}</strong>
              <small>{t.risingSub}</small>
            </div>

            <div className="intel-stat">
              <span>{t.falling}</span>
              <strong className="negative">{negative}</strong>
              <small>{t.fallingSub}</small>
            </div>

            <div className="intel-stat">
              <span>{t.average}</span>
              <strong className={changeClass(averageChange)}>
                {percent(averageChange)}
              </strong>
              <small>{t.averageSub}</small>
            </div>
          </div>

          <section className="intel-card intel-insight">
            <span className="intel-eyebrow">{t.insight}</span>
            <h2>{t.insightTitle}</h2>
            <p>{marketInsight}</p>
            <p className="intel-insight-secondary">
              {averageChange === null
                ? t.noData
                : averageChange > 0.25
                  ? t.strongMove
                  : averageChange < -0.25
                    ? t.weakMove
                    : t.mixedMove}
            </p>

            {isPremium && (
              <div className="intel-insight-secondary">
                <p>
                  {a.coverage}: {plainPercent(dataCoverage)} · {coinsWithChange.length} / {validCoins.length}
                </p>
                <p>
                  {a.momentum}: {movementStrength} · {plainPercent(averageAbsoluteChange / 100, 2)}
                </p>
                <p>
                  {a.concentration}: {plainPercent(topFiveVolumeShare)} · {money(topFiveVolume)}
                </p>
              </div>
            )}
          </section>

          {isPremium ? (
            <section className="intel-card">
              <h2>{t.signals}</h2>

              {signals.length === 0 ? (
                <p className="intel-muted">{t.signalNone}</p>
              ) : (
                <div className="intel-signals">
                  {signals.map((signal, index) => (
                    <div className={`intel-signal intel-signal-${signal.type}`} key={index}>
                      <span className="intel-signal-dot" />
                      <div>
                        <strong>{signal.title}</strong>
                        <p>{signal.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : !subscriptionChecking ? (
            <PremiumGate gate={gate} onNavigate={onNavigate} />
          ) : (
            <section className="intel-card">
              <p className="intel-muted">{gate.checking}</p>
            </section>
          )}

          <section className="intel-card intel-bitcoin">
            <h2>{t.bitcoin}</h2>

            {bitcoin ? (
              <div className="intel-btc-grid">
                <div className="intel-btc-main">
                  {bitcoin.image && (
                    <img src={bitcoin.image} alt="Bitcoin" />
                  )}
                  <div>
                    <strong>{decodeHtmlEntities(bitcoin.name)}</strong>
                    <span>{decodeHtmlEntities(bitcoin.symbol).toUpperCase()}</span>
                  </div>
                </div>

                <div className="intel-btc-metric">
                  <span>{t.btcPrice}</span>
                  <strong>{price(bitcoin.current_price)}</strong>
                </div>

                <div className="intel-btc-metric">
                  <span>{t.btcChange}</span>
                  <strong className={changeClass(bitcoin.price_change_percentage_24h)}>
                    {percent(bitcoin.price_change_percentage_24h)}
                  </strong>
                </div>

                <div className="intel-btc-metric">
                  <span>{t.btcVolume}</span>
                  <strong>{money(bitcoin.total_volume)}</strong>
                </div>
              </div>
            ) : (
              <p className="intel-muted">{t.btcUnavailable}</p>
            )}
          </section>

          <section className="intel-card intel-breadth">
            <div>
              <h2>{t.breadth}</h2>
              <p>{t.breadthDescription}</p>
            </div>

            <div className="intel-bar">
              <span
                className="intel-bar-up"
                style={{
                  width: `${coinsWithChange.length ? positiveShare * 100 : 0}%`
                }}
              />
              <span
                className="intel-bar-flat"
                style={{
                  width: `${coinsWithChange.length ? unchangedShare * 100 : 0}%`
                }}
              />
              <span
                className="intel-bar-down"
                style={{
                  width: `${coinsWithChange.length ? negativeShare * 100 : 0}%`
                }}
              />
            </div>

            <div className="intel-legend">
              <span><i className="dot-up" />{t.growth}: {positive}</span>
              <span><i className="dot-flat" />{t.unchanged}: {unchanged}</span>
              <span><i className="dot-down" />{t.decline}: {negative}</span>
            </div>
          </section>

          {isPremium && (
            <>
              <div className="intel-columns">
                <CoinList title={t.gainers} items={gainers} t={t} money={money} price={price} percent={percent} changeClass={changeClass} />
                <CoinList title={t.losers} items={losers} t={t} money={money} price={price} percent={percent} changeClass={changeClass} />
              </div>

              <CoinList
                title={t.volumeLeaders}
                items={volumeLeaders}
                type="volume"
                t={t}
                money={money}
              />
            </>
          )}

          <div className="intel-disclaimer">
            {t.disclaimer}
          </div>
        </>
      )}
    </main>
  )
}
