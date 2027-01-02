
import { useEffect, useRef, useState } from 'react'
import './News.css'
import NewsIntelligence from './NewsIntelligence'

const API_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/crypto-news`

const newsTranslations = {
  pl: {
    title: "Wiadomości ze świata krypto",
    description: "Najważniejsze wydarzenia i wiadomości z rynku kryptowalut.",
    refresh: "↻ Odśwież",
    updating: "Aktualizowanie...",
    all: "Wszystkie wiadomości",
    bitcoin: "Bitcoin",
    ethereum: "Ethereum",
    defi: "DeFi",
    regulation: "Regulacje",
    altcoins: "Altcoiny",
    search: "Szukaj wiadomości...",
    loading: "Ładowanie najnowszych wiadomości...",
    found: "Znalezione artykuły:",
    updatingFeed: "Aktualizowanie kanału...",
    autoUpdate: "Automatyczne odświeżanie co 5 minut",
    read: "Czytaj oryginał ↗",
    empty: "Nie znaleziono wiadomości dla tego zapytania.",
    noDate: "Brak daty",
    noSource: "Wiadomości krypto",
    error: "Serwis informacyjny jest tymczasowo niedostępny.",
    formatError: "Serwis zwrócił nieprawidłowy format danych.",
    loadError: "Nie udało się załadować wiadomości.",
    staleWarning: "Nie udało się odświeżyć wiadomości. Wyświetlane są wcześniej pobrane artykuły.",
    retry: "Spróbuj ponownie",
    footer: "CoinPilot agreguje wiadomości z kanałów RSS CoinDesk, Cointelegraph, Decrypt i The Block. Publikacje należą do ich pierwotnych wydawców."
  },
  cs: {
    title: "Krypto zprávy",
    description: "Nejdůležitější události a zprávy z trhu kryptoměn.",
    refresh: "↻ Obnovit",
    updating: "Aktualizace...",
    all: "Všechny zprávy",
    bitcoin: "Bitcoin",
    ethereum: "Ethereum",
    defi: "DeFi",
    regulation: "Regulace",
    altcoins: "Altcoiny",
    search: "Hledat zprávy...",
    loading: "Načítání nejnovějších zpráv...",
    found: "Nalezené články:",
    updatingFeed: "Aktualizace kanálu...",
    autoUpdate: "Automatická aktualizace každých 5 minut",
    read: "Přečíst originál ↗",
    empty: "Pro tento dotaz nebyly nalezeny žádné zprávy.",
    noDate: "Datum není k dispozici",
    noSource: "Krypto zprávy",
    error: "Zpravodajská služba je dočasně nedostupná.",
    formatError: "Služba vrátila neplatný formát dat.",
    loadError: "Nepodařilo se načíst zprávy.",
    staleWarning: "Zprávy se nepodařilo aktualizovat. Zobrazují se dříve načtené články.",
    retry: "Zkusit znovu",
    footer: "CoinPilot shromažďuje zprávy z RSS kanálů CoinDesk, Cointelegraph, Decrypt a The Block. Publikace zůstávají majetkem původních vydavatelů."
  },
  ro: {
    title: "Știri crypto",
    description: "Cele mai importante evenimente și știri de pe piața criptomonedelor.",
    refresh: "↻ Reîmprospătează",
    updating: "Se actualizează...",
    all: "Toate știrile",
    bitcoin: "Bitcoin",
    ethereum: "Ethereum",
    defi: "DeFi",
    regulation: "Reglementare",
    altcoins: "Altcoins",
    search: "Caută știri...",
    loading: "Se încarcă cele mai recente știri...",
    found: "Articole găsite:",
    updatingFeed: "Se actualizează fluxul...",
    autoUpdate: "Actualizare automată la fiecare 5 minute",
    read: "Citește originalul ↗",
    empty: "Nu au fost găsite știri pentru această căutare.",
    noDate: "Data nu este disponibilă",
    noSource: "Știri crypto",
    error: "Serviciul de știri este temporar indisponibil.",
    formatError: "Serviciul a returnat un format de date invalid.",
    loadError: "Știrile nu au putut fi încărcate.",
    staleWarning: "Știrile nu au putut fi actualizate. Sunt afișate articolele încărcate anterior.",
    retry: "Încearcă din nou",
    footer: "CoinPilot agregă știri din fluxurile RSS CoinDesk, Cointelegraph, Decrypt și The Block. Publicațiile aparțin editorilor lor originali."
  },

  ru: {
    title: 'Криптоновости', description: 'Главные события и новости криптовалютного рынка.',
    refresh: '↻ Обновить', updating: 'Обновление...', all: 'Все новости',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Регулирование', altcoins: 'Альткоины',
    search: 'Поиск новостей...', loading: 'Загружаем последние новости...',
    found: 'Найдено публикаций:', updatingFeed: 'Обновляем ленту...',
    autoUpdate: 'Автообновление каждые 5 минут', read: 'Читать оригинал ↗',
    empty: 'По этому запросу новостей не найдено.', noDate: 'Дата не указана',
    noSource: 'Криптоновости', error: 'Сервис новостей временно недоступен.',
    formatError: 'Сервис вернул неверный формат данных.',
    loadError: 'Не удалось загрузить новости.',
    staleWarning: 'Не удалось обновить новости. Показаны ранее загруженные публикации.',
    retry: 'Попробовать снова',
    footer: 'Новости собираются CoinPilot из RSS-лент CoinDesk, Cointelegraph, Decrypt и The Block. Публикации принадлежат их первоначальным источникам.'
  },
  it: {
    "title": "Notizie crypto",
    "description": "Gli ultimi eventi e le notizie dal mercato delle criptovalute.",
    "refresh": "↻ Aggiorna",
    "updating": "Aggiornamento...",
    "all": "Tutte le notizie",
    "bitcoin": "Bitcoin",
    "ethereum": "Ethereum",
    "defi": "DeFi",
    "regulation": "Regolamentazione",
    "altcoins": "Altcoin",
    "search": "Cerca notizie...",
    "loading": "Caricamento delle ultime notizie...",
    "found": "Articoli trovati:",
    "updatingFeed": "Aggiornamento del feed...",
    "autoUpdate": "Aggiornamento automatico ogni 5 minuti",
    "read": "Leggi l'originale ↗",
    "empty": "Nessuna notizia trovata per questa ricerca.",
    "noDate": "Data non disponibile",
    "noSource": "Notizie crypto",
    "error": "Il servizio di notizie è temporaneamente non disponibile.",
    "formatError": "Il servizio ha restituito un formato dati non valido.",
    "loadError": "Impossibile caricare le notizie.",
    "staleWarning": "Impossibile aggiornare le notizie. Gli articoli caricati in precedenza sono ancora visibili.",
    "retry": "Riprova",
    "footer": "CoinPilot aggrega notizie dai feed RSS di CoinDesk, Cointelegraph, Decrypt e The Block. Gli articoli restano proprietà dei rispettivi editori."
  },
  nl: {
    "title": "Cryptonieuws",
    "description": "Het laatste nieuws en de belangrijkste gebeurtenissen op de cryptomarkt.",
    "refresh": "↻ Vernieuwen",
    "updating": "Bijwerken...",
    "all": "Alle nieuwsberichten",
    "bitcoin": "Bitcoin",
    "ethereum": "Ethereum",
    "defi": "DeFi",
    "regulation": "Regelgeving",
    "altcoins": "Altcoins",
    "search": "Nieuws zoeken...",
    "loading": "Laatste nieuws laden...",
    "found": "Artikelen gevonden:",
    "updatingFeed": "Nieuwsfeed bijwerken...",
    "autoUpdate": "Automatisch vernieuwen elke 5 minuten",
    "read": "Origineel lezen ↗",
    "empty": "Geen nieuws gevonden voor deze zoekopdracht.",
    "noDate": "Datum niet beschikbaar",
    "noSource": "Cryptonieuws",
    "error": "De nieuwsdienst is tijdelijk niet beschikbaar.",
    "formatError": "De dienst heeft een ongeldig gegevensformaat teruggegeven.",
    "loadError": "Nieuws laden is niet gelukt.",
    "staleWarning": "Nieuws vernieuwen is niet gelukt. Eerder geladen artikelen worden nog weergegeven.",
    "retry": "Opnieuw proberen",
    "footer": "CoinPilot verzamelt nieuws uit RSS-feeds van CoinDesk, Cointelegraph, Decrypt en The Block. Artikelen blijven eigendom van hun oorspronkelijke uitgevers."
  },
  el: {
    "title": "Νέα κρυπτονομισμάτων",
    "description": "Οι τελευταίες εξελίξεις και ειδήσεις από την αγορά κρυπτονομισμάτων.",
    "refresh": "↻ Ανανέωση",
    "updating": "Ενημέρωση...",
    "all": "Όλες οι ειδήσεις",
    "bitcoin": "Bitcoin",
    "ethereum": "Ethereum",
    "defi": "DeFi",
    "regulation": "Κανονισμοί",
    "altcoins": "Altcoins",
    "search": "Αναζήτηση ειδήσεων...",
    "loading": "Φόρτωση των τελευταίων ειδήσεων...",
    "found": "Άρθρα που βρέθηκαν:",
    "updatingFeed": "Ενημέρωση ροής...",
    "autoUpdate": "Αυτόματη ανανέωση κάθε 5 λεπτά",
    "read": "Διάβασε το πρωτότυπο ↗",
    "empty": "Δεν βρέθηκαν ειδήσεις για αυτήν την αναζήτηση.",
    "noDate": "Η ημερομηνία δεν είναι διαθέσιμη",
    "noSource": "Νέα κρυπτονομισμάτων",
    "error": "Η υπηρεσία ειδήσεων δεν είναι προσωρινά διαθέσιμη.",
    "formatError": "Η υπηρεσία επέστρεψε μη έγκυρη μορφή δεδομένων.",
    "loadError": "Δεν ήταν δυνατή η φόρτωση των ειδήσεων.",
    "staleWarning": "Δεν ήταν δυνατή η ανανέωση των ειδήσεων. Τα άρθρα που είχαν φορτωθεί προηγουμένως εξακολουθούν να εμφανίζονται.",
    "retry": "Δοκίμασε ξανά",
    "footer": "Το CoinPilot συγκεντρώνει ειδήσεις από τις ροές RSS των CoinDesk, Cointelegraph, Decrypt και The Block. Τα άρθρα παραμένουν ιδιοκτησία των αρχικών εκδοτών τους."
  },
  sv:     {
        title: "Kryptonyheter",
        description: "De senaste händelserna och nyheterna från kryptomarknaden.",
        refresh: "↻ Uppdatera",
        updating: "Uppdaterar...",
        all: "Alla nyheter",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Reglering",
        altcoins: "Altcoins",
        search: "Sök nyheter...",
        loading: "Läser in de senaste nyheterna...",
        found: "Artiklar hittade:",
        updatingFeed: "Uppdaterar flödet...",
        autoUpdate: "Uppdateras automatiskt var 5:e minut",
        read: "Läs originalet ↗",
        empty: "Inga nyheter hittades för den här sökningen.",
        noDate: "Datum saknas",
        noSource: "Kryptonyheter",
        error: "Nyhetstjänsten är tillfälligt otillgänglig.",
        formatError: "Tjänsten returnerade ett ogiltigt dataformat.",
        loadError: "Det gick inte att läsa in nyheterna.",
        staleWarning: "Det gick inte att uppdatera nyheterna. Tidigare hämtade artiklar visas fortfarande.",
        retry: "Försök igen",
        footer: "CoinPilot samlar nyheter från RSS-flöden från CoinDesk, Cointelegraph, Decrypt och The Block. Artiklarna tillhör sina ursprungliga utgivare."
    },
  da:     {
        title: "Kryptonyheder",
        description: "De seneste begivenheder og nyheder fra kryptomarkedet.",
        refresh: "↻ Opdater",
        updating: "Opdaterer...",
        all: "Alle nyheder",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Regulering",
        altcoins: "Altcoins",
        search: "Søg i nyheder...",
        loading: "Indlæser de seneste nyheder...",
        found: "Artikler fundet:",
        updatingFeed: "Opdaterer feed...",
        autoUpdate: "Opdateres automatisk hvert 5. minut",
        read: "Læs originalen ↗",
        empty: "Ingen nyheder fundet for denne søgning.",
        noDate: "Dato ikke tilgængelig",
        noSource: "Kryptonyheder",
        error: "Nyhedstjenesten er midlertidigt utilgængelig.",
        formatError: "Tjenesten returnerede et ugyldigt dataformat.",
        loadError: "Nyhederne kunne ikke indlæses.",
        staleWarning: "Nyhederne kunne ikke opdateres. Tidligere indlæste artikler vises stadig.",
        retry: "Prøv igen",
        footer: "CoinPilot samler nyheder fra RSS-feeds fra CoinDesk, Cointelegraph, Decrypt og The Block. Artiklerne tilhører deres oprindelige udgivere."
    },
  no:     {
        title: "Kryptonyheter",
        description: "De siste hendelsene og nyhetene fra kryptomarkedet.",
        refresh: "↻ Oppdater",
        updating: "Oppdaterer...",
        all: "Alle nyheter",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Regulering",
        altcoins: "Altcoins",
        search: "Søk i nyheter...",
        loading: "Laster inn de siste nyhetene...",
        found: "Artikler funnet:",
        updatingFeed: "Oppdaterer feed...",
        autoUpdate: "Oppdateres automatisk hvert 5. minutt",
        read: "Les originalen ↗",
        empty: "Fant ingen nyheter for dette søket.",
        noDate: "Dato ikke tilgjengelig",
        noSource: "Kryptonyheter",
        error: "Nyhetstjenesten er midlertidig utilgjengelig.",
        formatError: "Tjenesten returnerte et ugyldig dataformat.",
        loadError: "Kunne ikke laste inn nyhetene.",
        staleWarning: "Kunne ikke oppdatere nyhetene. Tidligere innlastede artikler vises fortsatt.",
        retry: "Prøv igjen",
        footer: "CoinPilot samler nyheter fra RSS-feeder fra CoinDesk, Cointelegraph, Decrypt og The Block. Artiklene tilhører de opprinnelige utgiverne."
    },
  fi:     {
        title: "Kryptouutiset",
        description: "Kryptomarkkinoiden viimeisimmät tapahtumat ja uutiset.",
        refresh: "↻ Päivitä",
        updating: "Päivitetään...",
        all: "Kaikki uutiset",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Sääntely",
        altcoins: "Altcoinit",
        search: "Hae uutisia...",
        loading: "Ladataan uusimpia uutisia...",
        found: "Löydetyt artikkelit:",
        updatingFeed: "Päivitetään syötettä...",
        autoUpdate: "Automaattinen päivitys 5 minuutin välein",
        read: "Lue alkuperäinen ↗",
        empty: "Tällä haulla ei löytynyt uutisia.",
        noDate: "Päivämäärä ei saatavilla",
        noSource: "Kryptouutiset",
        error: "Uutispalvelu ei ole tilapäisesti käytettävissä.",
        formatError: "Palvelu palautti virheellisen tietomuodon.",
        loadError: "Uutisia ei voitu ladata.",
        staleWarning: "Uutisia ei voitu päivittää. Aiemmin ladatut artikkelit näytetään edelleen.",
        retry: "Yritä uudelleen",
        footer: "CoinPilot kokoaa uutisia CoinDeskin, Cointelegraphin, Decryptin ja The Blockin RSS-syötteistä. Artikkelit kuuluvat alkuperäisille julkaisijoilleen."
    },
  et:     {
        title: "Krüptouudised",
        description: "Krüptoturu viimased sündmused ja uudised.",
        refresh: "↻ Värskenda",
        updating: "Uuendamine...",
        all: "Kõik uudised",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Regulatsioonid",
        altcoins: "Altcoinid",
        search: "Otsi uudiseid...",
        loading: "Uusimate uudiste laadimine...",
        found: "Leitud artiklid:",
        updatingFeed: "Uudistevoo uuendamine...",
        autoUpdate: "Automaatne värskendamine iga 5 minuti järel",
        read: "Loe originaali ↗",
        empty: "Selle otsinguga uudiseid ei leitud.",
        noDate: "Kuupäev pole saadaval",
        noSource: "Krüptouudised",
        error: "Uudisteteenus pole ajutiselt saadaval.",
        formatError: "Teenus tagastas vigase andmevorminguga vastuse.",
        loadError: "Uudiseid ei õnnestunud laadida.",
        staleWarning: "Uudiseid ei õnnestunud värskendada. Kuvatakse varem laaditud artikleid.",
        retry: "Proovi uuesti",
        footer: "CoinPilot koondab uudiseid CoinDeski, Cointelegraphi, Decrypti ja The Blocki RSS-voogudest. Artiklid kuuluvad nende algsetele väljaandjatele."
    },
  lv:     {
        title: "Kriptovalūtu ziņas",
        description: "Jaunākie notikumi un ziņas no kriptovalūtu tirgus.",
        refresh: "↻ Atsvaidzināt",
        updating: "Atjaunina...",
        all: "Visas ziņas",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Regulējums",
        altcoins: "Altkoīni",
        search: "Meklēt ziņas...",
        loading: "Ielādē jaunākās ziņas...",
        found: "Atrasti raksti:",
        updatingFeed: "Atjaunina plūsmu...",
        autoUpdate: "Automātiska atjaunināšana ik pēc 5 minūtēm",
        read: "Lasīt oriģinālu ↗",
        empty: "Šim meklējumam ziņas nav atrastas.",
        noDate: "Datums nav pieejams",
        noSource: "Kriptovalūtu ziņas",
        error: "Ziņu pakalpojums īslaicīgi nav pieejams.",
        formatError: "Pakalpojums atgrieza nederīgu datu formātu.",
        loadError: "Neizdevās ielādēt ziņas.",
        staleWarning: "Neizdevās atjaunināt ziņas. Joprojām tiek rādīti iepriekš ielādētie raksti.",
        retry: "Mēģināt vēlreiz",
        footer: "CoinPilot apkopo ziņas no CoinDesk, Cointelegraph, Decrypt un The Block RSS plūsmām. Raksti pieder to sākotnējiem izdevējiem."
    },
  lt:     {
        title: "Kriptovaliutų naujienos",
        description: "Naujausi įvykiai ir naujienos iš kriptovaliutų rinkos.",
        refresh: "↻ Atnaujinti",
        updating: "Atnaujinama...",
        all: "Visos naujienos",
        bitcoin: "Bitcoin",
        ethereum: "Ethereum",
        defi: "DeFi",
        regulation: "Reguliavimas",
        altcoins: "Altkoinai",
        search: "Ieškoti naujienų...",
        loading: "Įkeliamos naujausios naujienos...",
        found: "Rasti straipsniai:",
        updatingFeed: "Atnaujinamas naujienų srautas...",
        autoUpdate: "Automatiškai atnaujinama kas 5 minutes",
        read: "Skaityti originalą ↗",
        empty: "Pagal šią paiešką naujienų nerasta.",
        noDate: "Data neprieinama",
        noSource: "Kriptovaliutų naujienos",
        error: "Naujienų paslauga laikinai nepasiekiama.",
        formatError: "Paslauga grąžino netinkamą duomenų formatą.",
        loadError: "Nepavyko įkelti naujienų.",
        staleWarning: "Nepavyko atnaujinti naujienų. Vis dar rodomi anksčiau įkelti straipsniai.",
        retry: "Bandyk dar kartą",
        footer: "CoinPilot renka naujienas iš CoinDesk, Cointelegraph, Decrypt ir The Block RSS kanalų. Straipsniai priklauso jų pirminiams leidėjams."
    },
  en: {
    title: 'Crypto News', description: 'The latest events and news from the cryptocurrency market.',
    refresh: '↻ Refresh', updating: 'Updating...', all: 'All news',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulation', altcoins: 'Altcoins',
    search: 'Search news...', loading: 'Loading latest news...',
    found: 'Articles found:', updatingFeed: 'Updating feed...',
    autoUpdate: 'Auto-refresh every 5 minutes', read: 'Read original ↗',
    empty: 'No news found for this search.', noDate: 'Date unavailable',
    noSource: 'Crypto News', error: 'The news service is temporarily unavailable.',
    formatError: 'The service returned an invalid data format.',
    loadError: 'Could not load news.',
    staleWarning: 'Could not refresh the news. Previously loaded articles are still displayed.',
    retry: 'Try again',
    footer: 'News is aggregated by CoinPilot from RSS feeds by CoinDesk, Cointelegraph, Decrypt, and The Block. Articles remain the property of their original publishers.'
  },
  sk: {
    title: 'Krypto správy', description: 'Najnovšie udalosti a správy z trhu s kryptomenami.',
    refresh: '↻ Obnoviť', updating: 'Aktualizuje sa...', all: 'Všetky správy',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulácia', altcoins: 'Altcoiny',
    search: 'Hľadať správy...', loading: 'Načítavajú sa najnovšie správy...',
    found: 'Nájdené články:', updatingFeed: 'Aktualizuje sa kanál...',
    autoUpdate: 'Automatická aktualizácia každých 5 minút', read: 'Prečítať originál ↗',
    empty: 'Pre toto vyhľadávanie sa nenašli žiadne správy.', noDate: 'Dátum nie je k dispozícii',
    noSource: 'Krypto správy', error: 'Služba správ je dočasne nedostupná.',
    formatError: 'Služba vrátila neplatný formát údajov.',
    loadError: 'Správy sa nepodarilo načítať.',
    staleWarning: 'Správy sa nepodarilo obnoviť. Predtým načítané články sa stále zobrazujú.',
    retry: 'Skúsiť znova',
    footer: 'CoinPilot zhromažďuje správy z RSS kanálov CoinDesk, Cointelegraph, Decrypt a The Block. Články zostávajú majetkom ich pôvodných vydavateľov.'
  },
  hu: {
    title: 'Kriptohírek', description: 'A kriptovalutapiac legfrissebb eseményei és hírei.',
    refresh: '↻ Frissítés', updating: 'Frissítés...', all: 'Összes hír',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Szabályozás', altcoins: 'Altcoinok',
    search: 'Hírek keresése...', loading: 'Legfrissebb hírek betöltése...',
    found: 'Találatok:', updatingFeed: 'Hírfolyam frissítése...',
    autoUpdate: 'Automatikus frissítés 5 percenként', read: 'Eredeti cikk ↗',
    empty: 'A kereséshez nem található hír.', noDate: 'A dátum nem érhető el',
    noSource: 'Kriptohírek', error: 'A hírszolgáltatás átmenetileg nem elérhető.',
    formatError: 'A szolgáltatás érvénytelen adatformátumot adott vissza.',
    loadError: 'A híreket nem sikerült betölteni.',
    staleWarning: 'A híreket nem sikerült frissíteni. A korábban betöltött cikkek továbbra is láthatók.',
    retry: 'Próbáld újra',
    footer: 'A CoinPilot a CoinDesk, a Cointelegraph, a Decrypt és a The Block RSS-hírcsatornáiból gyűjti a híreket. A cikkek az eredeti kiadóik tulajdonában maradnak.'
  },
  hr: {
    title: 'Kripto vijesti', description: 'Najnoviji događaji i vijesti s tržišta kriptovaluta.',
    refresh: '↻ Osvježi', updating: 'Ažuriranje...', all: 'Sve vijesti',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulacija', altcoins: 'Altcoini',
    search: 'Pretraži vijesti...', loading: 'Učitavanje najnovijih vijesti...',
    found: 'Pronađeni članci:', updatingFeed: 'Ažuriranje izvora...',
    autoUpdate: 'Automatsko osvježavanje svakih 5 minuta', read: 'Pročitaj izvornik ↗',
    empty: 'Nema vijesti za ovu pretragu.', noDate: 'Datum nije dostupan',
    noSource: 'Kripto vijesti', error: 'Usluga vijesti trenutačno nije dostupna.',
    formatError: 'Usluga je vratila nevažeći format podataka.',
    loadError: 'Nije moguće učitati vijesti.',
    staleWarning: 'Nije moguće osvježiti vijesti. Prethodno učitani članci i dalje su prikazani.',
    retry: 'Pokušaj ponovno',
    footer: 'CoinPilot prikuplja vijesti iz RSS izvora CoinDeska, Cointelegrapha, Decrypta i The Blocka. Članci ostaju vlasništvo svojih izvornih izdavača.'
  },
  sl: {
    title: 'Kripto novice', description: 'Najnovejši dogodki in novice s trga kriptovalut.',
    refresh: '↻ Osveži', updating: 'Posodabljanje...', all: 'Vse novice',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulacija', altcoins: 'Altcoini',
    search: 'Išči novice...', loading: 'Nalaganje najnovejših novic...',
    found: 'Najdeni članki:', updatingFeed: 'Posodabljanje vira...',
    autoUpdate: 'Samodejna osvežitev vsakih 5 minut', read: 'Preberi izvirnik ↗',
    empty: 'Za to iskanje ni najdenih novic.', noDate: 'Datum ni na voljo',
    noSource: 'Kripto novice', error: 'Storitev novic je začasno nedosegljiva.',
    formatError: 'Storitev je vrnila neveljavno obliko podatkov.',
    loadError: 'Novic ni bilo mogoče naložiti.',
    staleWarning: 'Novic ni bilo mogoče osvežiti. Predhodno naloženi članki so še vedno prikazani.',
    retry: 'Poskusi znova',
    footer: 'CoinPilot zbira novice iz virov RSS CoinDesk, Cointelegraph, Decrypt in The Block. Članki ostajajo last njihovih izvirnih izdajateljev.'
  },
  bg: {
    title: 'Крипто новини', description: 'Последните събития и новини от пазара на криптовалути.',
    refresh: '↻ Обнови', updating: 'Обновяване...', all: 'Всички новини',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Регулации', altcoins: 'Алткойни',
    search: 'Търсене на новини...', loading: 'Зареждане на последните новини...',
    found: 'Намерени статии:', updatingFeed: 'Обновяване на емисията...',
    autoUpdate: 'Автоматично обновяване на всеки 5 минути', read: 'Прочети оригинала ↗',
    empty: 'Няма намерени новини за това търсене.', noDate: 'Датата не е налична',
    noSource: 'Крипто новини', error: 'Услугата за новини временно не е достъпна.',
    formatError: 'Услугата върна невалиден формат на данните.',
    loadError: 'Новините не могат да бъдат заредени.',
    staleWarning: 'Новините не можаха да бъдат обновени. Предишните заредени статии все още се показват.',
    retry: 'Опитай отново',
    footer: 'CoinPilot събира новини от RSS емисиите на CoinDesk, Cointelegraph, Decrypt и The Block. Статиите остават собственост на оригиналните си издатели.'
  },

  de: {
    title: 'Krypto-Nachrichten', description: 'Die wichtigsten Ereignisse und Nachrichten vom Kryptowährungsmarkt.',
    refresh: '↻ Aktualisieren', updating: 'Wird aktualisiert...', all: 'Alle Nachrichten',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulierung', altcoins: 'Altcoins',
    search: 'Nachrichten suchen...', loading: 'Neueste Nachrichten werden geladen...',
    found: 'Gefundene Artikel:', updatingFeed: 'Feed wird aktualisiert...',
    autoUpdate: 'Automatische Aktualisierung alle 5 Minuten', read: 'Original lesen ↗',
    empty: 'Keine Nachrichten für diese Suche gefunden.', noDate: 'Datum nicht verfügbar',
    noSource: 'Krypto-Nachrichten', error: 'Der Nachrichtendienst ist vorübergehend nicht verfügbar.',
    formatError: 'Der Dienst hat ein ungültiges Datenformat zurückgegeben.',
    loadError: 'Nachrichten konnten nicht geladen werden.',
    staleWarning: 'Die Nachrichten konnten nicht aktualisiert werden. Zuvor geladene Artikel werden weiterhin angezeigt.',
    retry: 'Erneut versuchen',
    footer: 'CoinPilot bündelt Nachrichten aus den RSS-Feeds von CoinDesk, Cointelegraph, Decrypt und The Block. Die Veröffentlichungen gehören ihren jeweiligen Originalquellen.'
  },
  uk: {
    title: 'Криптоновини', description: 'Головні події та новини криптовалютного ринку.',
    refresh: '↻ Оновити', updating: 'Оновлення...', all: 'Усі новини',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Регулювання', altcoins: 'Альткоїни',
    search: 'Пошук новин...', loading: 'Завантажуємо останні новини...',
    found: 'Знайдено публікацій:', updatingFeed: 'Оновлюємо стрічку...',
    autoUpdate: 'Автооновлення кожні 5 хвилин', read: 'Читати оригінал ↗',
    empty: 'За цим запитом новин не знайдено.', noDate: 'Дату не вказано',
    noSource: 'Криптоновини', error: 'Сервіс новин тимчасово недоступний.',
    formatError: 'Сервіс повернув неправильний формат даних.',
    loadError: 'Не вдалося завантажити новини.',
    staleWarning: 'Не вдалося оновити новини. Раніше завантажені публікації залишаються на екрані.',
    retry: 'Спробувати знову',
    footer: 'CoinPilot збирає новини з RSS-стрічок CoinDesk, Cointelegraph, Decrypt і The Block. Публікації належать їхнім першоджерелам.'
  },
  es: {
    title: 'Noticias cripto', description: 'Los principales acontecimientos y noticias del mercado de criptomonedas.',
    refresh: '↻ Actualizar', updating: 'Actualizando...', all: 'Todas las noticias',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulación', altcoins: 'Altcoins',
    search: 'Buscar noticias...', loading: 'Cargando las últimas noticias...',
    found: 'Publicaciones encontradas:', updatingFeed: 'Actualizando el contenido...',
    autoUpdate: 'Actualización automática cada 5 minutos', read: 'Leer original ↗',
    empty: 'No se encontraron noticias para esta búsqueda.', noDate: 'Fecha no disponible',
    noSource: 'Noticias cripto', error: 'El servicio de noticias no está disponible temporalmente.',
    formatError: 'El servicio devolvió un formato de datos no válido.',
    loadError: 'No se pudieron cargar las noticias.',
    staleWarning: 'No se pudieron actualizar las noticias. Se siguen mostrando las publicaciones anteriores.',
    retry: 'Intentar de nuevo',
    footer: 'CoinPilot recopila noticias de los canales RSS de CoinDesk, Cointelegraph, Decrypt y The Block. Las publicaciones pertenecen a sus fuentes originales.'
  },
  fr: {
    title: 'Actualités crypto', description: 'Les principaux événements et actualités du marché des cryptomonnaies.',
    refresh: '↻ Actualiser', updating: 'Actualisation...', all: 'Toutes les actualités',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Réglementation', altcoins: 'Altcoins',
    search: 'Rechercher des actualités...', loading: 'Chargement des dernières actualités...',
    found: 'Publications trouvées :', updatingFeed: 'Mise à jour du fil...',
    autoUpdate: 'Actualisation automatique toutes les 5 minutes', read: 'Lire l’original ↗',
    empty: 'Aucune actualité trouvée pour cette recherche.', noDate: 'Date indisponible',
    noSource: 'Actualités crypto', error: 'Le service d’actualités est temporairement indisponible.',
    formatError: 'Le service a renvoyé un format de données invalide.',
    loadError: 'Impossible de charger les actualités.',
    staleWarning: 'Impossible de mettre à jour les actualités. Les publications précédemment chargées restent affichées.',
    retry: 'Réessayer',
    footer: 'CoinPilot regroupe les actualités des flux RSS de CoinDesk, Cointelegraph, Decrypt et The Block. Les publications appartiennent à leurs sources originales.'
  },
  pt: {
    title: 'Notícias cripto', description: 'Os principais acontecimentos e notícias do mercado de criptomoedas.',
    refresh: '↻ Atualizar', updating: 'Atualizando...', all: 'Todas as notícias',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Regulamentação', altcoins: 'Altcoins',
    search: 'Pesquisar notícias...', loading: 'Carregando as últimas notícias...',
    found: 'Publicações encontradas:', updatingFeed: 'Atualizando o feed...',
    autoUpdate: 'Atualização automática a cada 5 minutos', read: 'Ler original ↗',
    empty: 'Nenhuma notícia encontrada para esta pesquisa.', noDate: 'Data indisponível',
    noSource: 'Notícias cripto', error: 'O serviço de notícias está temporariamente indisponível.',
    formatError: 'O serviço retornou um formato de dados inválido.',
    loadError: 'Não foi possível carregar as notícias.',
    staleWarning: 'Não foi possível atualizar as notícias. As publicações carregadas anteriormente continuam visíveis.',
    retry: 'Tentar novamente',
    footer: 'A CoinPilot reúne notícias dos feeds RSS da CoinDesk, Cointelegraph, Decrypt e The Block. As publicações pertencem às suas fontes originais.'
  },
  tr: {
    title: 'Kripto Haberleri', description: 'Kripto para piyasasındaki önemli gelişmeler ve haberler.',
    refresh: '↻ Yenile', updating: 'Güncelleniyor...', all: 'Tüm haberler',
    bitcoin: 'Bitcoin', ethereum: 'Ethereum', defi: 'DeFi',
    regulation: 'Düzenlemeler', altcoins: 'Altcoinler',
    search: 'Haberlerde ara...', loading: 'Son haberler yükleniyor...',
    found: 'Bulunan yayınlar:', updatingFeed: 'Akış güncelleniyor...',
    autoUpdate: 'Her 5 dakikada bir otomatik güncelleme', read: 'Orijinali oku ↗',
    empty: 'Bu aramayla ilgili haber bulunamadı.', noDate: 'Tarih belirtilmemiş',
    noSource: 'Kripto Haberleri', error: 'Haber servisi geçici olarak kullanılamıyor.',
    formatError: 'Servis geçersiz bir veri biçimi döndürdü.',
    loadError: 'Haberler yüklenemedi.',
    staleWarning: 'Haberler güncellenemedi. Daha önce yüklenen yayınlar gösterilmeye devam ediyor.',
    retry: 'Tekrar dene',
    footer: 'CoinPilot, CoinDesk, Cointelegraph, Decrypt ve The Block RSS akışlarından haberleri bir araya getirir. Yayınlar kendi kaynaklarına aittir.'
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

const categoryIds = ['all', 'bitcoin', 'ethereum', 'defi', 'regulation', 'altcoins']

const categoryWords = {
  bitcoin: [
    'bitcoin', 'btc', 'bitcoin network', 'bitcoin mining',
    'bitcoin etf', 'bitcoin wallet', 'bitcoin holders',
    'bitcoin price', 'bitcoin supply', 'bitcoin market',
    'bitcoin transaction', 'bitcoin blockchain'
  ],
  ethereum: [
    'ethereum', 'ether', 'eth', 'ethereum network',
    'ethereum foundation', 'ethereum etf', 'ethereum blockchain'
  ],
  defi: [
    'defi', 'decentralized finance', 'decentralised finance',
    'decentralized exchange', 'decentralised exchange',
    'decentralized lending', 'defi protocol', 'liquidity pool',
    'yield farming', 'on-chain lending', 'perpetual dex',
    'decentralized finance protocol'
  ],
  regulation: [
    'crypto regulation', 'crypto regulatory', 'crypto legislation',
    'crypto compliance', 'crypto sanctions', 'crypto lawsuit',
    'crypto ban', 'crypto law', 'digital asset law',
    'crypto tax', 'crypto policy', 'crypto exchange regulation',
    'bitcoin regulation', 'ethereum regulation',
    'sec crypto', 'cftc crypto', 'mica crypto',
    'fca crypto', 'crypto government'
  ],
  altcoins: [
    'altcoin', 'altcoins', 'solana', 'sol', 'xrp', 'ripple',
    'bnb', 'binance coin', 'cardano', 'ada', 'dogecoin', 'doge',
    'avalanche', 'avax', 'toncoin', 'ton network', 'polkadot',
    'dot', 'chainlink', 'link', 'litecoin', 'ltc', 'sui',
    'aptos', 'near protocol', 'tron', 'trx', 'zcash', 'zec'
  ]
}

const cryptoRelevanceWords = [
  'crypto', 'cryptocurrency', 'cryptocurrencies', 'bitcoin', 'btc',
  'ethereum', 'blockchain', 'digital asset', 'digital assets',
  'token', 'tokens', 'tokenized', 'tokenised', 'tokenization',
  'tokenisation', 'stablecoin', 'stablecoins', 'altcoin', 'altcoins',
  'defi', 'web3', 'nft', 'crypto exchange', 'crypto market',
  'crypto etf', 'bitcoin etf', 'ethereum etf', 'crypto wallet',
  'crypto mining', 'cryptographic', 'smart contract',
  'smart contracts', 'on-chain', 'on chain', 'digital currency',
  'digital currencies', 'decentralized finance',
  'decentralised finance', 'solana', 'xrp', 'cardano',
  'dogecoin', 'avalanche', 'polkadot', 'chainlink',
  'litecoin', 'zcash', 'hyperliquid'
]

function valueToText(value) {
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (Array.isArray(value)) return value.map(valueToText).join(' ')
  if (value && typeof value === 'object') {
    return [value.name, value.label, value.symbol, value.slug, value.title]
      .filter(Boolean).map(valueToText).join(' ')
  }
  return ''
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function getArticleText(article) {
  return [
    article.title, article.description, article.source,
    article.category, article.categories, article.tags,
    article.coins, article.symbols, article.tickers
  ].map(valueToText).join(' ')
}

function getMainArticleText(article) {
  return normalizeText([article.title, article.description].map(valueToText).join(' '))
}

function getMetadataText(article) {
  return normalizeText([
    article.category, article.categories, article.tags,
    article.coins, article.symbols, article.tickers
  ].map(valueToText).join(' '))
}

function containsTerm(text, term) {
  const normalizedText = normalizeText(text)
  const normalizedTerm = normalizeText(term)
  if (!normalizedText || !normalizedTerm) return false

  const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^| )${escaped}( |$)`).test(normalizedText)
}

function matchesAnyTerm(text, words) {
  return words.some(word => containsTerm(text, word))
}

function isRelevantArticle(article) {
  const mainText = getMainArticleText(article)
  const metadataText = getMetadataText(article)

  return (
    matchesAnyTerm(mainText, cryptoRelevanceWords) ||
    matchesAnyTerm(metadataText, cryptoRelevanceWords)
  )
}

// Для Bitcoin заголовок сам по себе недостаточен.
// Проверяем, подтверждает ли описание тему статьи.
function isBitcoinArticle(article) {
  const title = normalizeText(article.title)
  const description = normalizeText(article.description)
  const metadata = getMetadataText(article)

  const directBitcoinTerms = [
    'bitcoin price', 'bitcoin mining', 'bitcoin etf',
    'bitcoin wallet', 'bitcoin holders', 'bitcoin supply',
    'bitcoin network', 'bitcoin transaction', 'bitcoin market',
    'bitcoin blockchain', 'btc price', 'btc holders',
    'btc supply', 'btc mining', 'btc etf'
  ]

  if (matchesAnyTerm(metadata, ['bitcoin', 'btc'])) return true

  const titleHasBitcoin = containsTerm(title, 'bitcoin') || containsTerm(title, 'btc')
  const descriptionHasBitcoin = containsTerm(description, 'bitcoin') || containsTerm(description, 'btc')

  if (!titleHasBitcoin && !descriptionHasBitcoin) return false
  if (descriptionHasBitcoin) return true

  return matchesAnyTerm(title, directBitcoinTerms)
}

function matchesCategory(article, category) {
  if (category === 'all') return true

  if (category === 'bitcoin') return isBitcoinArticle(article)

  const mainText = getMainArticleText(article)
  const metadataText = getMetadataText(article)
  const words = categoryWords[category] || []

  return (
    matchesAnyTerm(mainText, words) ||
    matchesAnyTerm(metadataText, words)
  )
}

function isSafeUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false
  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

// Убираем tracking-параметры, чтобы одна ссылка не считалась разной.
function canonicalUrl(value) {
  if (!isSafeUrl(value)) return ''

  try {
    const url = new URL(value.trim())
    url.hash = ''
    url.search = ''
    return `${url.hostname.replace(/^www\./, '')}${url.pathname}`
      .replace(/\/+$/, '')
      .toLowerCase()
  } catch {
    return ''
  }
}

function titleTokens(value) {
  return new Set(
    normalizeText(value)
      .split(' ')
      .filter(word => word.length > 2 && ![
        'the', 'and', 'for', 'with', 'from', 'that',
        'this', 'are', 'was', 'has', 'have'
      ].includes(word))
  )
}

function titleSimilarity(first, second) {
  const a = titleTokens(first)
  const b = titleTokens(second)

  if (!a.size || !b.size) return 0

  let common = 0
  for (const word of a) {
    if (b.has(word)) common++
  }

  return common / (a.size + b.size - common)
}

function getArticleTimestamp(article) {
  const value = article.pubDate || article.publishedAt || article.date
  const timestamp = value ? new Date(value).getTime() : 0
  return Number.isNaN(timestamp) ? 0 : timestamp
}

// Оставляем более свежую публикацию, удаляем точные
// и почти одинаковые заголовки.
function removeDuplicateArticles(articles) {
  const sorted = [...articles].sort(
    (a, b) => getArticleTimestamp(b) - getArticleTimestamp(a)
  )

  const result = []
  const seenUrls = new Set()

  for (const article of sorted) {
    const url = canonicalUrl(article.link || article.url)

    if (url && seenUrls.has(url)) continue

    const duplicate = result.some(existing => {
      const similarity = titleSimilarity(article.title, existing.title)
      return similarity >= 0.88
    })

    if (duplicate) continue

    if (url) seenUrls.add(url)
    result.push(article)
  }

  return result
}

function formatDate(value, locale, noDate) {
  if (!value) return noDate
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return noDate

  return date.toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getArticleKey(article, index) {
  return article.id || article.link || article.url ||
    `${article.title || 'article'}-${index}`
}

export default function News({ language = 'ru' }) {
  const t = newsTranslations[language] || newsTranslations.en
  const locale = locales[language] || 'en-US'

  const activeController = useRef(null)
  const articlesRef = useRef([])

  const [articles, setArticles] = useState([])
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadNews() {
      if (activeController.current) activeController.current.abort()

      const controller = new AbortController()
      activeController.current = controller

      setUpdating(true)
      setError('')

      if (articlesRef.current.length === 0) setLoading(true)

      try {
        const response = await fetch(API_URL, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal
        })

        if (!response.ok) throw new Error(t.error)

        const result = await response.json()

        if (!result || !Array.isArray(result.articles)) {
          throw new Error(t.formatError)
        }

        const validArticles = result.articles.filter(article =>
          article &&
          typeof article === 'object' &&
          !Array.isArray(article) &&
          (typeof article.title === 'string' ||
            typeof article.description === 'string')
        )

        const relevantArticles = validArticles.filter(isRelevantArticle)
        const uniqueArticles = removeDuplicateArticles(relevantArticles)

        if (active && !controller.signal.aborted) {
          articlesRef.current = uniqueArticles
          setArticles(uniqueArticles)
          setError('')
        }
      } catch (err) {
        if (active && err?.name !== 'AbortError' && !controller.signal.aborted) {
          setError(
            err.message === t.formatError || err.message === t.error
              ? err.message
              : t.loadError
          )
        }
      } finally {
        if (active && !controller.signal.aborted) {
          setLoading(false)
          setUpdating(false)
        }
      }
    }

    loadNews()
    const interval = setInterval(loadNews, 5 * 60 * 1000)

    return () => {
      active = false
      clearInterval(interval)

      if (activeController.current) {
        activeController.current.abort()
        activeController.current = null
      }
    }
  }, [reloadKey, language, t.error, t.formatError, t.loadError])

  const normalizedSearch = normalizeText(search)

  const filteredArticles = articles.filter(article => {
    const matchesSearch =
      !normalizedSearch ||
      normalizeText(getArticleText(article)).includes(normalizedSearch)

    return matchesCategory(article, category) && matchesSearch
  })

  const hasArticles = articles.length > 0
  const showBlockingError = Boolean(error) && !hasArticles
  const showRefreshWarning = Boolean(error) && hasArticles

  return (
    <main className="news-page">
      <div className="news-heading">
        <div>
          <p className="news-eyebrow">COINPILOT INTELLIGENCE</p>
          <h1>{t.title}</h1>
          <p className="news-description">{t.description}</p>
        </div>

        <button
          className="news-refresh"
          onClick={() => setReloadKey(value => value + 1)}
          disabled={updating}
        >
          {updating ? t.updating : t.refresh}
        </button>
      </div>

      <div className="news-toolbar">
        <div className="news-categories">
          {categoryIds.map(id => (
            <button
              key={id}
              className={category === id ? 'selected' : ''}
              onClick={() => setCategory(id)}
            >
              {t[id]}
            </button>
          ))}
        </div>

        <input
          type="search"
          placeholder={t.search}
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </div>

      {loading && !hasArticles && (
        <div className="news-status">{t.loading}</div>
      )}

      {showBlockingError && (
        <div className="news-error">
          {error}
          <button
            onClick={() => setReloadKey(value => value + 1)}
            disabled={updating}
          >
            {t.retry}
          </button>
        </div>
      )}

      {showRefreshWarning && (
        <div className="news-error">
          {t.staleWarning}
          <button
            onClick={() => setReloadKey(value => value + 1)}
            disabled={updating}
          >
            {t.retry}
          </button>
        </div>
      )}

      {(!loading || hasArticles) && !showBlockingError && (
        <>
          <NewsIntelligence articles={articles} language={language} />

          <div className="news-results">
            <span>{t.found} {filteredArticles.length}</span>
            <span>{updating ? t.updatingFeed : t.autoUpdate}</span>
          </div>

          <div className="news-grid">
            {filteredArticles.map((article, index) => {
              const url = article.link || article.url
              const safeUrl = isSafeUrl(url) ? url.trim() : null

              const title =
                typeof article.title === 'string' ? article.title : t.noSource

              const source = valueToText(article.source) || t.noSource

              const description =
                typeof article.description === 'string' ? article.description : ''

              const date = article.pubDate || article.publishedAt || article.date

              return (
                <article
                  className="news-card"
                  key={getArticleKey(article, index)}
                >
                  <div className="news-card-top">
                    <span className="news-source">{source}</span>
                    <span className="news-date">
                      {formatDate(date, locale, t.noDate)}
                    </span>
                  </div>

                  <h2>{title}</h2>

                  {description && <p>{description}</p>}

                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.read}
                    </a>
                  )}
                </article>
              )
            })}
          </div>

          {filteredArticles.length === 0 && (
            <div className="news-status">{t.empty}</div>
          )}
        </>
      )}

      <div className="news-footer">{t.footer}</div>
    </main>
  )
}


