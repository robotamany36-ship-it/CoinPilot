import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import './Alerts.css'

const alertTranslations = {
  pl: {
    label: "NARZĘDZIA COINPILOT",
    title: "Alerty cenowe",
    subtitle: "Twórz warunki śledzenia cen kryptowalut.",
    newAlert: "Nowy alert",
    enabled: "Powiadomienia push w przeglądarce są połączone.",
    denied: "Powiadomienia są zablokowane w ustawieniach przeglądarki.",
    unsupported: "Ta przeglądarka nie obsługuje powiadomień.",
    enable: "Włącz powiadomienia przeglądarki",
    coin: "Kryptowaluta",
    search: "Znajdź monetę...",
    currentPrice: "Aktualna cena",
    condition: "Warunek",
    above: "Cena wzrośnie do lub powyżej",
    below: "Cena spadnie do lub poniżej",
    targetPrice: "Cena docelowa",
    example: "Na przykład 100000",
    create: "Utwórz alert",
    myAlerts: "Moje alerty",
    empty: "Nie masz jeszcze żadnych alertów cenowych.",
    target: "Cena docelowa",
    status: "Status",
    reached: "Osiągnięto",
    waiting: "Oczekiwanie",
    higher: "Powyżej",
    lower: "Poniżej",
    remove: "Usuń",
    chooseCoin: "Wybierz kryptowalutę.",
    invalidPrice: "Wprowadź prawidłową cenę docelową.",
    disclaimer: "Alerty są sprawdzane przez serwer na podstawie najnowszych danych CoinGecko. Nie są sygnałem handlowym ani gwarancją ceny.",
    notificationBody: "Cena osiągnęła",
    count: "alertów",
    pushError: "Nie udało się włączyć powiadomień push.",
    saveError: "Nie udało się zapisać alertu.",
    loadError: "Nie udało się załadować alertów.",
    removeError: "Nie udało się usunąć alertu."
  },
  cs: {
    label: "NÁSTROJE COINPILOT",
    title: "Cenová upozornění",
    subtitle: "Vytvářejte podmínky pro sledování cen kryptoměn.",
    newAlert: "Nové upozornění",
    enabled: "Oznámení push v prohlížeči jsou připojena.",
    denied: "Oznámení jsou blokována v nastavení prohlížeče.",
    unsupported: "Tento prohlížeč nepodporuje oznámení.",
    enable: "Povolit oznámení prohlížeče",
    coin: "Kryptoměna",
    search: "Najít minci...",
    currentPrice: "Aktuální cena",
    condition: "Podmínka",
    above: "Cena vzroste na nebo nad",
    below: "Cena klesne na nebo pod",
    targetPrice: "Cílová cena",
    example: "Například 100000",
    create: "Vytvořit upozornění",
    myAlerts: "Moje upozornění",
    empty: "Zatím nemáte žádná cenová upozornění.",
    target: "Cílová cena",
    status: "Stav",
    reached: "Dosaženo",
    waiting: "Čekání",
    higher: "Nad",
    lower: "Pod",
    remove: "Odstranit",
    chooseCoin: "Vyberte kryptoměnu.",
    invalidPrice: "Zadejte platnou cílovou cenu.",
    disclaimer: "Upozornění kontroluje server podle nejnovějších dat CoinGecko. Nejde o obchodní signál ani záruku ceny.",
    notificationBody: "Cena dosáhla",
    count: "upozornění",
    pushError: "Nepodařilo se připojit oznámení push.",
    saveError: "Upozornění se nepodařilo uložit.",
    loadError: "Nepodařilo se načíst upozornění.",
    removeError: "Upozornění se nepodařilo odstranit."
  },
  ro: {
    label: "INSTRUMENTE COINPILOT",
    title: "Alerte de preț",
    subtitle: "Creează condiții pentru urmărirea prețurilor criptomonedelor.",
    newAlert: "Alertă nouă",
    enabled: "Notificările push ale browserului sunt conectate.",
    denied: "Notificările sunt blocate în setările browserului.",
    unsupported: "Acest browser nu acceptă notificări.",
    enable: "Activează notificările browserului",
    coin: "Criptomonedă",
    search: "Caută o monedă...",
    currentPrice: "Preț curent",
    condition: "Condiție",
    above: "Prețul crește până la sau peste",
    below: "Prețul scade până la sau sub",
    targetPrice: "Preț țintă",
    example: "De exemplu, 100000",
    create: "Creează alertă",
    myAlerts: "Alertele mele",
    empty: "Nu ai încă alerte de preț.",
    target: "Preț țintă",
    status: "Stare",
    reached: "Atinsă",
    waiting: "În așteptare",
    higher: "Peste",
    lower: "Sub",
    remove: "Elimină",
    chooseCoin: "Selectează o criptomonedă.",
    invalidPrice: "Introdu un preț țintă valid.",
    disclaimer: "Alertele sunt verificate de server pe baza celor mai recente date CoinGecko. Nu reprezintă un semnal de tranzacționare sau o garanție a prețului.",
    notificationBody: "Prețul a atins",
    count: "alerte",
    pushError: "Notificările push nu au putut fi conectate.",
    saveError: "Alerta nu a putut fi salvată.",
    loadError: "Alertele nu au putut fi încărcate.",
    removeError: "Alerta nu a putut fi eliminată."
  },

  ru: {
    label: 'COINPILOT TOOLS',
    title: 'Ценовые уведомления',
    subtitle: 'Создавай условия для отслеживания цены криптовалют.',
    newAlert: 'Новое уведомление',
    enabled: 'Push-уведомления браузера подключены.',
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
    disclaimer: 'Уведомления проверяются сервером по последним данным CoinGecko. Это не торговый сигнал и не гарантия цены.',
    notificationBody: 'Цена достигла',
    count: 'уведомлений',
    pushError: 'Не удалось подключить Push-уведомления.',
    saveError: 'Не удалось сохранить уведомление.',
    loadError: 'Не удалось загрузить уведомления.',
    removeError: 'Не удалось удалить уведомление.'
  },
  it: {
    "label": "STRUMENTI COINPILOT",
    "title": "Avvisi sui prezzi",
    "subtitle": "Crea condizioni per monitorare i prezzi delle criptovalute.",
    "newAlert": "Nuovo avviso",
    "enabled": "Le notifiche push del browser sono collegate.",
    "denied": "Le notifiche sono bloccate nelle impostazioni del browser.",
    "unsupported": "Questo browser non supporta le notifiche.",
    "enable": "Attiva le notifiche del browser",
    "coin": "Criptovaluta",
    "search": "Cerca una moneta...",
    "currentPrice": "Prezzo attuale",
    "condition": "Condizione",
    "above": "Il prezzo sale a o oltre",
    "below": "Il prezzo scende a o sotto",
    "targetPrice": "Prezzo obiettivo",
    "example": "Ad esempio, 100000",
    "create": "Crea avviso",
    "myAlerts": "I miei avvisi",
    "empty": "Non hai ancora avvisi sui prezzi.",
    "target": "Prezzo obiettivo",
    "status": "Stato",
    "reached": "Raggiunto",
    "waiting": "In attesa",
    "higher": "Sopra",
    "lower": "Sotto",
    "remove": "Rimuovi",
    "chooseCoin": "Scegli una criptovaluta.",
    "invalidPrice": "Inserisci un prezzo obiettivo valido.",
    "disclaimer": "Gli avvisi vengono controllati dal server usando gli ultimi dati CoinGecko. Non sono segnali di trading né garanzie di prezzo.",
    "notificationBody": "Prezzo raggiunto",
    "count": "avvisi",
    "pushError": "Impossibile collegare le notifiche push.",
    "saveError": "Impossibile salvare l'avviso.",
    "loadError": "Impossibile caricare gli avvisi.",
    "removeError": "Impossibile rimuovere l'avviso."
  },
  nl: {
    "label": "COINPILOT-HULPMIDDELEN",
    "title": "Prijsalerts",
    "subtitle": "Stel voorwaarden in om cryptoprijzen te volgen.",
    "newAlert": "Nieuwe alert",
    "enabled": "Browserpushmeldingen zijn verbonden.",
    "denied": "Meldingen zijn geblokkeerd in je browserinstellingen.",
    "unsupported": "Deze browser ondersteunt geen meldingen.",
    "enable": "Browsermeldingen inschakelen",
    "coin": "Cryptovaluta",
    "search": "Zoek een munt...",
    "currentPrice": "Huidige prijs",
    "condition": "Voorwaarde",
    "above": "Prijs stijgt tot of boven",
    "below": "Prijs daalt tot of onder",
    "targetPrice": "Doelprijs",
    "example": "Bijvoorbeeld 100000",
    "create": "Alert aanmaken",
    "myAlerts": "Mijn alerts",
    "empty": "Je hebt nog geen prijsalerts.",
    "target": "Doelprijs",
    "status": "Status",
    "reached": "Bereikt",
    "waiting": "In afwachting",
    "higher": "Boven",
    "lower": "Onder",
    "remove": "Verwijderen",
    "chooseCoin": "Kies een cryptovaluta.",
    "invalidPrice": "Voer een geldige doelprijs in.",
    "disclaimer": "Alerts worden door de server gecontroleerd met de nieuwste CoinGecko-gegevens. Dit is geen handelssignaal of prijsgarantie.",
    "notificationBody": "Prijs bereikt",
    "count": "alerts",
    "pushError": "Pushmeldingen verbinden is niet gelukt.",
    "saveError": "Alert opslaan is niet gelukt.",
    "loadError": "Alerts laden is niet gelukt.",
    "removeError": "Alert verwijderen is niet gelukt."
  },
  el: {
    "label": "ΕΡΓΑΛΕΙΑ COINPILOT",
    "title": "Ειδοποιήσεις τιμών",
    "subtitle": "Δημιούργησε συνθήκες παρακολούθησης τιμών κρυπτονομισμάτων.",
    "newAlert": "Νέα ειδοποίηση",
    "enabled": "Οι ειδοποιήσεις push του προγράμματος περιήγησης είναι συνδεδεμένες.",
    "denied": "Οι ειδοποιήσεις είναι αποκλεισμένες στις ρυθμίσεις του προγράμματος περιήγησης.",
    "unsupported": "Αυτό το πρόγραμμα περιήγησης δεν υποστηρίζει ειδοποιήσεις.",
    "enable": "Ενεργοποίηση ειδοποιήσεων προγράμματος περιήγησης",
    "coin": "Κρυπτονόμισμα",
    "search": "Αναζήτηση νομίσματος...",
    "currentPrice": "Τρέχουσα τιμή",
    "condition": "Συνθήκη",
    "above": "Η τιμή ανεβαίνει στο ή πάνω από",
    "below": "Η τιμή πέφτει στο ή κάτω από",
    "targetPrice": "Τιμή στόχος",
    "example": "Για παράδειγμα, 100000",
    "create": "Δημιουργία ειδοποίησης",
    "myAlerts": "Οι ειδοποιήσεις μου",
    "empty": "Δεν έχεις ακόμη ειδοποιήσεις τιμών.",
    "target": "Τιμή στόχος",
    "status": "Κατάσταση",
    "reached": "Επιτεύχθηκε",
    "waiting": "Σε αναμονή",
    "higher": "Πάνω από",
    "lower": "Κάτω από",
    "remove": "Αφαίρεση",
    "chooseCoin": "Επίλεξε ένα κρυπτονόμισμα.",
    "invalidPrice": "Εισήγαγε έγκυρη τιμή στόχο.",
    "disclaimer": "Οι ειδοποιήσεις ελέγχονται από τον διακομιστή με τα πιο πρόσφατα δεδομένα CoinGecko. Δεν αποτελούν σήμα συναλλαγών ή εγγύηση τιμής.",
    "notificationBody": "Η τιμή επιτεύχθηκε",
    "count": "ειδοποιήσεις",
    "pushError": "Δεν ήταν δυνατή η σύνδεση των ειδοποιήσεων push.",
    "saveError": "Δεν ήταν δυνατή η αποθήκευση της ειδοποίησης.",
    "loadError": "Δεν ήταν δυνατή η φόρτωση των ειδοποιήσεων.",
    "removeError": "Δεν ήταν δυνατή η αφαίρεση της ειδοποίησης."
  },
  sv:     {
        label: "COINPILOT-VERKTYG",
        title: "Prisaviseringar",
        subtitle: "Skapa villkor för att följa kryptovalutapriser.",
        newAlert: "Ny avisering",
        enabled: "Webbläsarens pushaviseringar är anslutna.",
        denied: "Aviseringar är blockerade i webbläsarens inställningar.",
        unsupported: "Den här webbläsaren stöder inte aviseringar.",
        enable: "Aktivera webbläsaraviseringar",
        coin: "Kryptovaluta",
        search: "Sök efter ett mynt...",
        currentPrice: "Aktuellt pris",
        condition: "Villkor",
        above: "Priset stiger till eller över",
        below: "Priset sjunker till eller under",
        targetPrice: "Målpris",
        example: "Till exempel 100000",
        create: "Skapa avisering",
        myAlerts: "Mina aviseringar",
        empty: "Du har inga prisaviseringar ännu.",
        target: "Målpris",
        status: "Status",
        reached: "Uppnått",
        waiting: "Väntar",
        higher: "Över",
        lower: "Under",
        remove: "Ta bort",
        chooseCoin: "Välj en kryptovaluta.",
        invalidPrice: "Ange ett giltigt målpris.",
        disclaimer: "Aviseringar kontrolleras av servern med de senaste uppgifterna från CoinGecko. De är inte handelssignaler eller prisgarantier.",
        notificationBody: "Priset har nått målet",
        count: "aviseringar",
        pushError: "Det gick inte att ansluta pushaviseringar.",
        saveError: "Det gick inte att spara aviseringen.",
        loadError: "Det gick inte att läsa in aviseringarna.",
        removeError: "Det gick inte att ta bort aviseringen."
    },
  da:     {
        label: "COINPILOT-VÆRKTØJER",
        title: "Prisalarmer",
        subtitle: "Opret betingelser for at følge kryptovalutapriser.",
        newAlert: "Ny alarm",
        enabled: "Browserens pushmeddelelser er tilsluttet.",
        denied: "Meddelelser er blokeret i browserens indstillinger.",
        unsupported: "Denne browser understøtter ikke meddelelser.",
        enable: "Aktivér browsermeddelelser",
        coin: "Kryptovaluta",
        search: "Søg efter en mønt...",
        currentPrice: "Aktuel pris",
        condition: "Betingelse",
        above: "Prisen stiger til eller over",
        below: "Prisen falder til eller under",
        targetPrice: "Målpris",
        example: "For eksempel 100000",
        create: "Opret alarm",
        myAlerts: "Mine alarmer",
        empty: "Du har ingen prisalarmer endnu.",
        target: "Målpris",
        status: "Status",
        reached: "Nået",
        waiting: "Venter",
        higher: "Over",
        lower: "Under",
        remove: "Fjern",
        chooseCoin: "Vælg en kryptovaluta.",
        invalidPrice: "Indtast en gyldig målpris.",
        disclaimer: "Alarmer kontrolleres af serveren med de nyeste CoinGecko-data. De er ikke handelssignaler eller en prisgaranti.",
        notificationBody: "Prisen har nået målet",
        count: "alarmer",
        pushError: "Pushmeddelelser kunne ikke tilsluttes.",
        saveError: "Alarmen kunne ikke gemmes.",
        loadError: "Alarmerne kunne ikke indlæses.",
        removeError: "Alarmen kunne ikke fjernes."
    },
  no:     {
        label: "COINPILOT-VERKTØY",
        title: "Prisvarsler",
        subtitle: "Opprett vilkår for å følge kryptovalutapriser.",
        newAlert: "Nytt varsel",
        enabled: "Pushvarsler i nettleseren er tilkoblet.",
        denied: "Varsler er blokkert i nettleserinnstillingene.",
        unsupported: "Denne nettleseren støtter ikke varsler.",
        enable: "Aktiver nettleservarsler",
        coin: "Kryptovaluta",
        search: "Søk etter en mynt...",
        currentPrice: "Gjeldende pris",
        condition: "Vilkår",
        above: "Prisen stiger til eller over",
        below: "Prisen faller til eller under",
        targetPrice: "Målpris",
        example: "For eksempel 100000",
        create: "Opprett varsel",
        myAlerts: "Mine varsler",
        empty: "Du har ingen prisvarsler ennå.",
        target: "Målpris",
        status: "Status",
        reached: "Nådd",
        waiting: "Venter",
        higher: "Over",
        lower: "Under",
        remove: "Fjern",
        chooseCoin: "Velg en kryptovaluta.",
        invalidPrice: "Skriv inn en gyldig målpris.",
        disclaimer: "Varsler kontrolleres av serveren med de nyeste CoinGecko-dataene. De er ikke handelssignaler eller en prisgaranti.",
        notificationBody: "Prisen har nådd målet",
        count: "varsler",
        pushError: "Kunne ikke koble til pushvarsler.",
        saveError: "Kunne ikke lagre varselet.",
        loadError: "Kunne ikke laste inn varsler.",
        removeError: "Kunne ikke fjerne varselet."
    },
  fi:     {
        label: "COINPILOT-TYÖKALUT",
        title: "Hintahälytykset",
        subtitle: "Luo ehtoja kryptovaluuttojen hintojen seuraamiseen.",
        newAlert: "Uusi hälytys",
        enabled: "Selaimen push-ilmoitukset on yhdistetty.",
        denied: "Ilmoitukset on estetty selaimen asetuksissa.",
        unsupported: "Tämä selain ei tue ilmoituksia.",
        enable: "Ota selaimen ilmoitukset käyttöön",
        coin: "Kryptovaluutta",
        search: "Etsi kolikkoa...",
        currentPrice: "Nykyinen hinta",
        condition: "Ehto",
        above: "Hinta nousee tasolle tai sen yli",
        below: "Hinta laskee tasolle tai sen alle",
        targetPrice: "Tavoitehinta",
        example: "Esimerkiksi 100000",
        create: "Luo hälytys",
        myAlerts: "Omat hälytykset",
        empty: "Sinulla ei ole vielä hintahälytyksiä.",
        target: "Tavoitehinta",
        status: "Tila",
        reached: "Saavutettu",
        waiting: "Odottaa",
        higher: "Yli",
        lower: "Alle",
        remove: "Poista",
        chooseCoin: "Valitse kryptovaluutta.",
        invalidPrice: "Anna kelvollinen tavoitehinta.",
        disclaimer: "Palvelin tarkistaa hälytykset uusimpien CoinGecko-tietojen perusteella. Ne eivät ole kaupankäyntisignaaleja eivätkä hintatakuita.",
        notificationBody: "Hinta saavutti tavoitteen",
        count: "hälytystä",
        pushError: "Push-ilmoitusten yhdistäminen epäonnistui.",
        saveError: "Hälytystä ei voitu tallentaa.",
        loadError: "Hälytyksiä ei voitu ladata.",
        removeError: "Hälytystä ei voitu poistaa."
    },
  et:     {
        label: "COINPILOTI TÖÖRIISTAD",
        title: "Hinnateavitused",
        subtitle: "Loo tingimused krüptovaluutade hindade jälgimiseks.",
        newAlert: "Uus teavitus",
        enabled: "Brauseri tõuketeavitused on ühendatud.",
        denied: "Teavitused on brauseri seadetes blokeeritud.",
        unsupported: "See brauser ei toeta teavitusi.",
        enable: "Luba brauseri teavitused",
        coin: "Krüptovaluuta",
        search: "Otsi münti...",
        currentPrice: "Praegune hind",
        condition: "Tingimus",
        above: "Hind tõuseb tasemele või üle selle",
        below: "Hind langeb tasemele või alla selle",
        targetPrice: "Siht hind",
        example: "Näiteks 100000",
        create: "Loo teavitus",
        myAlerts: "Minu teavitused",
        empty: "Sul pole veel hinnateavitusi.",
        target: "Siht hind",
        status: "Olek",
        reached: "Saavutatud",
        waiting: "Ootel",
        higher: "Üle",
        lower: "Alla",
        remove: "Eemalda",
        chooseCoin: "Vali krüptovaluuta.",
        invalidPrice: "Sisesta kehtiv sihthind.",
        disclaimer: "Server kontrollib teavitusi CoinGecko uusimate andmete põhjal. Need ei ole kauplemissignaalid ega hinnagarantiid.",
        notificationBody: "Hind jõudis sihttasemeni",
        count: "teavitust",
        pushError: "Tõuketeavitusi ei õnnestunud ühendada.",
        saveError: "Teavitust ei õnnestunud salvestada.",
        loadError: "Teavitusi ei õnnestunud laadida.",
        removeError: "Teavitust ei õnnestunud eemaldada."
    },
  lv:     {
        label: "COINPILOT RĪKI",
        title: "Cenu brīdinājumi",
        subtitle: "Izveido nosacījumus kriptovalūtu cenu uzraudzībai.",
        newAlert: "Jauns brīdinājums",
        enabled: "Pārlūka push paziņojumi ir savienoti.",
        denied: "Paziņojumi ir bloķēti pārlūka iestatījumos.",
        unsupported: "Šis pārlūks neatbalsta paziņojumus.",
        enable: "Iespējot pārlūka paziņojumus",
        coin: "Kriptovalūta",
        search: "Meklēt monētu...",
        currentPrice: "Pašreizējā cena",
        condition: "Nosacījums",
        above: "Cena pieaug līdz vai virs",
        below: "Cena samazinās līdz vai zem",
        targetPrice: "Mērķa cena",
        example: "Piemēram, 100000",
        create: "Izveidot brīdinājumu",
        myAlerts: "Mani brīdinājumi",
        empty: "Tev vēl nav cenu brīdinājumu.",
        target: "Mērķa cena",
        status: "Statuss",
        reached: "Sasniegts",
        waiting: "Gaida",
        higher: "Virs",
        lower: "Zem",
        remove: "Noņemt",
        chooseCoin: "Izvēlies kriptovalūtu.",
        invalidPrice: "Ievadi derīgu mērķa cenu.",
        disclaimer: "Serveris pārbauda brīdinājumus, izmantojot jaunākos CoinGecko datus. Tie nav tirdzniecības signāli vai cenas garantija.",
        notificationBody: "Cena sasniedza mērķi",
        count: "brīdinājumi",
        pushError: "Neizdevās izveidot push paziņojumu savienojumu.",
        saveError: "Neizdevās saglabāt brīdinājumu.",
        loadError: "Neizdevās ielādēt brīdinājumus.",
        removeError: "Neizdevās noņemt brīdinājumu."
    },
  lt:     {
        label: "COINPILOT ĮRANKIAI",
        title: "Kainų įspėjimai",
        subtitle: "Sukurk sąlygas kriptovaliutų kainoms stebėti.",
        newAlert: "Naujas įspėjimas",
        enabled: "Naršyklės tiesioginiai pranešimai prijungti.",
        denied: "Pranešimai užblokuoti naršyklės nustatymuose.",
        unsupported: "Ši naršyklė nepalaiko pranešimų.",
        enable: "Įjungti naršyklės pranešimus",
        coin: "Kriptovaliuta",
        search: "Ieškoti monetos...",
        currentPrice: "Dabartinė kaina",
        condition: "Sąlyga",
        above: "Kaina pakyla iki arba virš",
        below: "Kaina nukrenta iki arba žemiau",
        targetPrice: "Tikslinė kaina",
        example: "Pavyzdžiui, 100000",
        create: "Sukurti įspėjimą",
        myAlerts: "Mano įspėjimai",
        empty: "Kol kas neturi kainų įspėjimų.",
        target: "Tikslinė kaina",
        status: "Būsena",
        reached: "Pasiekta",
        waiting: "Laukiama",
        higher: "Virš",
        lower: "Žemiau",
        remove: "Pašalinti",
        chooseCoin: "Pasirink kriptovaliutą.",
        invalidPrice: "Įvesk tinkamą tikslinę kainą.",
        disclaimer: "Serveris tikrina įspėjimus pagal naujausius CoinGecko duomenis. Tai nėra prekybos signalai ar kainos garantija.",
        notificationBody: "Kaina pasiekė tikslą",
        count: "įspėjimai",
        pushError: "Nepavyko prijungti tiesioginių pranešimų.",
        saveError: "Nepavyko išsaugoti įspėjimo.",
        loadError: "Nepavyko įkelti įspėjimų.",
        removeError: "Nepavyko pašalinti įspėjimo."
    },
  en: {
    label: 'COINPILOT TOOLS',
    title: 'Price alerts',
    subtitle: 'Create conditions to track cryptocurrency prices.',
    newAlert: 'New alert',
    enabled: 'Browser push notifications are connected.',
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
    disclaimer: 'Alerts are checked by the server using the latest CoinGecko data. This is not a trading signal or a price guarantee.',
    notificationBody: 'Price reached',
    count: 'alerts',
    pushError: 'Could not connect push notifications.',
    saveError: 'Could not save the alert.',
    loadError: 'Could not load alerts.',
    removeError: 'Could not remove the alert.'
  },
  sk: {
    label: 'NÁSTROJE COINPILOT',
    title: 'Cenové upozornenia',
    subtitle: 'Vytvárajte podmienky na sledovanie cien kryptomien.',
    newAlert: 'Nové upozornenie',
    enabled: 'Push notifikácie v prehliadači sú pripojené.',
    denied: 'Notifikácie sú zablokované v nastaveniach prehliadača.',
    unsupported: 'Tento prehliadač nepodporuje notifikácie.',
    enable: 'Zapnúť notifikácie prehliadača',
    coin: 'Kryptomena',
    search: 'Vyhľadať kryptomenu...',
    currentPrice: 'Aktuálna cena',
    condition: 'Podmienka',
    above: 'Cena stúpne na alebo nad',
    below: 'Cena klesne na alebo pod',
    targetPrice: 'Cieľová cena',
    example: 'Napríklad 100000',
    create: 'Vytvoriť upozornenie',
    myAlerts: 'Moje upozornenia',
    empty: 'Zatiaľ nemáte žiadne cenové upozornenia.',
    target: 'Cieľová cena',
    status: 'Stav',
    reached: 'Dosiahnuté',
    waiting: 'Čaká sa',
    higher: 'Nad',
    lower: 'Pod',
    remove: 'Odstrániť',
    chooseCoin: 'Vyberte kryptomenu.',
    invalidPrice: 'Zadajte platnú cieľovú cenu.',
    disclaimer: 'Server kontroluje upozornenia pomocou najnovších údajov CoinGecko. Nejde o obchodný signál ani záruku ceny.',
    notificationBody: 'Cena dosiahla',
    count: 'upozornení',
    pushError: 'Push notifikácie sa nepodarilo pripojiť.',
    saveError: 'Upozornenie sa nepodarilo uložiť.',
    loadError: 'Upozornenia sa nepodarilo načítať.',
    removeError: 'Upozornenie sa nepodarilo odstrániť.'
  },
  hu: {
    label: 'COINPILOT ESZKÖZÖK',
    title: 'Árértesítések',
    subtitle: 'Hozz létre feltételeket a kriptovaluta-árfolyamok követéséhez.',
    newAlert: 'Új értesítés',
    enabled: 'A böngészős push értesítések csatlakoztatva vannak.',
    denied: 'Az értesítések le vannak tiltva a böngésző beállításaiban.',
    unsupported: 'Ez a böngésző nem támogatja az értesítéseket.',
    enable: 'Böngészőértesítések engedélyezése',
    coin: 'Kriptovaluta',
    search: 'Kriptovaluta keresése...',
    currentPrice: 'Aktuális ár',
    condition: 'Feltétel',
    above: 'Az ár eléri vagy meghaladja',
    below: 'Az ár eléri vagy alulmúlja',
    targetPrice: 'Célár',
    example: 'Például 100000',
    create: 'Értesítés létrehozása',
    myAlerts: 'Értesítéseim',
    empty: 'Még nincsenek árértesítéseid.',
    target: 'Célár',
    status: 'Állapot',
    reached: 'Elérte',
    waiting: 'Várakozás',
    higher: 'Felett',
    lower: 'Alatt',
    remove: 'Eltávolítás',
    chooseCoin: 'Válassz kriptovalutát.',
    invalidPrice: 'Adj meg érvényes célárat.',
    disclaimer: 'A szerver a legfrissebb CoinGecko-adatok alapján ellenőrzi az értesítéseket. Ez nem kereskedési jelzés és nem árgarancia.',
    notificationBody: 'Az ár elérte',
    count: 'értesítés',
    pushError: 'A push értesítéseket nem sikerült csatlakoztatni.',
    saveError: 'Az értesítést nem sikerült menteni.',
    loadError: 'Az értesítéseket nem sikerült betölteni.',
    removeError: 'Az értesítést nem sikerült eltávolítani.'
  },
  hr: {
    label: 'COINPILOT ALATI',
    title: 'Cjenovna upozorenja',
    subtitle: 'Izradite uvjete za praćenje cijena kriptovaluta.',
    newAlert: 'Novo upozorenje',
    enabled: 'Push obavijesti preglednika su povezane.',
    denied: 'Obavijesti su blokirane u postavkama preglednika.',
    unsupported: 'Ovaj preglednik ne podržava obavijesti.',
    enable: 'Omogući obavijesti preglednika',
    coin: 'Kriptovaluta',
    search: 'Pretraži kriptovalutu...',
    currentPrice: 'Trenutačna cijena',
    condition: 'Uvjet',
    above: 'Cijena poraste do ili iznad',
    below: 'Cijena padne do ili ispod',
    targetPrice: 'Ciljana cijena',
    example: 'Na primjer 100000',
    create: 'Izradi upozorenje',
    myAlerts: 'Moja upozorenja',
    empty: 'Još nemate upozorenja o cijeni.',
    target: 'Ciljana cijena',
    status: 'Status',
    reached: 'Dosegnuto',
    waiting: 'Na čekanju',
    higher: 'Iznad',
    lower: 'Ispod',
    remove: 'Ukloni',
    chooseCoin: 'Odaberite kriptovalutu.',
    invalidPrice: 'Unesite valjanu ciljanu cijenu.',
    disclaimer: 'Poslužitelj provjerava upozorenja pomoću najnovijih podataka CoinGecka. Ovo nije signal za trgovanje ni jamstvo cijene.',
    notificationBody: 'Cijena je dosegnula',
    count: 'upozorenja',
    pushError: 'Nije moguće povezati push obavijesti.',
    saveError: 'Nije moguće spremiti upozorenje.',
    loadError: 'Nije moguće učitati upozorenja.',
    removeError: 'Nije moguće ukloniti upozorenje.'
  },
  sl: {
    label: 'ORODJA COINPILOT',
    title: 'Cenovna opozorila',
    subtitle: 'Ustvarite pogoje za spremljanje cen kriptovalut.',
    newAlert: 'Novo opozorilo',
    enabled: 'Potisna obvestila brskalnika so povezana.',
    denied: 'Obvestila so blokirana v nastavitvah brskalnika.',
    unsupported: 'Ta brskalnik ne podpira obvestil.',
    enable: 'Omogoči obvestila brskalnika',
    coin: 'Kriptovaluta',
    search: 'Poišči kriptovaluto...',
    currentPrice: 'Trenutna cena',
    condition: 'Pogoj',
    above: 'Cena naraste na ali nad',
    below: 'Cena pade na ali pod',
    targetPrice: 'Ciljna cena',
    example: 'Na primer 100000',
    create: 'Ustvari opozorilo',
    myAlerts: 'Moja opozorila',
    empty: 'Za zdaj še nimate cenovnih opozoril.',
    target: 'Ciljna cena',
    status: 'Stanje',
    reached: 'Doseženo',
    waiting: 'Čakanje',
    higher: 'Nad',
    lower: 'Pod',
    remove: 'Odstrani',
    chooseCoin: 'Izberite kriptovaluto.',
    invalidPrice: 'Vnesite veljavno ciljno ceno.',
    disclaimer: 'Strežnik preverja opozorila z najnovejšimi podatki CoinGecko. To ni trgovalni signal ali jamstvo cene.',
    notificationBody: 'Cena je dosegla',
    count: 'opozoril',
    pushError: 'Potisnih obvestil ni bilo mogoče povezati.',
    saveError: 'Opozorila ni bilo mogoče shraniti.',
    loadError: 'Opozoril ni bilo mogoče naložiti.',
    removeError: 'Opozorila ni bilo mogoče odstraniti.'
  },
  bg: {
    label: 'ИНСТРУМЕНТИ НА COINPILOT',
    title: 'Ценови известия',
    subtitle: 'Създавайте условия за проследяване на цените на криптовалутите.',
    newAlert: 'Ново известие',
    enabled: 'Push известията в браузъра са свързани.',
    denied: 'Известията са блокирани в настройките на браузъра.',
    unsupported: 'Този браузър не поддържа известия.',
    enable: 'Активиране на известията в браузъра',
    coin: 'Криптовалута',
    search: 'Търсене на криптовалута...',
    currentPrice: 'Текуща цена',
    condition: 'Условие',
    above: 'Цената се покачва до или над',
    below: 'Цената спада до или под',
    targetPrice: 'Целева цена',
    example: 'Например 100000',
    create: 'Създай известие',
    myAlerts: 'Моите известия',
    empty: 'Все още нямате ценови известия.',
    target: 'Целева цена',
    status: 'Статус',
    reached: 'Достигнато',
    waiting: 'Изчакване',
    higher: 'Над',
    lower: 'Под',
    remove: 'Премахни',
    chooseCoin: 'Изберете криптовалута.',
    invalidPrice: 'Въведете валидна целева цена.',
    disclaimer: 'Сървърът проверява известията чрез най-новите данни от CoinGecko. Това не е сигнал за търговия или гаранция за цена.',
    notificationBody: 'Цената достигна',
    count: 'известия',
    pushError: 'Push известията не могат да бъдат свързани.',
    saveError: 'Известието не може да бъде запазено.',
    loadError: 'Известията не могат да бъдат заредени.',
    removeError: 'Известието не може да бъде премахнато.'
  },

  de: {
    label: 'COINPILOT TOOLS',
    title: 'Preisalarme',
    subtitle: 'Erstelle Bedingungen zur Überwachung von Kryptowährungspreisen.',
    newAlert: 'Neuer Alarm',
    enabled: 'Browser-Push-Benachrichtigungen sind verbunden.',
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
    disclaimer: 'Alarme werden vom Server anhand der neuesten CoinGecko-Daten geprüft. Dies ist kein Handelssignal und keine Preisgarantie.',
    notificationBody: 'Preis erreicht',
    count: 'Alarme',
    pushError: 'Push-Benachrichtigungen konnten nicht verbunden werden.',
    saveError: 'Alarm konnte nicht gespeichert werden.',
    loadError: 'Alarme konnten nicht geladen werden.',
    removeError: 'Alarm konnte nicht gelöscht werden.'
  },
  uk: {
    label: 'ІНСТРУМЕНТИ COINPILOT',
    title: 'Цінові сповіщення',
    subtitle: 'Створюй умови для відстеження цін криптовалют.',
    newAlert: 'Нове сповіщення',
    enabled: 'Push-сповіщення браузера підключені.',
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
    disclaimer: 'Сповіщення перевіряються сервером за останніми даними CoinGecko. Це не торговий сигнал і не гарантія ціни.',
    notificationBody: 'Ціна досягла',
    count: 'сповіщень',
    pushError: 'Не вдалося підключити Push-сповіщення.',
    saveError: 'Не вдалося зберегти сповіщення.',
    loadError: 'Не вдалося завантажити сповіщення.',
    removeError: 'Не вдалося видалити сповіщення.'
  },
  es: {
    label: 'HERRAMIENTAS COINPILOT',
    title: 'Alertas de precio',
    subtitle: 'Crea condiciones para seguir los precios de las criptomonedas.',
    newAlert: 'Nueva alerta',
    enabled: 'Las notificaciones push están conectadas.',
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
    disclaimer: 'El servidor comprueba las alertas con los últimos datos de CoinGecko. No es una señal de trading ni una garantía de precio.',
    notificationBody: 'El precio ha alcanzado',
    count: 'alertas',
    pushError: 'No se pudieron conectar las notificaciones push.',
    saveError: 'No se pudo guardar la alerta.',
    loadError: 'No se pudieron cargar las alertas.',
    removeError: 'No se pudo eliminar la alerta.'
  },
  fr: {
    label: 'OUTILS COINPILOT',
    title: 'Alertes de prix',
    subtitle: 'Crée des conditions pour suivre les prix des cryptomonnaies.',
    newAlert: 'Nouvelle alerte',
    enabled: 'Les notifications push sont connectées.',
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
    disclaimer: 'Le serveur vérifie les alertes avec les dernières données CoinGecko. Il ne s’agit pas d’un signal de trading ni d’une garantie de prix.',
    notificationBody: 'Le prix a atteint',
    count: 'alertes',
    pushError: 'Impossible de connecter les notifications push.',
    saveError: 'Impossible d’enregistrer l’alerte.',
    loadError: 'Impossible de charger les alertes.',
    removeError: 'Impossible de supprimer l’alerte.'
  },
  pt: {
    label: 'FERRAMENTAS COINPILOT',
    title: 'Alertas de preço',
    subtitle: 'Cria condições para acompanhar os preços das criptomoedas.',
    newAlert: 'Novo alerta',
    enabled: 'As notificações push estão conectadas.',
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
    disclaimer: 'O servidor verifica os alertas com os dados mais recentes do CoinGecko. Isto não é um sinal de negociação nem uma garantia de preço.',
    notificationBody: 'O preço atingiu',
    count: 'alertas',
    pushError: 'Não foi possível conectar as notificações push.',
    saveError: 'Não foi possível guardar o alerta.',
    loadError: 'Não foi possível carregar os alertas.',
    removeError: 'Não foi possível remover o alerta.'
  },
  tr: {
    label: 'COINPILOT ARAÇLARI',
    title: 'Fiyat Uyarıları',
    subtitle: 'Kripto para fiyatlarını takip etmek için koşullar oluştur.',
    newAlert: 'Yeni uyarı',
    enabled: 'Push bildirimleri bağlandı.',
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
    disclaimer: 'Uyarılar sunucu tarafından en son CoinGecko verileriyle kontrol edilir. Bu bir işlem sinyali veya fiyat garantisi değildir.',
    notificationBody: 'Fiyat ulaştı',
    count: 'uyarı',
    pushError: 'Push bildirimleri bağlanamadı.',
    saveError: 'Uyarı kaydedilemedi.',
    loadError: 'Uyarılar yüklenemedi.',
    removeError: 'Uyarı silinemedi.'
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

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)

  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)

  return Uint8Array.from(
    [...rawData].map((char) => char.charCodeAt(0))
  )
}

function mapDatabaseAlert(row) {
  return {
    id: row.id,
    coinId: row.coin_id,
    coinName: row.coin_name,
    symbol: row.symbol,
    targetPrice: Number(row.target_price),
    condition: row.condition,
    createdAt: row.created_at,
    notified: row.notified
  }
}

export default function Alerts({
  user,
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

  const [alertsLoaded, setAlertsLoaded] = useState(false)
  const [coinId, setCoinId] = useState('bitcoin')
  const [targetPrice, setTargetPrice] = useState('')
  const [condition, setCondition] = useState('above')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [pushConnected, setPushConnected] = useState(false)
  const [pushLoading, setPushLoading] = useState(false)

  const [permission, setPermission] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      'Notification' in window
    ) {
      return Notification.permission
    }

    return 'unsupported'
  })

  const notifiedIds = useRef(new Set())

  const t = alertTranslations[language] || alertTranslations.en
  const locale = locales[language] || 'en-US'

  // Загружаем уведомления пользователя из Supabase.
  useEffect(() => {
    let cancelled = false

    async function loadAlerts() {
      if (!user?.id) {
        setAlertsLoaded(true)
        return
      }

      setAlertsLoaded(false)

      const { data, error: loadError } = await supabase
        .from('price_alerts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (cancelled) return

      if (loadError) {
        console.error('CoinPilot alerts load error:', loadError)
        setError(t.loadError)
        setAlertsLoaded(true)
        return
      }

      setAlerts((data || []).map(mapDatabaseAlert))
      setAlertsLoaded(true)
    }

    loadAlerts()

    return () => {
      cancelled = true
    }
  }, [user?.id, t.loadError])

  // Для режима без авторизации сохраняем старые локальные уведомления.
  useEffect(() => {
    if (user?.id || !alertsLoaded) return

    localStorage.setItem(
      'coinpilot-alerts',
      JSON.stringify(alerts)
    )
  }, [alerts, user?.id, alertsLoaded])

  // Проверяем существующую Push-подписку браузера.
  useEffect(() => {
    let cancelled = false

    async function checkSubscription() {
      if (
        !user?.id ||
        !('serviceWorker' in navigator) ||
        !('PushManager' in window)
      ) {
        setPushConnected(false)
        return
      }

      try {
        const registration =
          await navigator.serviceWorker.getRegistration('/')

        if (!registration) return

        const subscription =
          await registration.pushManager.getSubscription()

        if (!cancelled) {
          setPushConnected(Boolean(subscription))
        }
      } catch (subscriptionError) {
        console.error(
          'CoinPilot push subscription check:',
          subscriptionError
        )
      }
    }

    checkSubscription()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  const selectedCoin = coins.find((coin) => coin.id === coinId)

  const money = useCallback((value) => {
    if (value == null || !Number.isFinite(Number(value))) {
      return '—'
    }

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumSignificantDigits: 7
    }).format(value)
  }, [locale, currency])

  async function enableNotifications() {
    if (
      typeof window === 'undefined' ||
      !('Notification' in window)
    ) {
      setPermission('unsupported')
      return
    }

    setError('')

    try {
      const result = await Notification.requestPermission()
      setPermission(result)

      if (result !== 'granted') return

      // Без авторизации можно включить только локальные уведомления.
      if (!user?.id) return

      if (
        !('serviceWorker' in navigator) ||
        !('PushManager' in window)
      ) {
        throw new Error('Push API is not supported')
      }

      setPushLoading(true)

      const vapidKey = import.meta.env.VITE_VAPID_PUBLIC_KEY

      if (!vapidKey) {
        throw new Error('VITE_VAPID_PUBLIC_KEY is missing')
      }

      // Регистрируем существующий Service Worker.
      const registration =
        await navigator.serviceWorker.register('/sw.js')

      await navigator.serviceWorker.ready

      // Получаем или создаём Push-подписку.
      let subscription =
        await registration.pushManager.getSubscription()

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidKey)
        })
      }

      const subscriptionJSON = subscription.toJSON()
      const endpoint = subscription.endpoint

      // Ищем существующую запись, чтобы не создавать дубликаты.
      const { data: existing, error: lookupError } = await supabase
        .from('push_subscriptions')
        .select('id')
        .eq('endpoint', endpoint)
        .maybeSingle()

      if (lookupError) throw lookupError

      let saveResult

      if (existing?.id) {
        saveResult = await supabase
          .from('push_subscriptions')
          .update({
            user_id: user.id,
            subscription: subscriptionJSON
          })
          .eq('id', existing.id)
      } else {
        saveResult = await supabase
          .from('push_subscriptions')
          .insert({
            user_id: user.id,
            endpoint,
            subscription: subscriptionJSON
          })
      }

      if (saveResult.error) throw saveResult.error

      setPushConnected(true)
    } catch (pushError) {
      console.error('CoinPilot push setup error:', pushError)
      setError(t.pushError)
    } finally {
      setPushLoading(false)
    }
  }

  async function addAlert(event) {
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
      id: crypto.randomUUID(),
      coinId: selectedCoin.id,
      coinName: selectedCoin.name,
      symbol: selectedCoin.symbol,
      targetPrice: price,
      condition,
      createdAt: new Date().toISOString(),
      notified: false
    }

    if (user?.id) {
      const { data, error: insertError } = await supabase
        .from('price_alerts')
        .insert({
          user_id: user.id,
          coin_id: selectedCoin.id,
          coin_name: selectedCoin.name,
          symbol: selectedCoin.symbol,
          target_price: price,
          condition,
          notified: false,
          currency: currency.toLowerCase()
        })
        .select()
        .single()

      if (insertError) {
        console.error('CoinPilot alert insert error:', insertError)
        setError(t.saveError)
        return
      }

      setAlerts((current) => [
        mapDatabaseAlert(data),
        ...current
      ])
    } else {
      setAlerts((current) => [...current, newAlert])
    }

    setTargetPrice('')
  }

  async function removeAlert(id) {
    setError('')
    notifiedIds.current.delete(id)

    if (user?.id) {
      const { error: deleteError } = await supabase
        .from('price_alerts')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (deleteError) {
        console.error('CoinPilot alert delete error:', deleteError)
        setError(t.removeError)
        return
      }
    }

    setAlerts((current) =>
      current.filter((alert) => alert.id !== id)
    )
  }

  // Локальные уведомления используются только без авторизации.
  // Для авторизованного пользователя проверку выполняет сервер.
  useEffect(() => {
    if (
      user?.id ||
      !coins.length ||
      typeof window === 'undefined'
    ) {
      return
    }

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
  }, [coins, alerts, currency, language, user?.id, t.notificationBody, money])

  const query = search.trim().toLowerCase()

  const filteredCoins = coins
    .filter((coin) => {
      const name = (coin.name || '').toLowerCase()
      const symbol = (coin.symbol || '').toLowerCase()

      return name.includes(query) || symbol.includes(query)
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
            pushConnected || !user?.id ? (
              <p className="positive">{t.enabled}</p>
            ) : (
              <button
                type="button"
                onClick={enableNotifications}
                disabled={pushLoading}
              >
                {pushLoading ? 'Connecting...' : t.enable}
              </button>
            )
          ) : permission === 'denied' ? (
            <p className="negative">{t.denied}</p>
          ) : permission === 'unsupported' ? (
            <p>{t.unsupported}</p>
          ) : (
            <button
              type="button"
              onClick={enableNotifications}
              disabled={pushLoading}
            >
              {pushLoading ? 'Connecting...' : t.enable}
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

        {!alertsLoaded ? (
          <p className="status-message">Loading...</p>
        ) : alerts.length === 0 ? (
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
