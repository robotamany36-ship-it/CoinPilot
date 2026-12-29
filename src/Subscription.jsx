
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './Subscription.css'

const translations = {
  pl: {
    label: "CZŁONKOSTWO COINPILOT",
    title: "Wybierz swój plan",
    description: "Zacznij za darmo i przejdź na Premium, gdy potrzebujesz dodatkowych narzędzi.",
    popular: "POPULARNY",
    freeDescription: "Podstawowe narzędzia do poznawania rynku kryptowalut.",
    premiumDescription: "Zaawansowane narzędzia do szczegółowej analizy rynku.",
    forever: "na zawsze",
    month: "miesięcznie",
    included: "W ramach planu",
    freeButton: "Zacznij za darmo",
    premiumButton: "Wybierz Premium",
    premiumActive: "Premium aktywny",
    checking: "Sprawdzanie subskrypcji...",
    loading: "Przekierowywanie do płatności...",
    freeFeatures: ["Dane rynku kryptowalut","Do 500 kryptowalut","Podstawowe wykresy","Wiadomości ze świata krypto","Akademia CoinPilot","Osobisty portfel"],
    premiumFeatures: ["Wszystko z planu Free","Rozszerzona analityka rynku","Zaawansowane wykresy","Dodatkowe narzędzia portfela","Rozszerzona personalizacja interfejsu","Priorytetowy dostęp do nowych funkcji"],
    unavailable: ["Rozszerzona analityka","Zaawansowane narzędzia wykresów","Rozszerzona personalizacja interfejsu"],
    noteTitle: "Przejrzyste warunki",
    note1: "CoinPilot udostępnia narzędzia informacyjne i analityczne. Platforma nie przyjmuje depozytów, nie przechowuje środków użytkowników ani nie realizuje transakcji.",
    note2: "Subskrypcja Premium kosztuje 9,99 € miesięcznie. Płatności obsługuje Stripe. Zarządzanie subskrypcją i jej anulowanie są dostępne w portalu płatności.",
    login: "Aby wybrać plan, najpierw zaloguj się do CoinPilot.",
    checkoutError: "Nie udało się otworzyć płatności. Spróbuj ponownie.",
    sessionError: "Sesja wygasła. Zaloguj się ponownie.",
    freeAlert: "Wybrano bezpłatny plan CoinPilot."
  },
  cs: {
    label: "ČLENSTVÍ COINPILOT",
    title: "Vyberte si tarif",
    description: "Začněte zdarma a přejděte na Premium, až budete potřebovat další nástroje.",
    popular: "OBLÍBENÝ",
    freeDescription: "Základní nástroje pro poznávání trhu kryptoměn.",
    premiumDescription: "Pokročilé nástroje pro podrobnou analýzu trhu.",
    forever: "navždy",
    month: "měsíčně",
    included: "Co tarif obsahuje",
    freeButton: "Začít zdarma",
    premiumButton: "Vybrat Premium",
    premiumActive: "Premium aktivní",
    checking: "Kontrola předplatného...",
    loading: "Přesměrování k platbě...",
    freeFeatures: ["Data trhu kryptoměn","Až 500 kryptoměn","Základní grafy","Zprávy z trhu kryptoměn","Akademie CoinPilot","Osobní portfolio"],
    premiumFeatures: ["Vše z tarifu Free","Rozšířená analýza trhu","Pokročilé grafy","Další nástroje portfolia","Rozšířené přizpůsobení rozhraní","Přednostní přístup k novým funkcím"],
    unavailable: ["Rozšířená analýza","Pokročilé nástroje grafů","Rozšířené přizpůsobení rozhraní"],
    noteTitle: "Transparentní podmínky",
    note1: "CoinPilot poskytuje informační a analytické nástroje. Platforma nepřijímá vklady, neuchovává prostředky uživatelů ani neprovádí obchodní transakce.",
    note2: "Předplatné Premium stojí 9,99 € měsíčně. Platby zpracovává Stripe. Správa a zrušení předplatného jsou dostupné prostřednictvím platebního portálu.",
    login: "Chcete-li vybrat tarif, nejprve se přihlaste do CoinPilot.",
    checkoutError: "Nepodařilo se otevřít platbu. Zkuste to znovu.",
    sessionError: "Platnost relace vypršela. Přihlaste se znovu.",
    freeAlert: "Vybrali jste bezplatný tarif CoinPilot."
  },
  ro: {
    label: "MEMBRU COINPILOT",
    title: "Alege-ți abonamentul",
    description: "Începe gratuit și treci la Premium când ai nevoie de instrumente suplimentare.",
    popular: "POPULAR",
    freeDescription: "Instrumente esențiale pentru explorarea pieței criptomonedelor.",
    premiumDescription: "Instrumente avansate pentru analiza aprofundată a pieței.",
    forever: "pentru totdeauna",
    month: "pe lună",
    included: "Ce este inclus",
    freeButton: "Începe gratuit",
    premiumButton: "Alege Premium",
    premiumActive: "Premium activ",
    checking: "Se verifică abonamentul...",
    loading: "Se redirecționează către plată...",
    freeFeatures: ["Date despre piața criptomonedelor","Până la 500 de criptomonede","Grafice de bază","Știri despre piața crypto","Academia CoinPilot","Portofoliu personal"],
    premiumFeatures: ["Tot ce include planul Free","Analiză avansată a pieței","Grafice avansate","Instrumente suplimentare pentru portofoliu","Personalizare extinsă a interfeței","Acces prioritar la funcții noi"],
    unavailable: ["Analiză avansată","Instrumente avansate pentru grafice","Personalizare extinsă a interfeței"],
    noteTitle: "Condiții transparente",
    note1: "CoinPilot oferă instrumente informative și analitice. Platforma nu acceptă depozite, nu păstrează fondurile utilizatorilor și nu execută tranzacții.",
    note2: "Abonamentul Premium costă 9,99 € pe lună. Plățile sunt procesate de Stripe. Gestionarea și anularea abonamentului sunt disponibile prin portalul de plăți.",
    login: "Pentru a alege un plan, autentifică-te mai întâi în CoinPilot.",
    checkoutError: "Plata nu a putut fi deschisă. Încearcă din nou.",
    sessionError: "Sesiunea a expirat. Autentifică-te din nou.",
    freeAlert: "Ai ales planul gratuit CoinPilot."
  },

  ru: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Выбери свой тариф',
    description: 'Начни бесплатно и переходи на Premium, когда тебе понадобятся дополнительные инструменты.',
    popular: 'ПОПУЛЯРНЫЙ',
    freeDescription: 'Основные инструменты для знакомства с крипторынком.',
    premiumDescription: 'Расширенные инструменты для глубокого анализа рынка.',
    forever: 'навсегда',
    month: 'в месяц',
    included: 'В тариф входит',
    freeButton: 'Начать бесплатно',
    premiumButton: 'Выбрать Premium',
    premiumActive: 'Premium активен',
    checking: 'Проверка подписки...',
    loading: 'Переход к оплате...',
    freeFeatures: [
      'Данные рынка криптовалют',
      'До 500 криптовалют',
      'Базовые графики',
      'Новости крипторынка',
      'Академия CoinPilot',
      'Личный портфель'
    ],
    premiumFeatures: [
      'Всё из тарифа Free',
      'Расширенная аналитика рынка',
      'Продвинутые графики',
      'Дополнительные инструменты портфеля',
      'Расширенная настройка интерфейса',
      'Приоритетный доступ к новым функциям'
    ],
    unavailable: [
      'Расширенная аналитика',
      'Продвинутые инструменты графиков',
      'Расширенная настройка интерфейса'
    ],
    noteTitle: 'Прозрачные условия',
    note1: 'CoinPilot предоставляет информационные и аналитические инструменты. Платформа не принимает депозиты, не хранит средства пользователей и не выполняет торговые операции.',
    note2: 'Подписка Premium стоит 9,99 € в месяц. Оплата обрабатывается Stripe. Управление подпиской и её отмена доступны через платёжный портал.',
    login: 'Для выбора тарифа сначала войдите в аккаунт CoinPilot.',
    checkoutError: 'Не удалось открыть оплату. Попробуйте ещё раз.',
    sessionError: 'Сессия истекла. Войдите в аккаунт повторно.',
    freeAlert: 'Вы выбрали бесплатный тариф CoinPilot.'
  },

  it: {
    "label": "ABBONAMENTO COINPILOT",
    "title": "Scegli il tuo piano",
    "description": "Inizia gratis e passa a Premium quando hai bisogno di più strumenti.",
    "popular": "POPOLARE",
    "freeDescription": "Strumenti essenziali per esplorare il mercato delle criptovalute.",
    "premiumDescription": "Strumenti avanzati per un'analisi approfondita del mercato.",
    "forever": "per sempre",
    "month": "al mese",
    "included": "Cosa è incluso",
    "freeButton": "Inizia gratis",
    "premiumButton": "Scegli Premium",
    "premiumActive": "Premium attivo",
    "checking": "Verifica dell'abbonamento...",
    "loading": "Reindirizzamento al pagamento...",
    "freeFeatures": [
      "Dati del mercato delle criptovalute",
      "Fino a 500 criptovalute",
      "Grafici di base",
      "Notizie sul mercato crypto",
      "CoinPilot Academy",
      "Portafoglio personale"
    ],
    "premiumFeatures": [
      "Tutto ciò che è incluso in Free",
      "Analisi avanzate del mercato",
      "Grafici avanzati",
      "Strumenti aggiuntivi per il portafoglio",
      "Personalizzazione estesa dell'interfaccia",
      "Accesso prioritario alle nuove funzionalità"
    ],
    "unavailable": [
      "Analisi avanzate",
      "Strumenti grafici avanzati",
      "Personalizzazione estesa dell'interfaccia"
    ],
    "noteTitle": "Condizioni trasparenti",
    "note1": "CoinPilot offre strumenti informativi e analitici. La piattaforma non accetta depositi, non custodisce fondi degli utenti e non esegue operazioni di trading.",
    "note2": "Premium costa 9,99 € al mese. I pagamenti sono elaborati da Stripe. La gestione e la cancellazione dell'abbonamento sono disponibili tramite il portale di fatturazione.",
    "login": "Accedi al tuo account CoinPilot prima di scegliere un piano.",
    "checkoutError": "Impossibile aprire il pagamento. Riprova.",
    "sessionError": "La sessione è scaduta. Accedi di nuovo.",
    "freeAlert": "Hai scelto il piano gratuito CoinPilot."
  },
  nl: {
    "label": "COINPILOT-LIDMAATSCHAP",
    "title": "Kies je abonnement",
    "description": "Begin gratis en stap over op Premium wanneer je meer tools nodig hebt.",
    "popular": "POPULAIR",
    "freeDescription": "Essentiële tools om de cryptomarkt te verkennen.",
    "premiumDescription": "Geavanceerde tools voor diepgaande marktanalyse.",
    "forever": "voor altijd",
    "month": "per maand",
    "included": "Wat is inbegrepen",
    "freeButton": "Gratis beginnen",
    "premiumButton": "Kies Premium",
    "premiumActive": "Premium actief",
    "checking": "Abonnement controleren...",
    "loading": "Doorsturen naar betaling...",
    "freeFeatures": [
      "Gegevens van de cryptomarkt",
      "Tot 500 cryptovaluta",
      "Basisgrafieken",
      "Cryptomarktnieuws",
      "CoinPilot Academy",
      "Persoonlijke portfolio"
    ],
    "premiumFeatures": [
      "Alles uit Free",
      "Geavanceerde marktanalyse",
      "Geavanceerde grafieken",
      "Extra portfoliotools",
      "Uitgebreide interface-aanpassing",
      "Prioritaire toegang tot nieuwe functies"
    ],
    "unavailable": [
      "Geavanceerde analyses",
      "Geavanceerde grafiektools",
      "Uitgebreide interface-aanpassing"
    ],
    "noteTitle": "Transparante voorwaarden",
    "note1": "CoinPilot biedt informatie- en analysetools. Het platform accepteert geen stortingen, bewaart geen gebruikersgelden en voert geen transacties uit.",
    "note2": "Premium kost € 9,99 per maand. Betalingen worden verwerkt door Stripe. Je kunt je abonnement beheren en opzeggen via het betaalportaal.",
    "login": "Meld je aan bij je CoinPilot-account voordat je een abonnement kiest.",
    "checkoutError": "Betalen openen is niet gelukt. Probeer het opnieuw.",
    "sessionError": "Je sessie is verlopen. Meld je opnieuw aan.",
    "freeAlert": "Je hebt het gratis CoinPilot-abonnement gekozen."
  },
  el: {
    "label": "ΣΥΝΔΡΟΜΗ COINPILOT",
    "title": "Επίλεξε το πρόγραμμα σου",
    "description": "Ξεκίνα δωρεάν και αναβάθμισε σε Premium όταν χρειάζεσαι περισσότερα εργαλεία.",
    "popular": "ΔΗΜΟΦΙΛΕΣ",
    "freeDescription": "Βασικά εργαλεία για να γνωρίσεις την αγορά κρυπτονομισμάτων.",
    "premiumDescription": "Προηγμένα εργαλεία για εις βάθος ανάλυση της αγοράς.",
    "forever": "για πάντα",
    "month": "ανά μήνα",
    "included": "Τι περιλαμβάνεται",
    "freeButton": "Δωρεάν έναρξη",
    "premiumButton": "Επιλογή Premium",
    "premiumActive": "Το Premium είναι ενεργό",
    "checking": "Έλεγχος συνδρομής...",
    "loading": "Μετάβαση στην πληρωμή...",
    "freeFeatures": [
      "Δεδομένα αγοράς κρυπτονομισμάτων",
      "Έως 500 κρυπτονομίσματα",
      "Βασικά γραφήματα",
      "Ειδήσεις αγοράς crypto",
      "Ακαδημία CoinPilot",
      "Προσωπικό χαρτοφυλάκιο"
    ],
    "premiumFeatures": [
      "Όλα όσα περιλαμβάνει το Free",
      "Προηγμένη ανάλυση αγοράς",
      "Προηγμένα γραφήματα",
      "Πρόσθετα εργαλεία χαρτοφυλακίου",
      "Εκτεταμένη προσαρμογή διεπαφής",
      "Προτεραιότητα πρόσβασης σε νέες λειτουργίες"
    ],
    "unavailable": [
      "Προηγμένη ανάλυση",
      "Προηγμένα εργαλεία γραφημάτων",
      "Εκτεταμένη προσαρμογή διεπαφής"
    ],
    "noteTitle": "Διαφανείς όροι",
    "note1": "Το CoinPilot παρέχει ενημερωτικά και αναλυτικά εργαλεία. Η πλατφόρμα δεν δέχεται καταθέσεις, δεν φυλάσσει κεφάλαια χρηστών και δεν εκτελεί συναλλαγές.",
    "note2": "Το Premium κοστίζει 9,99 € τον μήνα. Οι πληρωμές διεκπεραιώνονται από τη Stripe. Η διαχείριση και η ακύρωση της συνδρομής είναι διαθέσιμες μέσω της πύλης πληρωμών.",
    "login": "Συνδέσου στον λογαριασμό CoinPilot πριν επιλέξεις πρόγραμμα.",
    "checkoutError": "Δεν ήταν δυνατό το άνοιγμα της πληρωμής. Δοκίμασε ξανά.",
    "sessionError": "Η συνεδρία σου έληξε. Συνδέσου ξανά.",
    "freeAlert": "Επέλεξες το δωρεάν πρόγραμμα CoinPilot."
  },
  sv:     {
        label: "COINPILOT-MEDLEMSKAP",
        title: "Välj din plan",
        description: "Börja gratis och uppgradera till Premium när du behöver fler verktyg.",
        popular: "POPULÄR",
        freeDescription: "Grundläggande verktyg för att utforska kryptomarknaden.",
        premiumDescription: "Avancerade verktyg för djupgående marknadsanalys.",
        forever: "för alltid",
        month: "per månad",
        included: "Detta ingår",
        freeButton: "Börja gratis",
        premiumButton: "Välj Premium",
        premiumActive: "Premium aktivt",
        checking: "Kontrollerar prenumerationen...",
        loading: "Omdirigerar till betalning...",
        freeFeatures: [
            "Kryptomarknadsdata",
            "Upp till 500 kryptovalutor",
            "Grundläggande diagram",
            "Kryptonyheter",
            "CoinPilot Academy",
            "Personlig portfölj"
        ],
        premiumFeatures: [
            "Allt i Free",
            "Avancerad marknadsanalys",
            "Avancerade diagram",
            "Fler portföljverktyg",
            "Utökad gränssnittsanpassning",
            "Prioriterad åtkomst till nya funktioner"
        ],
        unavailable: [
            "Avancerad analys",
            "Avancerade diagramverktyg",
            "Utökad gränssnittsanpassning"
        ],
        noteTitle: "Tydliga villkor",
        note1: "CoinPilot tillhandahåller informations- och analysverktyg. Plattformen tar inte emot insättningar, förvarar inte användarnas medel och genomför inga affärer.",
        note2: "Premium kostar 9,99 € per månad. Betalningar hanteras av Stripe. Du kan hantera och avsluta prenumerationen via betalningsportalen.",
        login: "Logga in på CoinPilot innan du väljer en plan.",
        checkoutError: "Det gick inte att öppna betalningen. Försök igen.",
        sessionError: "Din session har löpt ut. Logga in igen.",
        freeAlert: "Du har valt CoinPilots kostnadsfria plan."
    },
  da:     {
        label: "COINPILOT-MEDLEMSKAB",
        title: "Vælg din plan",
        description: "Start gratis, og opgrader til Premium, når du har brug for flere værktøjer.",
        popular: "POPULÆR",
        freeDescription: "Vigtige værktøjer til at udforske kryptomarkedet.",
        premiumDescription: "Avancerede værktøjer til dybdegående markedsanalyse.",
        forever: "for altid",
        month: "pr. måned",
        included: "Dette er inkluderet",
        freeButton: "Start gratis",
        premiumButton: "Vælg Premium",
        premiumActive: "Premium aktiv",
        checking: "Kontrollerer abonnement...",
        loading: "Omdirigerer til betaling...",
        freeFeatures: [
            "Data om kryptomarkedet",
            "Op til 500 kryptovalutaer",
            "Grundlæggende diagrammer",
            "Kryptonyheder",
            "CoinPilot Academy",
            "Personlig portefølje"
        ],
        premiumFeatures: [
            "Alt fra Free",
            "Avanceret markedsanalyse",
            "Avancerede diagrammer",
            "Ekstra porteføljeværktøjer",
            "Udvidet tilpasning af grænsefladen",
            "Prioriteret adgang til nye funktioner"
        ],
        unavailable: [
            "Avanceret analyse",
            "Avancerede diagramværktøjer",
            "Udvidet tilpasning af grænsefladen"
        ],
        noteTitle: "Gennemsigtige vilkår",
        note1: "CoinPilot leverer informations- og analyseværktøjer. Platformen modtager ikke indbetalinger, opbevarer ikke brugernes midler og udfører ikke handler.",
        note2: "Premium koster 9,99 € om måneden. Betalinger behandles af Stripe. Abonnementet kan administreres og opsiges via betalingsportalen.",
        login: "Log ind på CoinPilot, før du vælger en plan.",
        checkoutError: "Betalingen kunne ikke åbnes. Prøv igen.",
        sessionError: "Din session er udløbet. Log ind igen.",
        freeAlert: "Du har valgt den gratis CoinPilot-plan."
    },
  no:     {
        label: "COINPILOT-MEDLEMSKAP",
        title: "Velg abonnement",
        description: "Start gratis og oppgrader til Premium når du trenger flere verktøy.",
        popular: "POPULÆR",
        freeDescription: "Viktige verktøy for å utforske kryptomarkedet.",
        premiumDescription: "Avanserte verktøy for grundig markedsanalyse.",
        forever: "for alltid",
        month: "per måned",
        included: "Dette er inkludert",
        freeButton: "Start gratis",
        premiumButton: "Velg Premium",
        premiumActive: "Premium aktiv",
        checking: "Kontrollerer abonnementet...",
        loading: "Viderekobler til betaling...",
        freeFeatures: [
            "Data om kryptomarkedet",
            "Opptil 500 kryptovalutaer",
            "Grunnleggende diagrammer",
            "Kryptonyheter",
            "CoinPilot Academy",
            "Personlig portefølje"
        ],
        premiumFeatures: [
            "Alt i Free",
            "Avansert markedsanalyse",
            "Avanserte diagrammer",
            "Flere porteføljeverktøy",
            "Utvidet tilpasning av grensesnittet",
            "Prioritert tilgang til nye funksjoner"
        ],
        unavailable: [
            "Avansert analyse",
            "Avanserte diagramverktøy",
            "Utvidet tilpasning av grensesnittet"
        ],
        noteTitle: "Tydelige vilkår",
        note1: "CoinPilot tilbyr informasjons- og analyseverktøy. Plattformen tar ikke imot innskudd, oppbevarer ikke brukermidler og utfører ikke handler.",
        note2: "Premium koster 9,99 € per måned. Betalinger behandles av Stripe. Abonnementet kan administreres og avsluttes via betalingsportalen.",
        login: "Logg inn på CoinPilot før du velger et abonnement.",
        checkoutError: "Kunne ikke åpne betalingen. Prøv igjen.",
        sessionError: "Økten din har utløpt. Logg inn på nytt.",
        freeAlert: "Du har valgt den kostnadsfrie CoinPilot-planen."
    },
  fi:     {
        label: "COINPILOT-JÄSENYYS",
        title: "Valitse pakettisi",
        description: "Aloita maksutta ja päivitä Premiumiin, kun tarvitset lisää työkaluja.",
        popular: "SUOSITTU",
        freeDescription: "Perustyökalut kryptomarkkinoiden tutkimiseen.",
        premiumDescription: "Edistyneet työkalut perusteelliseen markkina-analyysiin.",
        forever: "ikuisesti",
        month: "kuukaudessa",
        included: "Pakettiin sisältyy",
        freeButton: "Aloita maksutta",
        premiumButton: "Valitse Premium",
        premiumActive: "Premium aktiivinen",
        checking: "Tarkistetaan tilausta...",
        loading: "Siirrytään maksamaan...",
        freeFeatures: [
            "Kryptomarkkinatiedot",
            "Jopa 500 kryptovaluuttaa",
            "Peruskaaviot",
            "Kryptouutiset",
            "CoinPilot Academy",
            "Henkilökohtainen salkku"
        ],
        premiumFeatures: [
            "Kaikki Free-paketin ominaisuudet",
            "Edistynyt markkina-analytiikka",
            "Edistyneet kaaviot",
            "Lisää salkkutyökaluja",
            "Laajemmat käyttöliittymän mukautusmahdollisuudet",
            "Ensisijainen pääsy uusiin ominaisuuksiin"
        ],
        unavailable: [
            "Edistynyt analytiikka",
            "Edistyneet kaaviotyökalut",
            "Laajemmat käyttöliittymän mukautusmahdollisuudet"
        ],
        noteTitle: "Selkeät ehdot",
        note1: "CoinPilot tarjoaa tieto- ja analyysityökaluja. Alusta ei vastaanota talletuksia, säilytä käyttäjien varoja eikä toteuta kauppoja.",
        note2: "Premium maksaa 9,99 € kuukaudessa. Maksut käsittelee Stripe. Tilausta voi hallita ja sen voi peruuttaa maks portaalissa.",
        login: "Kirjaudu CoinPilotiin ennen paketin valitsemista.",
        checkoutError: "Maksua ei voitu avata. Yritä uudelleen.",
        sessionError: "Istuntosi on vanhentunut. Kirjaudu uudelleen.",
        freeAlert: "Valitsit CoinPilotin maksuttoman paketin."
    },
  et:     {
        label: "COINPILOTI LIIKMELISUS",
        title: "Vali pakett",
        description: "Alusta tasuta ja uuenda Premiumile, kui vajad rohkem tööriistu.",
        popular: "POPULAARNE",
        freeDescription: "Põhitööriistad krüptoturu avastamiseks.",
        premiumDescription: "Täiustatud tööriistad põhjalikuks turuanalüüsiks.",
        forever: "igavesti",
        month: "kuus",
        included: "Paketis sisaldub",
        freeButton: "Alusta tasuta",
        premiumButton: "Vali Premium",
        premiumActive: "Premium aktiivne",
        checking: "Tellimuse kontrollimine...",
        loading: "Suunamine maksele...",
        freeFeatures: [
            "Krüptoturu andmed",
            "Kuni 500 krüptovaluutat",
            "Põhigraafikud",
            "Krüptouudised",
            "CoinPilot Academy",
            "Isiklik portfell"
        ],
        premiumFeatures: [
            "Kõik Free-paketi võimalused",
            "Täiustatud turuanalüütika",
            "Täiustatud graafikud",
            "Täiendavad portfellitööriistad",
            "Laiendatud liidese kohandamine",
            "Eelisjuurdepääs uutele funktsioonidele"
        ],
        unavailable: [
            "Täiustatud analüütika",
            "Täiustatud graafikutööriistad",
            "Laiendatud liidese kohandamine"
        ],
        noteTitle: "Selged tingimused",
        note1: "CoinPilot pakub teabe- ja analüüsitööriistu. Platvorm ei võta vastu hoiuseid, ei hoia kasutajate raha ega teosta tehinguid.",
        note2: "Premium maksab 9,99 € kuus. Makseid töötleb Stripe. Tellimust saab hallata ja tühistada makseportaalis.",
        login: "Enne paketi valimist logi CoinPiloti sisse.",
        checkoutError: "Makset ei õnnestunud avada. Proovi uuesti.",
        sessionError: "Sinu seanss on aegunud. Logi uuesti sisse.",
        freeAlert: "Valisid CoinPiloti tasuta paketi."
    },
  lv:     {
        label: "COINPILOT DALĪBA",
        title: "Izvēlies plānu",
        description: "Sāc bez maksas un pārej uz Premium, kad nepieciešami papildu rīki.",
        popular: "POPULĀRS",
        freeDescription: "Pamata rīki kriptovalūtu tirgus izpētei.",
        premiumDescription: "Uzlaboti rīki padziļinātai tirgus analīzei.",
        forever: "uz visiem laikiem",
        month: "mēnesī",
        included: "Kas iekļauts",
        freeButton: "Sākt bez maksas",
        premiumButton: "Izvēlēties Premium",
        premiumActive: "Premium ir aktīvs",
        checking: "Pārbauda abonementu...",
        loading: "Novirza uz maksājumu...",
        freeFeatures: [
            "Kriptovalūtu tirgus dati",
            "Līdz 500 kriptovalūtām",
            "Pamata diagrammas",
            "Kriptovalūtu ziņas",
            "CoinPilot akadēmija",
            "Personīgais portfelis"
        ],
        premiumFeatures: [
            "Viss, kas iekļauts Free",
            "Uzlabota tirgus analītika",
            "Uzlabotas diagrammas",
            "Papildu portfeļa rīki",
            "Plašākas saskarnes pielāgošanas iespējas",
            "Prioritāra piekļuve jaunām funkcijām"
        ],
        unavailable: [
            "Uzlabota analītika",
            "Uzlaboti diagrammu rīki",
            "Plašākas saskarnes pielāgošanas iespējas"
        ],
        noteTitle: "Skaidri noteikumi",
        note1: "CoinPilot nodrošina informatīvus un analītiskus rīkus. Platforma nepieņem noguldījumus, neglabā lietotāju līdzekļus un neveic darījumus.",
        note2: "Premium maksā 9,99 € mēnesī. Maksājumus apstrādā Stripe. Abonementu var pārvaldīt un atcelt maksājumu portālā.",
        login: "Pirms plāna izvēles piesakies CoinPilot.",
        checkoutError: "Neizdevās atvērt maksājumu. Mēģini vēlreiz.",
        sessionError: "Tava sesija ir beigusies. Piesakies vēlreiz.",
        freeAlert: "Tu izvēlējies CoinPilot bezmaksas plānu."
    },
  lt:     {
        label: "COINPILOT NARYSTĖ",
        title: "Pasirink planą",
        description: "Pradėk nemokamai ir pereik prie Premium, kai prireiks daugiau įrankių.",
        popular: "POPULIARUS",
        freeDescription: "Pagrindiniai įrankiai kriptovaliutų rinkai pažinti.",
        premiumDescription: "Pažangūs įrankiai išsamiai rinkos analizei.",
        forever: "visam laikui",
        month: "per mėnesį",
        included: "Kas įtraukta",
        freeButton: "Pradėti nemokamai",
        premiumButton: "Pasirinkti Premium",
        premiumActive: "Premium aktyvus",
        checking: "Tikrinama prenumerata...",
        loading: "Nukreipiama į mokėjimą...",
        freeFeatures: [
            "Kriptovaliutų rinkos duomenys",
            "Iki 500 kriptovaliutų",
            "Pagrindinės diagramos",
            "Kriptovaliutų naujienos",
            "CoinPilot akademija",
            "Asmeninis portfelis"
        ],
        premiumFeatures: [
            "Viskas, kas įtraukta į Free",
            "Pažangi rinkos analitika",
            "Pažangios diagramos",
            "Papildomi portfelio įrankiai",
            "Išplėstinis sąsajos pritaikymas",
            "Pirmenybinė prieiga prie naujų funkcijų"
        ],
        unavailable: [
            "Pažangi analitika",
            "Pažangūs diagramų įrankiai",
            "Išplėstinis sąsajos pritaikymas"
        ],
        noteTitle: "Skaidrios sąlygos",
        note1: "CoinPilot teikia informacinius ir analitinius įrankius. Platforma nepriima indėlių, nelaiko naudotojų lėšų ir nevykdo sandorių.",
        note2: "Premium kainuoja 9,99 € per mėnesį. Mokėjimus apdoroja Stripe. Prenumeratą galima tvarkyti ir atšaukti mokėjimų portale.",
        login: "Prieš pasirinkdamas planą prisijunk prie CoinPilot.",
        checkoutError: "Nepavyko atidaryti mokėjimo. Bandyk dar kartą.",
        sessionError: "Tavo sesija baigėsi. Prisijunk iš naujo.",
        freeAlert: "Pasirinkai nemokamą CoinPilot planą."
    },
  en: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Choose your plan',
    description: 'Start for free and upgrade to Premium when you need more tools.',
    popular: 'POPULAR',
    freeDescription: 'Essential tools to explore the cryptocurrency market.',
    premiumDescription: 'Advanced tools for in-depth market analysis.',
    forever: 'forever',
    month: 'per month',
    included: 'What is included',
    freeButton: 'Start for free',
    premiumButton: 'Choose Premium',
    premiumActive: 'Premium Active',
    checking: 'Checking subscription...',
    loading: 'Redirecting to payment...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Transparent terms',
    note1: 'CoinPilot provides informational and analytical tools. The platform does not accept deposits, hold user funds or execute trades.',
    note2: 'Premium costs €9.99 per month. Payments are processed by Stripe. Subscription management and cancellation are available through the billing portal.',
    login: 'Please sign in to your CoinPilot account before choosing a plan.',
    checkoutError: 'Unable to open checkout. Please try again.',
    sessionError: 'Your session has expired. Please sign in again.',
    freeAlert: 'You selected the free CoinPilot plan.'
  },
  sk: {
    label: 'ČLENSTVO COINPILOT',
    title: 'Vyberte si plán',
    description: 'Začnite zadarmo a prejdite na Premium, keď budete potrebovať viac nástrojov.',
    popular: 'OBĽÚBENÉ',
    freeDescription: 'Základné nástroje na skúmanie trhu s kryptomenami.',
    premiumDescription: 'Pokročilé nástroje na podrobnú analýzu trhu.',
    forever: 'navždy',
    month: 'mesačne',
    included: 'Čo je zahrnuté',
    freeButton: 'Začať zadarmo',
    premiumButton: 'Vybrať Premium',
    premiumActive: 'Premium aktívne',
    checking: 'Kontroluje sa predplatné...',
    loading: 'Presmerovanie na platbu...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Transparentné podmienky',
    note1: 'CoinPilot poskytuje informačné a analytické nástroje. Platforma neprijíma vklady, nedrží finančné prostriedky používateľov ani nevykonáva obchody.',
    note2: 'Premium stojí 9,99 € mesačne. Platby spracúva Stripe. Správa predplatného a jeho zrušenie sú dostupné cez fakturačný portál.',
    login: 'Pred výberom plánu sa prihláste do svojho účtu CoinPilot.',
    checkoutError: 'Platbu sa nepodarilo otvoriť. Skúste to znova.',
    sessionError: 'Platnosť vašej relácie vypršala. Znova sa prihláste.',
    freeAlert: 'Vybrali ste si bezplatný plán CoinPilot.'
  },
  hu: {
    label: 'COINPILOT-TAGSÁG',
    title: 'Válaszd ki a csomagodat',
    description: 'Kezdd ingyen, és válts Premium csomagra, amikor több eszközre van szükséged.',
    popular: 'NÉPSZERŰ',
    freeDescription: 'Alapvető eszközök a kriptovaluta-piac felfedezéséhez.',
    premiumDescription: 'Fejlett eszközök a részletes piacelemzéshez.',
    forever: 'örökre',
    month: 'havonta',
    included: 'Mit tartalmaz',
    freeButton: 'Kezdés ingyen',
    premiumButton: 'Premium kiválasztása',
    premiumActive: 'A Premium aktív',
    checking: 'Előfizetés ellenőrzése...',
    loading: 'Átirányítás a fizetéshez...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Átlátható feltételek',
    note1: 'A CoinPilot tájékoztató és elemző eszközöket kínál. A platform nem fogad betéteket, nem kezeli a felhasználók pénzeszközeit, és nem hajt végre kereskedéseket.',
    note2: 'A Premium díja havi 9,99 €. A fizetéseket a Stripe dolgozza fel. Az előfizetés kezelése és lemondása a számlázási portálon érhető el.',
    login: 'Csomagválasztás előtt jelentkezz be a CoinPilot-fiókodba.',
    checkoutError: 'A fizetési oldal nem nyitható meg. Próbáld újra.',
    sessionError: 'A munkameneted lejárt. Jelentkezz be újra.',
    freeAlert: 'A CoinPilot ingyenes csomagját választottad.'
  },
  hr: {
    label: 'COINPILOT ČLANSTVO',
    title: 'Odaberite plan',
    description: 'Započnite besplatno i prijeđite na Premium kada vam zatreba više alata.',
    popular: 'POPULARNO',
    freeDescription: 'Osnovni alati za istraživanje tržišta kriptovaluta.',
    premiumDescription: 'Napredni alati za detaljnu analizu tržišta.',
    forever: 'zauvijek',
    month: 'mjesečno',
    included: 'Što je uključeno',
    freeButton: 'Započni besplatno',
    premiumButton: 'Odaberi Premium',
    premiumActive: 'Premium je aktivan',
    checking: 'Provjera pretplate...',
    loading: 'Preusmjeravanje na plaćanje...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Transparentni uvjeti',
    note1: 'CoinPilot pruža informativne i analitičke alate. Platforma ne prihvaća depozite, ne čuva sredstva korisnika i ne izvršava trgovine.',
    note2: 'Premium stoji 9,99 € mjesečno. Plaćanja obrađuje Stripe. Upravljanje pretplatom i otkazivanje dostupni su putem portala za naplatu.',
    login: 'Prijavite se na svoj CoinPilot račun prije odabira plana.',
    checkoutError: 'Nije moguće otvoriti naplatu. Pokušajte ponovno.',
    sessionError: 'Vaša je sesija istekla. Prijavite se ponovno.',
    freeAlert: 'Odabrali ste besplatni CoinPilot plan.'
  },
  sl: {
    label: 'ČLANSTVO COINPILOT',
    title: 'Izberite paket',
    description: 'Začnite brezplačno in nadgradite na Premium, ko potrebujete več orodij.',
    popular: 'PRILJUBLJENO',
    freeDescription: 'Osnovna orodja za raziskovanje trga kriptovalut.',
    premiumDescription: 'Napredna orodja za poglobljeno analizo trga.',
    forever: 'za vedno',
    month: 'na mesec',
    included: 'Kaj je vključeno',
    freeButton: 'Začni brezplačno',
    premiumButton: 'Izberi Premium',
    premiumActive: 'Premium je aktiven',
    checking: 'Preverjanje naročnine...',
    loading: 'Preusmerjanje na plačilo...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Pregledni pogoji',
    note1: 'CoinPilot ponuja informativna in analitična orodja. Platforma ne sprejema pologov, ne hrani sredstev uporabnikov in ne izvaja poslov.',
    note2: 'Premium stane 9,99 € na mesec. Plačila obdeluje Stripe. Upravljanje naročnine in preklic sta na voljo prek plačilnega portala.',
    login: 'Pred izbiro paketa se prijavite v svoj račun CoinPilot.',
    checkoutError: 'Plačilne strani ni mogoče odpreti. Poskusite znova.',
    sessionError: 'Vaša seja je potekla. Znova se prijavite.',
    freeAlert: 'Izbrali ste brezplačni paket CoinPilot.'
  },
  bg: {
    label: 'ЧЛЕНСТВО В COINPILOT',
    title: 'Изберете план',
    description: 'Започнете безплатно и преминете към Premium, когато имате нужда от повече инструменти.',
    popular: 'ПОПУЛЯРНО',
    freeDescription: 'Основни инструменти за проучване на пазара на криптовалути.',
    premiumDescription: 'Разширени инструменти за задълбочен пазарен анализ.',
    forever: 'завинаги',
    month: 'на месец',
    included: 'Какво включва',
    freeButton: 'Започни безплатно',
    premiumButton: 'Избери Premium',
    premiumActive: 'Premium е активен',
    checking: 'Проверка на абонамента...',
    loading: 'Пренасочване към плащане...',
    freeFeatures: [
      'Cryptocurrency market data',
      'Up to 500 cryptocurrencies',
      'Basic charts',
      'Crypto market news',
      'CoinPilot Academy',
      'Personal portfolio'
    ],
    premiumFeatures: [
      'Everything in Free',
      'Advanced market analytics',
      'Advanced charts',
      'Additional portfolio tools',
      'Extended interface customization',
      'Priority access to new features'
    ],
    unavailable: [
      'Advanced analytics',
      'Advanced chart tools',
      'Extended interface customization'
    ],
    noteTitle: 'Прозрачни условия',
    note1: 'CoinPilot предоставя информационни и аналитични инструменти. Платформата не приема депозити, не съхранява средства на потребители и не извършва сделки.',
    note2: 'Premium струва 9,99 € на месец. Плащанията се обработват от Stripe. Управлението и отказът от абонамента са достъпни чрез портала за плащания.',
    login: 'Моля, влезте в профила си в CoinPilot, преди да изберете план.',
    checkoutError: 'Не може да се отвори страницата за плащане. Опитайте отново.',
    sessionError: 'Сесията ви е изтекла. Моля, влезте отново.',
    freeAlert: 'Избрахте безплатния план на CoinPilot.'
  },


  sv: {
    manage: "Hantera prenumeration",
    loading: "Öppnar betalningsportalen...",
    error: "Det gick inte att öppna prenumerationshanteringen. Försök igen."
  },
  da: {
    manage: "Administrer abonnement",
    loading: "Åbner betalingsportalen...",
    error: "Abonnementet kunne ikke åbnes. Prøv igen."
  },
  no: {
    manage: "Administrer abonnement",
    loading: "Åpner betalingsportalen...",
    error: "Kunne ikke åpne abonnementsadministrasjonen. Prøv igjen."
  },
  fi: {
    manage: "Hallitse tilausta",
    loading: "Avataan maksuportaalia...",
    error: "Tilauksen hallintaa ei voitu avata. Yritä uudelleen."
  },
  et: {
    manage: "Halda tellimust",
    loading: "Makseportaali avamine...",
    error: "Tellimuse haldamist ei õnnestunud avada. Proovi uuesti."
  },
  lv: {
    manage: "Pārvaldīt abonementu",
    loading: "Atver maksājumu portālu...",
    error: "Neizdevās atvērt abonementa pārvaldību. Mēģiniet vēlreiz."
  },
  lt: {
    manage: "Tvarkyti prenumeratą",
    loading: "Atidaromas mokėjimų portalas...",
    error: "Nepavyko atidaryti prenumeratos valdymo. Bandykite dar kartą."
  },
  de: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Wähle deinen Tarif',
    description: 'Starte kostenlos und wechsle zu Premium, wenn du weitere Funktionen benötigst.',
    popular: 'BELIEBT',
    freeDescription: 'Grundlegende Werkzeuge zum Kennenlernen des Kryptomarktes.',
    premiumDescription: 'Erweiterte Werkzeuge für eine detaillierte Marktanalyse.',
    forever: 'dauerhaft',
    month: 'pro Monat',
    included: 'Im Tarif enthalten',
    freeButton: 'Kostenlos starten',
    premiumButton: 'Premium wählen',
    premiumActive: 'Premium aktiv',
    checking: 'Abonnement wird geprüft...',
    loading: 'Weiter zur Zahlung...',
    freeFeatures: [
      'Kryptowährungsmarktdaten',
      'Bis zu 500 Kryptowährungen',
      'Basisdiagramme',
      'Kryptomarktnachrichten',
      'CoinPilot Academy',
      'Persönliches Portfolio'
    ],
    premiumFeatures: [
      'Alles aus dem Free-Tarif',
      'Erweiterte Marktanalysen',
      'Erweiterte Diagramme',
      'Zusätzliche Portfolio-Werkzeuge',
      'Erweiterte Anpassung der Oberfläche',
      'Bevorzugter Zugang zu neuen Funktionen'
    ],
    unavailable: [
      'Erweiterte Analysen',
      'Erweiterte Diagrammwerkzeuge',
      'Erweiterte Oberflächenanpassung'
    ],
    noteTitle: 'Transparente Bedingungen',
    note1: 'CoinPilot bietet Informations- und Analysewerkzeuge. Die Plattform nimmt keine Einzahlungen entgegen, verwahrt keine Kundengelder und führt keine Handelsgeschäfte aus.',
    note2: 'Premium kostet 9,99 € pro Monat. Die Zahlung wird über Stripe abgewickelt. Die Verwaltung und Kündigung des Abonnements ist über das Zahlungsportal möglich.',
    login: 'Bitte melde dich zuerst bei deinem CoinPilot-Konto an.',
    checkoutError: 'Die Zahlung konnte nicht geöffnet werden. Bitte versuche es erneut.',
    sessionError: 'Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.',
    freeAlert: 'Du hast den kostenlosen CoinPilot-Tarif gewählt.'
  },

  uk: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Обери свій тариф',
    description: 'Почни безкоштовно та переходь на Premium, коли знадобляться додаткові інструменти.',
    popular: 'ПОПУЛЯРНИЙ',
    freeDescription: 'Основні інструменти для знайомства з крипторинком.',
    premiumDescription: 'Розширені інструменти для глибокого аналізу ринку.',
    forever: 'назавжди',
    month: 'на місяць',
    included: 'До тарифу входить',
    freeButton: 'Почати безкоштовно',
    premiumButton: 'Обрати Premium',
    premiumActive: 'Premium активний',
    checking: 'Перевірка підписки...',
    loading: 'Перехід до оплати...',
    freeFeatures: [
      'Дані криптовалютного ринку',
      'До 500 криптовалют',
      'Базові графіки',
      'Новини крипторинку',
      'Академія CoinPilot',
      'Особистий портфель'
    ],
    premiumFeatures: [
      'Усе з тарифу Free',
      'Розширена аналітика ринку',
      'Просунуті графіки',
      'Додаткові інструменти портфеля',
      'Розширене налаштування інтерфейсу',
      'Пріоритетний доступ до нових функцій'
    ],
    unavailable: [
      'Розширена аналітика',
      'Просунуті інструменти графіків',
      'Розширене налаштування інтерфейсу'
    ],
    noteTitle: 'Прозорі умови',
    note1: 'CoinPilot надає інформаційні та аналітичні інструменти. Платформа не приймає депозити, не зберігає кошти користувачів і не виконує торгові операції.',
    note2: 'Premium коштує 9,99 € на місяць. Оплата обробляється Stripe. Керування підпискою та її скасування доступні через платіжний портал.',
    login: 'Спочатку увійди до свого облікового запису CoinPilot.',
    checkoutError: 'Не вдалося відкрити оплату. Спробуй ще раз.',
    sessionError: 'Термін дії сесії завершився. Увійди знову.',
    freeAlert: 'Ти обрав безкоштовний тариф CoinPilot.'
  },

  es: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Elige tu plan',
    description: 'Empieza gratis y cambia a Premium cuando necesites más herramientas.',
    popular: 'POPULAR',
    freeDescription: 'Herramientas básicas para conocer el mercado cripto.',
    premiumDescription: 'Herramientas avanzadas para un análisis profundo del mercado.',
    forever: 'para siempre',
    month: 'al mes',
    included: 'Incluido en el plan',
    freeButton: 'Empezar gratis',
    premiumButton: 'Elegir Premium',
    premiumActive: 'Premium activo',
    checking: 'Comprobando suscripción...',
    loading: 'Redirigiendo al pago...',
    freeFeatures: [
      'Datos del mercado de criptomonedas',
      'Hasta 500 criptomonedas',
      'Gráficos básicos',
      'Noticias del mercado cripto',
      'Academia CoinPilot',
      'Cartera personal'
    ],
    premiumFeatures: [
      'Todo lo incluido en Free',
      'Análisis avanzado del mercado',
      'Gráficos avanzados',
      'Herramientas adicionales para la cartera',
      'Personalización ampliada de la interfaz',
      'Acceso prioritario a nuevas funciones'
    ],
    unavailable: [
      'Análisis avanzado',
      'Herramientas avanzadas de gráficos',
      'Personalización ampliada'
    ],
    noteTitle: 'Condiciones transparentes',
    note1: 'CoinPilot ofrece herramientas informativas y analíticas. La plataforma no acepta depósitos, no custodia fondos de usuarios ni ejecuta operaciones comerciales.',
    note2: 'Premium cuesta 9,99 € al mes. Los pagos se procesan mediante Stripe. La gestión y cancelación de la suscripción están disponibles en el portal de pagos.',
    login: 'Inicia sesión en tu cuenta de CoinPilot antes de elegir un plan.',
    checkoutError: 'No se pudo abrir el pago. Inténtalo de nuevo.',
    sessionError: 'Tu sesión ha caducado. Inicia sesión de nuevo.',
    freeAlert: 'Has elegido el plan gratuito de CoinPilot.'
  },

  fr: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Choisissez votre offre',
    description: 'Commencez gratuitement et passez à Premium lorsque vous avez besoin de plus d’outils.',
    popular: 'POPULAIRE',
    freeDescription: 'Les outils essentiels pour découvrir le marché des cryptomonnaies.',
    premiumDescription: 'Des outils avancés pour une analyse approfondie du marché.',
    forever: 'pour toujours',
    month: 'par mois',
    included: 'Inclus dans l’offre',
    freeButton: 'Commencer gratuitement',
    premiumButton: 'Choisir Premium',
    premiumActive: 'Premium actif',
    checking: 'Vérification de l’abonnement...',
    loading: 'Redirection vers le paiement...',
    freeFeatures: [
      'Données du marché des cryptomonnaies',
      'Jusqu’à 500 cryptomonnaies',
      'Graphiques de base',
      'Actualités du marché crypto',
      'Académie CoinPilot',
      'Portefeuille personnel'
    ],
    premiumFeatures: [
      'Tout ce qui est inclus dans Free',
      'Analyses avancées du marché',
      'Graphiques avancés',
      'Outils supplémentaires pour le portefeuille',
      'Personnalisation avancée de l’interface',
      'Accès prioritaire aux nouvelles fonctionnalités'
    ],
    unavailable: [
      'Analyses avancées',
      'Outils graphiques avancés',
      'Personnalisation avancée'
    ],
    noteTitle: 'Conditions transparentes',
    note1: 'CoinPilot fournit des outils informatifs et analytiques. La plateforme n’accepte pas de dépôts, ne conserve pas les fonds des utilisateurs et n’effectue aucune opération de trading.',
    note2: 'Premium coûte 9,99 € par mois. Les paiements sont traités par Stripe. La gestion et la résiliation de l’abonnement sont disponibles via le portail de paiement.',
    login: 'Connectez-vous à votre compte CoinPilot avant de choisir une offre.',
    checkoutError: 'Impossible d’ouvrir le paiement. Veuillez réessayer.',
    sessionError: 'Votre session a expiré. Veuillez vous reconnecter.',
    freeAlert: 'Vous avez choisi l’offre gratuite CoinPilot.'
  },

  pt: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Escolha o seu plano',
    description: 'Comece gratuitamente e passe para Premium quando precisar de mais ferramentas.',
    popular: 'POPULAR',
    freeDescription: 'Ferramentas essenciais para conhecer o mercado cripto.',
    premiumDescription: 'Ferramentas avançadas para uma análise aprofundada do mercado.',
    forever: 'para sempre',
    month: 'por mês',
    included: 'Incluído no plano',
    freeButton: 'Começar grátis',
    premiumButton: 'Escolher Premium',
    premiumActive: 'Premium ativo',
    checking: 'A verificar a assinatura...',
    loading: 'A redirecionar para o pagamento...',
    freeFeatures: [
      'Dados do mercado de criptomoedas',
      'Até 500 criptomoedas',
      'Gráficos básicos',
      'Notícias do mercado cripto',
      'Academia CoinPilot',
      'Portfólio pessoal'
    ],
    premiumFeatures: [
      'Tudo incluído no Free',
      'Análise avançada do mercado',
      'Gráficos avançados',
      'Ferramentas adicionais de portfólio',
      'Personalização avançada da interface',
      'Acesso prioritário a novos recursos'
    ],
    unavailable: [
      'Análise avançada',
      'Ferramentas avançadas de gráficos',
      'Personalização avançada da interface'
    ],
    noteTitle: 'Condições transparentes',
    note1: 'A CoinPilot fornece ferramentas informativas e analíticas. A plataforma não aceita depósitos, não guarda fundos dos utilizadores e não executa operações de negociação.',
    note2: 'O Premium custa 9,99 € por mês. Os pagamentos são processados pela Stripe. A gestão e o cancelamento da assinatura estão disponíveis no portal de pagamentos.',
    login: 'Entre na sua conta CoinPilot antes de escolher um plano.',
    checkoutError: 'Não foi possível abrir o pagamento. Tente novamente.',
    sessionError: 'A sua sessão expirou. Inicie sessão novamente.',
    freeAlert: 'Você escolheu o plano gratuito CoinPilot.'
  },

  tr: {
    label: 'COINPILOT MEMBERSHIP',
    title: 'Planını seç',
    description: 'Ücretsiz başla ve daha fazla araca ihtiyaç duyduğunda Premium’a geç.',
    popular: 'POPÜLER',
    freeDescription: 'Kripto piyasasını keşfetmek için temel araçlar.',
    premiumDescription: 'Derinlemesine piyasa analizi için gelişmiş araçlar.',
    forever: 'süresiz',
    month: 'aylık',
    included: 'Plana dahil olanlar',
    freeButton: 'Ücretsiz başla',
    premiumButton: 'Premium’u seç',
    premiumActive: 'Premium aktif',
    checking: 'Abonelik kontrol ediliyor...',
    loading: 'Ödeme sayfasına yönlendiriliyor...',
    freeFeatures: [
      'Kripto para piyasa verileri',
      '500 kripto paraya kadar',
      'Temel grafikler',
      'Kripto piyasası haberleri',
      'CoinPilot Akademisi',
      'Kişisel portföy'
    ],
    premiumFeatures: [
      'Free planındaki her şey',
      'Gelişmiş piyasa analizi',
      'Gelişmiş grafikler',
      'Ek portföy araçları',
      'Gelişmiş arayüz özelleştirme',
      'Yeni özelliklere öncelikli erişim'
    ],
    unavailable: [
      'Gelişmiş analiz',
      'Gelişmiş grafik araçları',
      'Gelişmiş arayüz özelleştirme'
    ],
    noteTitle: 'Şeffaf koşullar',
    note1: 'CoinPilot bilgi ve analiz araçları sunar. Platform para yatırma kabul etmez, kullanıcı fonlarını saklamaz ve alım satım işlemleri gerçekleştirmez.',
    note2: 'Premium aylık 9,99 € tutarındadır. Ödemeler Stripe üzerinden işlenir. Abonelik yönetimi ve iptali ödeme portalından yapılabilir.',
    login: 'Bir plan seçmeden önce CoinPilot hesabınıza giriş yapın.',
    checkoutError: 'Ödeme sayfası açılamadı. Lütfen tekrar deneyin.',
    sessionError: 'Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.',
    freeAlert: 'Ücretsiz CoinPilot planını seçtiniz.'
  }
}

const portalTranslations = {
  pl: {
    manage: 'Zarządzaj subskrypcją',
    loading: 'Otwieranie portalu płatności...',
    error: 'Nie udało się otworzyć zarządzania subskrypcją. Spróbuj ponownie.'
  },
  cs: {
    manage: 'Spravovat předplatné',
    loading: 'Otevírání platebního portálu...',
    error: 'Správa předplatného se nepodařila otevřít. Zkuste to znovu.'
  },
  ro: {
    manage: 'Gestionează abonamentul',
    loading: 'Se deschide portalul de plăți...',
    error: 'Gestionarea abonamentului nu a putut fi deschisă. Încearcă din nou.'
  },
  ru: {
    manage: 'Управлять подпиской',
    loading: 'Открываем платёжный портал...',
    error: 'Не удалось открыть управление подпиской. Попробуйте ещё раз.'
  },
  it: {
    "manage": "Gestisci abbonamento",
    "loading": "Apertura del portale di pagamento...",
    "error": "Impossibile aprire la gestione dell'abbonamento. Riprova."
  },
  nl: {
    "manage": "Abonnement beheren",
    "loading": "Betaalportaal openen...",
    "error": "Abonnementsbeheer openen is niet gelukt. Probeer het opnieuw."
  },
  el: {
    "manage": "Διαχείριση συνδρομής",
    "loading": "Άνοιγμα πύλης πληρωμών...",
    "error": "Δεν ήταν δυνατό το άνοιγμα της διαχείρισης συνδρομής. Δοκίμασε ξανά."
  },
  en: {
    manage: 'Manage subscription',
    loading: 'Opening billing portal...',
    error: 'Unable to open subscription management. Please try again.'
  },
  sk: {
    "manage": "Spravovať predplatné",
    "loading": "Otvára sa platobný portál...",
    "error": "Správu predplatného sa nepodarilo otvoriť. Skúste to znova."
  },
  hu: {
    "manage": "Előfizetés kezelése",
    "loading": "Fizetési portál megnyitása...",
    "error": "Nem sikerült megnyitni az előfizetés kezelését. Próbáld újra."
  },
  hr: {
    "manage": "Upravljaj pretplatom",
    "loading": "Otvaranje portala za plaćanje...",
    "error": "Nije moguće otvoriti upravljanje pretplatom. Pokušajte ponovno."
  },
  sl: {
    "manage": "Upravljanje naročnine",
    "loading": "Odpiranje plačilnega portala...",
    "error": "Upravljanja naročnine ni bilo mogoče odpreti. Poskusite znova."
  },
  bg: {
    "manage": "Управление на абонамента",
    "loading": "Отваряне на портала за плащане...",
    "error": "Управлението на абонамента не може да бъде отворено. Опитайте отново."
  },

  de: {
    manage: 'Abonnement verwalten',
    loading: 'Zahlungsportal wird geöffnet...',
    error: 'Das Abonnementportal konnte nicht geöffnet werden. Bitte erneut versuchen.'
  },
  uk: {
    manage: 'Керувати підпискою',
    loading: 'Відкриваємо платіжний портал...',
    error: 'Не вдалося відкрити керування підпискою. Спробуй ще раз.'
  },
  es: {
    manage: 'Gestionar suscripción',
    loading: 'Abriendo el portal de pagos...',
    error: 'No se pudo abrir la gestión de la suscripción. Inténtalo de nuevo.'
  },
  fr: {
    manage: 'Gérer l’abonnement',
    loading: 'Ouverture du portail de paiement...',
    error: 'Impossible d’ouvrir la gestion de l’abonnement. Veuillez réessayer.'
  },
  pt: {
    manage: 'Gerir assinatura',
    loading: 'A abrir o portal de pagamentos...',
    error: 'Não foi possível abrir a gestão da assinatura. Tente novamente.'
  },
  tr: {
    manage: 'Aboneliği yönet',
    loading: 'Ödeme portalı açılıyor...',
    error: 'Abonelik yönetimi açılamadı. Lütfen tekrar deneyin.'
  }
}

export default function Subscription({
  user,
  onLoginClick,
  language = 'ru'
}) {
  const [selectedPlan, setSelectedPlan] = useState('free')
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [portalLoading, setPortalLoading] = useState(false)
  const [premiumActive, setPremiumActive] = useState(false)
  const [subscriptionChecking, setSubscriptionChecking] = useState(true)

  const t = translations[language] || translations.en
  const portalText = portalTranslations[language] || portalTranslations.en

  useEffect(() => {
    let cancelled = false

    async function checkSubscription() {
      if (!user?.id) {
        setPremiumActive(false)
        setSubscriptionChecking(false)
        return
      }

      setSubscriptionChecking(true)

      try {
        const { data, error } = await supabase
          .from('subscriptions')
          .select('plan, status')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false })
          .limit(1)
          .maybeSingle()

        if (cancelled) return

        if (error) {
          console.error('Subscription status error:', error)
          setPremiumActive(false)
        } else {
          const active =
            data?.plan === 'premium' &&
            data?.status === 'active'

          setPremiumActive(active)

          if (active) {
            setSelectedPlan('premium')
          }
        }
      } catch (error) {
        if (!cancelled) {
          console.error('Subscription check failed:', error)
          setPremiumActive(false)
        }
      } finally {
        if (!cancelled) {
          setSubscriptionChecking(false)
        }
      }
    }

    checkSubscription()

    const handleFocus = () => {
      checkSubscription()
    }

    window.addEventListener('focus', handleFocus)

    return () => {
      cancelled = true
      window.removeEventListener('focus', handleFocus)
    }
  }, [user?.id])

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '0 €',
      period: t.forever,
      description: t.freeDescription,
      features: t.freeFeatures,
      unavailable: t.unavailable
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '9,99 €',
      period: t.month,
      description: t.premiumDescription,
      popular: true,
      features: t.premiumFeatures,
      unavailable: []
    }
  ]

  async function choosePlan(planId) {
    setSelectedPlan(planId)

    if (!user) {
      alert(t.login)
      onLoginClick?.()
      return
    }

    if (planId === 'free') {
      alert(t.freeAlert)
      return
    }

    if (premiumActive || subscriptionChecking || checkoutLoading) {
      return
    }

    setCheckoutLoading(true)

    try {
      const { data, error } = await supabase.auth.getSession()

      if (error || !data?.session?.access_token) {
        alert(t.sessionError)
        return
      }

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
      const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

      if (!supabaseUrl || !publishableKey) {
        throw new Error('Supabase configuration is missing')
      }

      const response = await fetch(
        `${supabaseUrl}/functions/v1/stripe-checkout`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.session.access_token}`,
            'apikey': publishableKey
          },
          body: JSON.stringify({})
        }
      )

      const result = await response.json()

      if (!response.ok || !result?.url) {
        console.error('Stripe Checkout error:', result)
        throw new Error(result?.error || 'Checkout session creation failed')
      }

      window.location.assign(result.url)
    } catch (error) {
      console.error('Premium checkout error:', error)
      alert(t.checkoutError)
    } finally {
      setCheckoutLoading(false)
    }
  }

  async function manageSubscription() {
    if (!user || portalLoading) return

    setPortalLoading(true)

    try {
      const { data, error } = await supabase.auth.getSession()

      if (error || !data?.session?.access_token) {
        alert(t.sessionError)
        return
      }

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
      const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

      if (!supabaseUrl || !publishableKey) {
        throw new Error('Supabase configuration is missing')
      }

      const response = await fetch(
        `${supabaseUrl}/functions/v1/stripe-portal`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.session.access_token}`,
            'apikey': publishableKey
          },
          body: JSON.stringify({})
        }
      )

      const result = await response.json()

      if (!response.ok || !result?.url) {
        console.error('Stripe Billing Portal error:', result)
        throw new Error(result?.error || 'Billing Portal session creation failed')
      }

      window.location.assign(result.url)
    } catch (error) {
      console.error('Subscription management error:', error)
      alert(portalText.error)
    } finally {
      setPortalLoading(false)
    }
  }

  return (
    <main className="subscription-page">
      <section className="subscription-heading">
        <p className="subscription-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.description}</p>
      </section>

      <section className="subscription-plans">
        {plans.map(plan => (
          <article
            className={`subscription-card ${plan.popular ? 'popular' : ''} ${selectedPlan === plan.id ? 'selected-plan' : ''}`}
            key={plan.id}
          >
            {plan.popular && (
              <span className="popular-label">
                {t.popular}
              </span>
            )}

            <h2>{plan.name}</h2>

            <p className="plan-description">
              {plan.description}
            </p>

            <div className="plan-price">
              <strong>{plan.price}</strong>
              <span>{plan.period}</span>
            </div>

            <button
              className={
                plan.id === 'premium'
                  ? 'plan-button premium-button'
                  : 'plan-button'
              }
              onClick={() => choosePlan(plan.id)}
              disabled={
                plan.id === 'premium' &&
                (checkoutLoading || subscriptionChecking || premiumActive)
              }
            >
              {plan.id === 'premium'
                ? premiumActive
                  ? t.premiumActive
                  : subscriptionChecking
                    ? t.checking
                    : checkoutLoading
                      ? t.loading
                      : t.premiumButton
                : t.freeButton}
            </button>

            {plan.id === 'premium' && premiumActive && (
              <button
                type="button"
                className="plan-button"
                onClick={manageSubscription}
                disabled={portalLoading || subscriptionChecking}
              >
                {portalLoading ? portalText.loading : portalText.manage}
              </button>
            )}

            <div className="plan-features">
              <h3>{t.included}</h3>

              {plan.features.map((feature, index) => (
                <div
                  className="plan-feature"
                  key={`${plan.id}-feature-${index}`}
                >
                  <span className="feature-check">✓</span>
                  <span>{feature}</span>
                </div>
              ))}

              {plan.unavailable.map((feature, index) => (
                <div
                  className="plan-feature unavailable"
                  key={`${plan.id}-unavailable-${index}`}
                >
                  <span>—</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="subscription-note">
        <h3>{t.noteTitle}</h3>
        <p>{t.note1}</p>
        <p>{t.note2}</p>
      </section>
    </main>
  )
}

