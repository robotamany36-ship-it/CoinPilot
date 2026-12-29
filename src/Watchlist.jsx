import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './Watchlist.css'
import GlobalWatchlist from './GlobalWatchlist'

const watchlistTranslations = {
  pl: {
    label: "TWOJA OSOBISTA LISTA",
    title: "Obserwowane",
    description: "Śledź kryptowaluty, które Cię interesują.",
    myCoins: "Moje kryptowaluty",
    coins: "monet",
    emptyTitle: "Lista jest jeszcze pusta",
    emptyDescription: "Dodaj poniżej kryptowaluty, aby śledzić ich ceny.",
    coin: "Moneta",
    price: "Cena",
    change: "Zmiana 24 h",
    marketCap: "Kapitalizacja rynkowa",
    remove: "Usuń",
    addTitle: "Dodaj kryptowalutę",
    search: "Znajdź monetę...",
    add: "Dodaj",
    notFound: "Nie znaleziono pasujących monet.",
    syncing: "Synchronizowanie...",
    synced: "Lista obserwowanych zsynchronizowana",
    local: "Zapisano na tym urządzeniu",
    syncError: "Nie udało się zsynchronizować listy obserwowanych"
  },
  cs: {
    label: "VÁŠ OSOBNÍ SEZNAM",
    title: "Sledované",
    description: "Sledujte kryptoměny, které vás zajímají.",
    myCoins: "Moje kryptoměny",
    coins: "mincí",
    emptyTitle: "Seznam je zatím prázdný",
    emptyDescription: "Přidejte níže kryptoměny a sledujte jejich ceny.",
    coin: "Mince",
    price: "Cena",
    change: "Změna za 24 h",
    marketCap: "Tržní kapitalizace",
    remove: "Odebrat",
    addTitle: "Přidat kryptoměnu",
    search: "Najít minci...",
    add: "Přidat",
    notFound: "Nebyly nalezeny žádné odpovídající mince.",
    syncing: "Synchronizace...",
    synced: "Sledované položky byly synchronizovány",
    local: "Uloženo v tomto zařízení",
    syncError: "Sledované položky se nepodařilo synchronizovat"
  },
  ro: {
    label: "LISTA TA PERSONALĂ",
    title: "Favorite",
    description: "Urmărește criptomonedele care te interesează.",
    myCoins: "Criptomonedele mele",
    coins: "monede",
    emptyTitle: "Lista este încă goală",
    emptyDescription: "Adaugă mai jos criptomonede pentru a le urmări prețurile.",
    coin: "Monedă",
    price: "Preț",
    change: "Modificare 24 h",
    marketCap: "Capitalizare de piață",
    remove: "Elimină",
    addTitle: "Adaugă o criptomonedă",
    search: "Caută o monedă...",
    add: "Adaugă",
    notFound: "Nu au fost găsite monede potrivite.",
    syncing: "Se sincronizează...",
    synced: "Lista de favorite a fost sincronizată",
    local: "Salvat pe acest dispozitiv",
    syncError: "Lista de favorite nu a putut fi sincronizată"
  },

  ru: {
    label: 'ТВОЙ ЛИЧНЫЙ СПИСОК',
    title: 'Избранное',
    description: 'Следи за криптовалютами, которые тебя интересуют.',
    myCoins: 'Мои криптовалюты',
    coins: 'монет',
    emptyTitle: 'Список пока пуст',
    emptyDescription: 'Добавь криптовалюты ниже, чтобы следить за их ценами.',
    coin: 'Монета', price: 'Цена', change: 'Изменение 24ч',
    marketCap: 'Капитализация', remove: 'Удалить',
    addTitle: 'Добавить криптовалюту',
    search: 'Найти монету...', add: 'Добавить',
    notFound: 'Подходящие монеты не найдены.',
    syncing: 'Синхронизация...',
    synced: 'Избранное синхронизировано',
    local: 'Сохранено на этом устройстве',
    syncError: 'Не удалось синхронизировать избранное'
  },
  it: {
    "label": "LA TUA LISTA PERSONALE",
    "title": "Lista di controllo",
    "description": "Segui le criptovalute che ti interessano.",
    "myCoins": "Le mie criptovalute",
    "coins": "monete",
    "emptyTitle": "La tua lista è vuota",
    "emptyDescription": "Aggiungi qui sotto le criptovalute per seguirne i prezzi.",
    "coin": "Moneta",
    "price": "Prezzo",
    "change": "Variazione 24 h",
    "marketCap": "Capitalizzazione di mercato",
    "remove": "Rimuovi",
    "addTitle": "Aggiungi criptovaluta",
    "search": "Cerca una moneta...",
    "add": "Aggiungi",
    "notFound": "Nessuna moneta corrispondente.",
    "syncing": "Sincronizzazione...",
    "synced": "Lista sincronizzata",
    "local": "Salvato su questo dispositivo",
    "syncError": "Impossibile sincronizzare la lista"
  },
  nl: {
    "label": "JOUW PERSOONLIJKE LIJST",
    "title": "Volglijst",
    "description": "Volg de cryptovaluta waarin je geïnteresseerd bent.",
    "myCoins": "Mijn cryptovaluta",
    "coins": "munten",
    "emptyTitle": "Je lijst is nog leeg",
    "emptyDescription": "Voeg hieronder cryptovaluta toe om hun prijzen te volgen.",
    "coin": "Munt",
    "price": "Prijs",
    "change": "Wijziging 24 uur",
    "marketCap": "Marktkapitalisatie",
    "remove": "Verwijderen",
    "addTitle": "Cryptovaluta toevoegen",
    "search": "Zoek een munt...",
    "add": "Toevoegen",
    "notFound": "Geen overeenkomende munten gevonden.",
    "syncing": "Synchroniseren...",
    "synced": "Volglijst gesynchroniseerd",
    "local": "Op dit apparaat opgeslagen",
    "syncError": "Volglijst synchroniseren is niet gelukt"
  },
  el: {
    "label": "Η ΠΡΟΣΩΠΙΚΗ ΣΟΥ ΛΙΣΤΑ",
    "title": "Λίστα παρακολούθησης",
    "description": "Παρακολούθησε τα κρυπτονομίσματα που σε ενδιαφέρουν.",
    "myCoins": "Τα κρυπτονομίσματά μου",
    "coins": "νομίσματα",
    "emptyTitle": "Η λίστα σου είναι ακόμη κενή",
    "emptyDescription": "Πρόσθεσε παρακάτω κρυπτονομίσματα για να παρακολουθείς τις τιμές τους.",
    "coin": "Νόμισμα",
    "price": "Τιμή",
    "change": "Μεταβολή 24 ωρών",
    "marketCap": "Κεφαλαιοποίηση αγοράς",
    "remove": "Αφαίρεση",
    "addTitle": "Προσθήκη κρυπτονομίσματος",
    "search": "Αναζήτηση νομίσματος...",
    "add": "Προσθήκη",
    "notFound": "Δεν βρέθηκαν αντίστοιχα νομίσματα.",
    "syncing": "Συγχρονισμός...",
    "synced": "Η λίστα συγχρονίστηκε",
    "local": "Αποθηκεύτηκε σε αυτήν τη συσκευή",
    "syncError": "Δεν ήταν δυνατός ο συγχρονισμός της λίστας"
  },
  sv:     {
        label: "DIN PERSONLIGA LISTA",
        title: "Bevakningslista",
        description: "Följ kryptovalutorna du är intresserad av.",
        myCoins: "Mina kryptovalutor",
        coins: "mynt",
        emptyTitle: "Din lista är tom",
        emptyDescription: "Lägg till kryptovalutor nedan för att följa deras priser.",
        coin: "Mynt",
        price: "Pris",
        change: "Förändring 24 h",
        marketCap: "Marknadsvärde",
        remove: "Ta bort",
        addTitle: "Lägg till kryptovaluta",
        search: "Sök efter ett mynt...",
        add: "Lägg till",
        notFound: "Inga matchande mynt hittades.",
        syncing: "Synkroniserar...",
        synced: "Bevakningslistan har synkroniserats",
        local: "Sparad på den här enheten",
        syncError: "Det gick inte att synkronisera bevakningslistan"
    },
  da:     {
        label: "DIN PERSONLIGE LISTE",
        title: "Overvågningsliste",
        description: "Følg de kryptovalutaer, du er interesseret i.",
        myCoins: "Mine kryptovalutaer",
        coins: "mønter",
        emptyTitle: "Din liste er tom",
        emptyDescription: "Tilføj kryptovalutaer nedenfor for at følge deres priser.",
        coin: "Mønt",
        price: "Pris",
        change: "Ændring 24 t",
        marketCap: "Markedsværdi",
        remove: "Fjern",
        addTitle: "Tilføj kryptovaluta",
        search: "Søg efter en mønt...",
        add: "Tilføj",
        notFound: "Ingen matchende mønter fundet.",
        syncing: "Synkroniserer...",
        synced: "Overvågningslisten er synkroniseret",
        local: "Gemt på denne enhed",
        syncError: "Overvågningslisten kunne ikke synkroniseres"
    },
  no:     {
        label: "DIN PERSONLIGE LISTE",
        title: "Overvåkningsliste",
        description: "Følg kryptovalutaene du er interessert i.",
        myCoins: "Mine kryptovalutaer",
        coins: "mynter",
        emptyTitle: "Listen din er tom",
        emptyDescription: "Legg til kryptovalutaer nedenfor for å følge prisene deres.",
        coin: "Mynt",
        price: "Pris",
        change: "Endring 24 t",
        marketCap: "Markedsverdi",
        remove: "Fjern",
        addTitle: "Legg til kryptovaluta",
        search: "Søk etter en mynt...",
        add: "Legg til",
        notFound: "Fant ingen mynter som samsvarer.",
        syncing: "Synkroniserer...",
        synced: "Overvåkningslisten er synkronisert",
        local: "Lagret på denne enheten",
        syncError: "Kunne ikke synkronisere overvåkningslisten"
    },
  fi:     {
        label: "HENKILÖKOHTAINEN LISTASI",
        title: "Seurantalista",
        description: "Seuraa sinua kiinnostavia kryptovaluuttoja.",
        myCoins: "Omat kryptovaluutat",
        coins: "kolikkoa",
        emptyTitle: "Listasi on tyhjä",
        emptyDescription: "Lisää kryptovaluuttoja alle seurataksesi niiden hintoja.",
        coin: "Kolikko",
        price: "Hinta",
        change: "Muutos 24 h",
        marketCap: "Markkina-arvo",
        remove: "Poista",
        addTitle: "Lisää kryptovaluutta",
        search: "Etsi kolikkoa...",
        add: "Lisää",
        notFound: "Vastaavia kolikoita ei löytynyt.",
        syncing: "Synkronoidaan...",
        synced: "Seurantalista synkronoitu",
        local: "Tallennettu tälle laitteelle",
        syncError: "Seurantalistan synkronointi epäonnistui"
    },
  et:     {
        label: "SINU ISIKLIK LOEND",
        title: "Jälgimisnimekiri",
        description: "Jälgi krüptovaluutasid, mis sind huvitavad.",
        myCoins: "Minu krüptovaluutad",
        coins: "münti",
        emptyTitle: "Sinu nimekiri on tühi",
        emptyDescription: "Lisa allpool krüptovaluutasid, et nende hindu jälgida.",
        coin: "Münt",
        price: "Hind",
        change: "Muutus 24 h",
        marketCap: "Turukapitalisatsioon",
        remove: "Eemalda",
        addTitle: "Lisa krüptovaluuta",
        search: "Otsi münti...",
        add: "Lisa",
        notFound: "Sobivaid münte ei leitud.",
        syncing: "Sünkroonimine...",
        synced: "Jälgimisnimekiri on sünkroonitud",
        local: "Salvestatud sellesse seadmesse",
        syncError: "Jälgimisnimekirja sünkroonimine ebaõnnestus"
    },
  lv:     {
        label: "TAVS PERSONĪGAIS SARAKSTS",
        title: "Novērošanas saraksts",
        description: "Seko kriptovalūtām, kas tevi interesē.",
        myCoins: "Manas kriptovalūtas",
        coins: "monētas",
        emptyTitle: "Tavs saraksts ir tukšs",
        emptyDescription: "Pievieno kriptovalūtas zemāk, lai sekotu to cenām.",
        coin: "Monēta",
        price: "Cena",
        change: "Izmaiņas 24 h",
        marketCap: "Tirgus kapitalizācija",
        remove: "Noņemt",
        addTitle: "Pievienot kriptovalūtu",
        search: "Meklēt monētu...",
        add: "Pievienot",
        notFound: "Atbilstošas monētas nav atrastas.",
        syncing: "Sinhronizē...",
        synced: "Novērošanas saraksts ir sinhronizēts",
        local: "Saglabāts šajā ierīcē",
        syncError: "Neizdevās sinhronizēt novērošanas sarakstu"
    },
  lt:     {
        label: "TAVO ASMENINIS SĄRAŠAS",
        title: "Stebimųjų sąrašas",
        description: "Stebėk tave dominančias kriptovaliutas.",
        myCoins: "Mano kriptovaliutos",
        coins: "monetos",
        emptyTitle: "Tavo sąrašas tuščias",
        emptyDescription: "Pridėk kriptovaliutų žemiau, kad galėtum stebėti jų kainas.",
        coin: "Moneta",
        price: "Kaina",
        change: "Pokytis per 24 val.",
        marketCap: "Rinkos kapitalizacija",
        remove: "Pašalinti",
        addTitle: "Pridėti kriptovaliutą",
        search: "Ieškoti monetos...",
        add: "Pridėti",
        notFound: "Atitinkančių monetų nerasta.",
        syncing: "Sinchronizuojama...",
        synced: "Stebimųjų sąrašas sinchronizuotas",
        local: "Išsaugota šiame įrenginyje",
        syncError: "Nepavyko sinchronizuoti stebimųjų sąrašo"
    },
  en: {
    label: 'YOUR PERSONAL LIST', title: 'Watchlist',
    description: 'Follow the cryptocurrencies you are interested in.',
    myCoins: 'My cryptocurrencies', coins: 'coins',
    emptyTitle: 'Your list is empty',
    emptyDescription: 'Add cryptocurrencies below to follow their prices.',
    coin: 'Coin', price: 'Price', change: '24h Change',
    marketCap: 'Market Cap', remove: 'Remove',
    addTitle: 'Add cryptocurrency', search: 'Search for a coin...',
    add: 'Add', notFound: 'No matching coins found.',
    syncing: 'Synchronizing...', synced: 'Watchlist synchronized',
    local: 'Saved on this device',
    syncError: 'Could not synchronize watchlist'
  },
  sk: {
    label: 'VÁŠ OSOBNÝ ZOZNAM', title: 'Zoznam sledovaných',
    description: 'Sledujte kryptomeny, ktoré vás zaujímajú.',
    myCoins: 'Moje kryptomeny', coins: 'mincí',
    emptyTitle: 'Váš zoznam je prázdny',
    emptyDescription: 'Pridajte nižšie kryptomeny a sledujte ich ceny.',
    coin: 'Kryptomena', price: 'Cena', change: 'Zmena za 24 h',
    marketCap: 'Trhová kapitalizácia', remove: 'Odstrániť',
    addTitle: 'Pridať kryptomenu', search: 'Vyhľadať kryptomenu...',
    add: 'Pridať', notFound: 'Nenašli sa žiadne zodpovedajúce kryptomeny.',
    syncing: 'Synchronizuje sa...', synced: 'Zoznam sledovaných kryptomien bol synchronizovaný',
    local: 'Uložené v tomto zariadení',
    syncError: 'Zoznam sledovaných kryptomien sa nepodarilo synchronizovať'
  },
  hu: {
    label: 'A SAJÁT FIGYELŐLISTÁD', title: 'Figyelőlista',
    description: 'Kövesd azokat a kriptovalutákat, amelyek érdekelnek.',
    myCoins: 'Kriptovalutáim', coins: 'érme',
    emptyTitle: 'A listád még üres',
    emptyDescription: 'Adj hozzá kriptovalutákat lent, hogy követhesd az árfolyamukat.',
    coin: 'Kriptovaluta', price: 'Ár', change: '24 órás változás',
    marketCap: 'Piaci kapitalizáció', remove: 'Eltávolítás',
    addTitle: 'Kriptovaluta hozzáadása', search: 'Kriptovaluta keresése...',
    add: 'Hozzáadás', notFound: 'Nem található megfelelő kriptovaluta.',
    syncing: 'Szinkronizálás...', synced: 'A figyelőlista szinkronizálva',
    local: 'Mentve ezen az eszközön',
    syncError: 'A figyelőlista szinkronizálása nem sikerült'
  },
  hr: {
    label: 'TVOJA OSOBNA LISTA', title: 'Lista praćenja',
    description: 'Pratite kriptovalute koje vas zanimaju.',
    myCoins: 'Moje kriptovalute', coins: 'kovanica',
    emptyTitle: 'Vaša je lista prazna',
    emptyDescription: 'Dodajte kriptovalute u nastavku kako biste pratili njihove cijene.',
    coin: 'Kriptovaluta', price: 'Cijena', change: 'Promjena u 24 h',
    marketCap: 'Tržišna kapitalizacija', remove: 'Ukloni',
    addTitle: 'Dodaj kriptovalutu', search: 'Pretraži kriptovalutu...',
    add: 'Dodaj', notFound: 'Nisu pronađene odgovarajuće kriptovalute.',
    syncing: 'Sinkronizacija...', synced: 'Lista praćenja je sinkronizirana',
    local: 'Spremljeno na ovom uređaju',
    syncError: 'Sinkronizacija liste praćenja nije uspjela'
  },
  sl: {
    label: 'VAŠ OSEBNI SEZNAM', title: 'Seznam za spremljanje',
    description: 'Spremljajte kriptovalute, ki vas zanimajo.',
    myCoins: 'Moje kriptovalute', coins: 'kovancev',
    emptyTitle: 'Vaš seznam je prazen',
    emptyDescription: 'Spodaj dodajte kriptovalute in spremljajte njihove cene.',
    coin: 'Kriptovaluta', price: 'Cena', change: 'Sprememba v 24 urah',
    marketCap: 'Tržna kapitalizacija', remove: 'Odstrani',
    addTitle: 'Dodaj kriptovaluto', search: 'Poišči kriptovaluto...',
    add: 'Dodaj', notFound: 'Ni ustreznih najdenih kriptovalut.',
    syncing: 'Sinhronizacija...', synced: 'Seznam za spremljanje je sinhroniziran',
    local: 'Shranjeno v tej napravi',
    syncError: 'Seznama za spremljanje ni bilo mogoče sinhronizirati'
  },
  bg: {
    label: 'ВАШИЯТ ЛИЧЕН СПИСЪК', title: 'Списък за наблюдение',
    description: 'Следете криптовалутите, които ви интересуват.',
    myCoins: 'Моите криптовалути', coins: 'монети',
    emptyTitle: 'Списъкът ви е празен',
    emptyDescription: 'Добавете криптовалути по-долу, за да следите цените им.',
    coin: 'Криптовалута', price: 'Цена', change: 'Промяна за 24 ч.',
    marketCap: 'Пазарна капитализация', remove: 'Премахни',
    addTitle: 'Добавяне на криптовалута', search: 'Търсене на криптовалута...',
    add: 'Добави', notFound: 'Не са намерени съвпадащи криптовалути.',
    syncing: 'Синхронизиране...', synced: 'Списъкът за наблюдение е синхронизиран',
    local: 'Запазено на това устройство',
    syncError: 'Списъкът за наблюдение не можа да бъде синхронизиран'
  },

  de: {
    label: 'DEINE PERSÖNLICHE LISTE', title: 'Merkliste',
    description: 'Behalte die Kryptowährungen im Blick, die dich interessieren.',
    myCoins: 'Meine Kryptowährungen', coins: 'Coins',
    emptyTitle: 'Deine Liste ist noch leer',
    emptyDescription: 'Füge unten Kryptowährungen hinzu, um ihre Preise zu verfolgen.',
    coin: 'Coin', price: 'Preis', change: 'Änderung 24 Std.',
    marketCap: 'Marktkapitalisierung', remove: 'Entfernen',
    addTitle: 'Kryptowährung hinzufügen', search: 'Coin suchen...',
    add: 'Hinzufügen', notFound: 'Keine passenden Coins gefunden.',
    syncing: 'Synchronisierung...', synced: 'Merkliste synchronisiert',
    local: 'Auf diesem Gerät gespeichert',
    syncError: 'Merkliste konnte nicht synchronisiert werden'
  },
  uk: {
    label: 'ТВІЙ ОСОБИСТИЙ СПИСОК', title: 'Обране',
    description: 'Стеж за криптовалютами, які тебе цікавлять.',
    myCoins: 'Мої криптовалюти', coins: 'монет',
    emptyTitle: 'Список поки порожній',
    emptyDescription: 'Додай криптовалюти нижче, щоб стежити за їхніми цінами.',
    coin: 'Монета', price: 'Ціна', change: 'Зміна за 24 год.',
    marketCap: 'Капіталізація', remove: 'Видалити',
    addTitle: 'Додати криптовалюту', search: 'Знайти монету...',
    add: 'Додати', notFound: 'Відповідних монет не знайдено.',
    syncing: 'Синхронізація...', synced: 'Обране синхронізовано',
    local: 'Збережено на цьому пристрої',
    syncError: 'Не вдалося синхронізувати обране'
  },
  es: {
    label: 'TU LISTA PERSONAL', title: 'Favoritos',
    description: 'Sigue las criptomonedas que te interesan.',
    myCoins: 'Mis criptomonedas', coins: 'monedas',
    emptyTitle: 'Tu lista está vacía',
    emptyDescription: 'Añade criptomonedas abajo para seguir sus precios.',
    coin: 'Moneda', price: 'Precio', change: 'Cambio 24 h',
    marketCap: 'Capitalización', remove: 'Eliminar',
    addTitle: 'Añadir criptomoneda', search: 'Buscar moneda...',
    add: 'Añadir', notFound: 'No se encontraron monedas.',
    syncing: 'Sincronizando...', synced: 'Favoritos sincronizados',
    local: 'Guardado en este dispositivo',
    syncError: 'No se pudieron sincronizar los favoritos'
  },
  fr: {
    label: 'TA LISTE PERSONNELLE', title: 'Favoris',
    description: 'Suis les cryptomonnaies qui t’intéressent.',
    myCoins: 'Mes cryptomonnaies', coins: 'cryptomonnaies',
    emptyTitle: 'Ta liste est vide',
    emptyDescription: 'Ajoute des cryptomonnaies ci-dessous pour suivre leurs prix.',
    coin: 'Monnaie', price: 'Prix', change: 'Variation sur 24 h',
    marketCap: 'Capitalisation', remove: 'Supprimer',
    addTitle: 'Ajouter une cryptomonnaie', search: 'Rechercher une monnaie...',
    add: 'Ajouter', notFound: 'Aucune monnaie correspondante trouvée.',
    syncing: 'Synchronisation...', synced: 'Favoris synchronisés',
    local: 'Enregistré sur cet appareil',
    syncError: 'Impossible de synchroniser les favoris'
  },
  pt: {
    label: 'A TUA LISTA PESSOAL', title: 'Favoritos',
    description: 'Acompanha as criptomoedas que te interessam.',
    myCoins: 'As minhas criptomoedas', coins: 'moedas',
    emptyTitle: 'A tua lista está vazia',
    emptyDescription: 'Adiciona criptomoedas abaixo para acompanhar os preços.',
    coin: 'Moeda', price: 'Preço', change: 'Variação 24 h',
    marketCap: 'Capitalização', remove: 'Remover',
    addTitle: 'Adicionar criptomoeda', search: 'Procurar moeda...',
    add: 'Adicionar', notFound: 'Não foram encontradas moedas.',
    syncing: 'A sincronizar...', synced: 'Favoritos sincronizados',
    local: 'Guardado neste dispositivo',
    syncError: 'Não foi possível sincronizar os favoritos'
  },
  tr: {
    label: 'KİŞİSEL LİSTEN', title: 'İzleme Listesi',
    description: 'İlgilendiğin kripto paraları takip et.',
    myCoins: 'Kripto paralarım', coins: 'coin',
    emptyTitle: 'Listen henüz boş',
    emptyDescription: 'Fiyatlarını takip etmek için aşağıdan kripto para ekle.',
    coin: 'Coin', price: 'Fiyat', change: '24 Saatlik Değişim',
    marketCap: 'Piyasa Değeri', remove: 'Kaldır',
    addTitle: 'Kripto para ekle', search: 'Coin ara...',
    add: 'Ekle', notFound: 'Eşleşen coin bulunamadı.',
    syncing: 'Senkronize ediliyor...', synced: 'Liste senkronize edildi',
    local: 'Bu cihaza kaydedildi',
    syncError: 'Liste senkronize edilemedi'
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

function formatCoinCount(count, language, unit) {
  const mod10 = count % 10
  const mod100 = count % 100

  if (language === 'ru') {
    const word = mod10 === 1 && mod100 !== 11
      ? 'монета'
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? 'монеты'
        : 'монет'
    return `${count} ${word}`
  }

  if (language === 'uk') {
    const word = mod10 === 1 && mod100 !== 11
      ? 'монета'
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? 'монети'
        : 'монет'
    return `${count} ${word}`
  }

  return `${count} ${unit}`
}

function getLocalFavorites() {
  try {
    const saved = JSON.parse(
      localStorage.getItem('coinpilot-watchlist') || '[]'
    )
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function Watchlist({
  user,
  coins = [],
  currency = 'eur',
  language = 'ru'
}) {
  const [favorites, setFavorites] = useState(getLocalFavorites)
  const [search, setSearch] = useState('')
  const [syncStatus, setSyncStatus] = useState('')

  const t = watchlistTranslations[language] || watchlistTranslations.en
  const locale = locales[language] || 'en-US'

  // Загружаем избранное из Supabase и переносим локальный список
  // в аккаунт при первом входе.
  useEffect(() => {
    let cancelled = false

    async function loadFavorites() {
      if (!user?.id) {
        setFavorites(getLocalFavorites())
        setSyncStatus('')
        return
      }

      setSyncStatus('syncing')

      try {
        const localFavorites = getLocalFavorites()

        if (localFavorites.length > 0) {
          const rows = localFavorites.map((coinId) => ({
            user_id: user.id,
            coin_id: coinId
          }))

          const { error: migrationError } = await supabase
            .from('watchlist_items')
            .upsert(rows, { onConflict: 'user_id,coin_id' })

          if (migrationError) throw migrationError
        }

        const { data, error } = await supabase
          .from('watchlist_items')
          .select('coin_id')
          .eq('user_id', user.id)

        if (error) throw error
        if (cancelled) return

        const ids = (data || []).map((item) => item.coin_id)

        setFavorites(ids)
        localStorage.removeItem('coinpilot-watchlist')
        setSyncStatus('synced')
      } catch (error) {
        console.error('Watchlist synchronization:', error)
        if (!cancelled) setSyncStatus('error')
      }
    }

    loadFavorites()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  // Для гостей сохраняем список локально.
  useEffect(() => {
    if (!user?.id) {
      localStorage.setItem(
        'coinpilot-watchlist',
        JSON.stringify(favorites)
      )
    }
  }, [favorites, user?.id])

  async function addFavorite(id) {
    if (favorites.includes(id)) return

    setFavorites((current) => [...current, id])
    setSearch('')

    if (user?.id) {
      const { error } = await supabase
        .from('watchlist_items')
        .upsert(
          { user_id: user.id, coin_id: id },
          { onConflict: 'user_id,coin_id' }
        )

      if (error) {
        console.error('Adding watchlist item:', error)
        setFavorites((current) => current.filter((item) => item !== id))
        setSyncStatus('error')
      } else {
        setSyncStatus('synced')
      }
    }
  }

  async function removeFavorite(id) {
    setFavorites((current) => current.filter((item) => item !== id))

    if (user?.id) {
      const { error } = await supabase
        .from('watchlist_items')
        .delete()
        .eq('user_id', user.id)
        .eq('coin_id', id)

      if (error) {
        console.error('Removing watchlist item:', error)
        setFavorites((current) =>
          current.includes(id) ? current : [...current, id]
        )
        setSyncStatus('error')
      } else {
        setSyncStatus('synced')
      }
    }
  }

  function money(value) {
    if (value == null || !Number.isFinite(Number(value))) {
      return '—'
    }

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumSignificantDigits: 6
    }).format(value)
  }

  function percentage(value) {
    if (value == null || !Number.isFinite(Number(value))) {
      return '—'
    }

    return new Intl.NumberFormat(locale, {
      style: 'percent',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(value) / 100)
  }

  const favoriteCoins = coins.filter((coin) =>
    favorites.includes(coin.id)
  )

  const query = search.trim().toLowerCase()

  const availableCoins = coins
    .filter((coin) => {
      const name = (coin.name || '').toLowerCase()
      const symbol = (coin.symbol || '').toLowerCase()

      return (
        !favorites.includes(coin.id) &&
        (!query || name.includes(query) || symbol.includes(query))
      )
    })
    .slice(0, 10)

  return (
    <main className="watchlist-page">
      <div className="watchlist-heading">
        <p className="watchlist-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.description}</p>

        {syncStatus && (
          <p className="watchlist-sync-status">
            {syncStatus === 'syncing' && t.syncing}
            {syncStatus === 'synced' && t.synced}
            {syncStatus === 'error' && t.syncError}
          </p>
        )}

        {!user && (
          <p className="watchlist-sync-status">{t.local}</p>
        )}
      </div>

      <section className="watchlist-section">
        <div className="watchlist-section-heading">
          <h2>{t.myCoins}</h2>
          <span>{formatCoinCount(favoriteCoins.length, language, t.coins)}</span>
        </div>

        {favoriteCoins.length === 0 ? (
          <div className="watchlist-empty">
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyDescription}</p>
          </div>
        ) : (
          <div className="watchlist-table-wrap">
            <table className="watchlist-table">
              <thead>
                <tr>
                  <th>{t.coin}</th>
                  <th>{t.price}</th>
                  <th>{t.change}</th>
                  <th>{t.marketCap}</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {favoriteCoins.map((coin) => (
                  <tr key={coin.id}>
                    <td>
                      <div className="watchlist-coin">
                        <img src={coin.image} alt={coin.name} />
                        <div>
                          <strong>{coin.name}</strong>
                          <span>{coin.symbol.toUpperCase()}</span>
                        </div>
                      </div>
                    </td>

                    <td>{money(coin.current_price)}</td>

                    <td
                      className={
                        coin.price_change_percentage_24h == null
                          ? ''
                          : coin.price_change_percentage_24h >= 0
                            ? 'positive'
                            : 'negative'
                      }
                    >
                      {percentage(coin.price_change_percentage_24h)}
                    </td>

                    <td>{money(coin.market_cap)}</td>

                    <td>
                      <button
                        className="watchlist-remove"
                        onClick={() => removeFavorite(coin.id)}
                      >
                        {t.remove}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="watchlist-section">
        <h2>{t.addTitle}</h2>

        <input
          className="watchlist-search"
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="watchlist-candidates">
          {availableCoins.map((coin) => (
            <div className="watchlist-candidate" key={coin.id}>
              <div className="watchlist-coin">
                <img src={coin.image} alt={coin.name} />
                <div>
                  <strong>{coin.name}</strong>
                  <span>{coin.symbol.toUpperCase()}</span>
                </div>
              </div>

              <button onClick={() => addFavorite(coin.id)}>
                + {t.add}
              </button>
            </div>
          ))}

          {query && availableCoins.length === 0 && (
            <p className="watchlist-empty-message">{t.notFound}</p>
          )}
        </div>
      </section>
      <GlobalWatchlist user={user} language={language} onOpenMarket={(marketId) => { localStorage.setItem('coinpilot-global-market-selected', marketId); onNavigate?.('global-markets') }} />
    </main>
  )
}
