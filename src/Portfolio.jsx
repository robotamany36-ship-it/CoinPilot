
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import { translate } from './translations'
import PortfolioAnalytics from './PortfolioAnalytics'
import './Portfolio.css'

const portfolioTranslations = {
  pl: {
    eyebrow: "TWOJE AKTYWA KRYPTO",
    title: "Mój portfel",
    description: "Zarządzaj swoimi aktywami kryptowalutowymi.",
    refresh: "Odśwież",
    value: "Wartość portfela",
    invested: "Zainwestowano",
    profit: "Łączny zysk / strata",
    realized: "Zrealizowany zysk",
    unrealized: "Niezrealizowany zysk",
    add: "Dodaj transakcję",
    coin: "Moneta",
    type: "Rodzaj transakcji",
    buy: "Kupno",
    sell: "Sprzedaż",
    quantity: "Ilość",
    price: "Cena za monetę",
    fee: "Opłata",
    addButton: "Dodaj transakcję",
    saving: "Zapisywanie...",
    assets: "Moje aktywa",
    history: "Historia transakcji",
    date: "Data",
    operation: "Operacja",
    amount: "Kwota",
    noAssets: "Brak aktywów. Dodaj pierwszy zakup.",
    noHistory: "Historia transakcji jest pusta.",
    loading: "Ładowanie portfela...",
    login: "Zaloguj się do CoinPilot, aby zobaczyć portfel.",
    invalidSymbol: "Wprowadź prawidłowy symbol monety.",
    invalidNumbers: "Sprawdź ilość, cenę i opłatę.",
    insufficient: "Za mało monet, aby zrealizować tę sprzedaż.",
    saved: "Transakcja została zapisana.",
    duplicate: "Ta transakcja została już wysłana. Poczekaj.",
    example: "Na przykład BTC",
    currency: "Waluta",
    rateError: "Nie udało się pobrać kursu wymiany. Spróbuj ponownie.",
    loadError: "Nie udało się załadować transakcji portfela.",
    cost: "Cena nabycia",
    proceeds: "Wpływy ze sprzedaży"
  },
  cs: {
    eyebrow: "VAŠE KRYPTOAKTIVA",
    title: "Moje portfolio",
    description: "Spravujte svá kryptoměnová aktiva.",
    refresh: "Obnovit",
    value: "Hodnota portfolia",
    invested: "Investováno",
    profit: "Celkový zisk / ztráta",
    realized: "Realizovaný zisk",
    unrealized: "Nerealizovaný zisk",
    add: "Přidat transakci",
    coin: "Mince",
    type: "Typ transakce",
    buy: "Nákup",
    sell: "Prodej",
    quantity: "Množství",
    price: "Cena za minci",
    fee: "Poplatek",
    addButton: "Přidat transakci",
    saving: "Ukládání...",
    assets: "Moje aktiva",
    history: "Historie transakcí",
    date: "Datum",
    operation: "Operace",
    amount: "Částka",
    noAssets: "Zatím nemáte žádná aktiva. Přidejte svůj první nákup.",
    noHistory: "Historie transakcí je prázdná.",
    loading: "Načítání portfolia...",
    login: "Pro zobrazení portfolia se přihlaste do CoinPilot.",
    invalidSymbol: "Zadejte platný symbol mince.",
    invalidNumbers: "Zkontrolujte množství, cenu a poplatek.",
    insufficient: "Pro tento prodej nemáte dostatek mincí.",
    saved: "Transakce byla úspěšně uložena.",
    duplicate: "Tato transakce již byla odeslána. Počkejte prosím.",
    example: "Například BTC",
    currency: "Měna",
    rateError: "Nepodařilo se získat směnný kurz. Zkuste to znovu.",
    loadError: "Nepodařilo se načíst transakce portfolia.",
    cost: "Pořizovací cena",
    proceeds: "Výtěžek z prodeje"
  },
  ro: {
    eyebrow: "ACTIVELE TALE CRIPTO",
    title: "Portofoliul meu",
    description: "Gestionează-ți activele în criptomonede.",
    refresh: "Reîmprospătează",
    value: "Valoarea portofoliului",
    invested: "Investit",
    profit: "Profit / pierdere totală",
    realized: "Profit realizat",
    unrealized: "Profit nerealizat",
    add: "Adaugă tranzacție",
    coin: "Monedă",
    type: "Tipul tranzacției",
    buy: "Cumpărare",
    sell: "Vânzare",
    quantity: "Cantitate",
    price: "Preț per monedă",
    fee: "Comision",
    addButton: "Adaugă tranzacție",
    saving: "Se salvează...",
    assets: "Activele mele",
    history: "Istoricul tranzacțiilor",
    date: "Data",
    operation: "Operațiune",
    amount: "Sumă",
    noAssets: "Nu ai încă active. Adaugă prima achiziție.",
    noHistory: "Istoricul tranzacțiilor este gol.",
    loading: "Se încarcă portofoliul...",
    login: "Autentifică-te în CoinPilot pentru a vedea portofoliul.",
    invalidSymbol: "Introdu un simbol valid al monedei.",
    invalidNumbers: "Verifică cantitatea, prețul și comisionul.",
    insufficient: "Nu ai suficiente monede pentru această vânzare.",
    saved: "Tranzacția a fost salvată cu succes.",
    duplicate: "Această tranzacție a fost deja trimisă. Așteaptă.",
    example: "De exemplu BTC",
    currency: "Monedă",
    rateError: "Nu s-a putut obține cursul de schimb. Încearcă din nou.",
    loadError: "Nu s-au putut încărca tranzacțiile portofoliului.",
    cost: "Cost de achiziție",
    proceeds: "Încasări din vânzare"
  },

  it: {
    "eyebrow": "I TUOI ASSET CRYPTO",
    "title": "Il mio portafoglio",
    "description": "Gestisci i tuoi asset in criptovalute.",
    "refresh": "Aggiorna",
    "value": "Valore del portafoglio",
    "invested": "Investito",
    "profit": "Profitto / perdita totale",
    "realized": "Profitto realizzato",
    "unrealized": "Profitto non realizzato",
    "add": "Aggiungi transazione",
    "coin": "Moneta",
    "type": "Tipo di transazione",
    "buy": "Acquisto",
    "sell": "Vendita",
    "quantity": "Quantità",
    "price": "Prezzo per moneta",
    "fee": "Commissione",
    "addButton": "Aggiungi transazione",
    "saving": "Salvataggio...",
    "assets": "I miei asset",
    "history": "Cronologia transazioni",
    "date": "Data",
    "operation": "Operazione",
    "amount": "Importo",
    "noAssets": "Nessun asset. Aggiungi il tuo primo acquisto.",
    "noHistory": "La cronologia delle transazioni è vuota.",
    "loading": "Caricamento del portafoglio...",
    "login": "Accedi a CoinPilot per visualizzare il portafoglio.",
    "invalidSymbol": "Inserisci un simbolo valido.",
    "invalidNumbers": "Controlla quantità, prezzo e commissione.",
    "insufficient": "Non hai abbastanza monete per questa vendita.",
    "saved": "Transazione salvata correttamente.",
    "duplicate": "Questa transazione è già stata inviata. Attendi.",
    "example": "Ad esempio BTC",
    "currency": "Valuta",
    "rateError": "Impossibile recuperare il tasso di cambio. Riprova.",
    "loadError": "Impossibile caricare le transazioni del portafoglio.",
    "cost": "Prezzo di carico",
    "proceeds": "Ricavo della vendita"
  },
  nl: {
    "eyebrow": "JOUW CRYPTO-ACTIVA",
    "title": "Mijn portfolio",
    "description": "Beheer je crypto-activa.",
    "refresh": "Vernieuwen",
    "value": "Portfoliowaarde",
    "invested": "Geïnvesteerd",
    "profit": "Totale winst / verlies",
    "realized": "Gerealiseerde winst",
    "unrealized": "Ongerealiseerde winst",
    "add": "Transactie toevoegen",
    "coin": "Munt",
    "type": "Transactietype",
    "buy": "Kopen",
    "sell": "Verkopen",
    "quantity": "Hoeveelheid",
    "price": "Prijs per munt",
    "fee": "Kosten",
    "addButton": "Transactie toevoegen",
    "saving": "Opslaan...",
    "assets": "Mijn activa",
    "history": "Transactiegeschiedenis",
    "date": "Datum",
    "operation": "Bewerking",
    "amount": "Bedrag",
    "noAssets": "Nog geen activa. Voeg je eerste aankoop toe.",
    "noHistory": "De transactiegeschiedenis is leeg.",
    "loading": "Portfolio laden...",
    "login": "Meld je aan bij CoinPilot om je portfolio te bekijken.",
    "invalidSymbol": "Voer een geldig muntsymbool in.",
    "invalidNumbers": "Controleer hoeveelheid, prijs en kosten.",
    "insufficient": "Niet genoeg munten voor deze verkoop.",
    "saved": "Transactie succesvol opgeslagen.",
    "duplicate": "Deze transactie is al verzonden. Even geduld.",
    "example": "Bijvoorbeeld BTC",
    "currency": "Valuta",
    "rateError": "Wisselkoers ophalen is niet gelukt. Probeer het opnieuw.",
    "loadError": "Portfoliotransacties laden is niet gelukt.",
    "cost": "Kostprijs",
    "proceeds": "Verkoopopbrengst"
  },
  el: {
    "eyebrow": "ΤΑ CRYPTO ΠΕΡΙΟΥΣΙΑΚΑ ΣΟΥ ΣΤΟΙΧΕΙΑ",
    "title": "Το χαρτοφυλάκιό μου",
    "description": "Διαχειρίσου τα περιουσιακά σου στοιχεία σε κρυπτονομίσματα.",
    "refresh": "Ανανέωση",
    "value": "Αξία χαρτοφυλακίου",
    "invested": "Επενδεδυμένα",
    "profit": "Συνολικό κέρδος / ζημία",
    "realized": "Πραγματοποιημένο κέρδος",
    "unrealized": "Μη πραγματοποιημένο κέρδος",
    "add": "Προσθήκη συναλλαγής",
    "coin": "Νόμισμα",
    "type": "Τύπος συναλλαγής",
    "buy": "Αγορά",
    "sell": "Πώληση",
    "quantity": "Ποσότητα",
    "price": "Τιμή ανά νόμισμα",
    "fee": "Προμήθεια",
    "addButton": "Προσθήκη συναλλαγής",
    "saving": "Αποθήκευση...",
    "assets": "Τα περιουσιακά μου στοιχεία",
    "history": "Ιστορικό συναλλαγών",
    "date": "Ημερομηνία",
    "operation": "Πράξη",
    "amount": "Ποσό",
    "noAssets": "Δεν υπάρχουν ακόμη στοιχεία. Πρόσθεσε την πρώτη αγορά σου.",
    "noHistory": "Το ιστορικό συναλλαγών είναι κενό.",
    "loading": "Φόρτωση χαρτοφυλακίου...",
    "login": "Συνδέσου στο CoinPilot για να δεις το χαρτοφυλάκιό σου.",
    "invalidSymbol": "Εισήγαγε έγκυρο σύμβολο νομίσματος.",
    "invalidNumbers": "Έλεγξε την ποσότητα, την τιμή και την προμήθεια.",
    "insufficient": "Δεν έχεις αρκετά νομίσματα για αυτήν την πώληση.",
    "saved": "Η συναλλαγή αποθηκεύτηκε με επιτυχία.",
    "duplicate": "Αυτή η συναλλαγή έχει ήδη υποβληθεί. Περίμενε.",
    "example": "Για παράδειγμα BTC",
    "currency": "Νόμισμα",
    "rateError": "Δεν ήταν δυνατή η ανάκτηση της ισοτιμίας. Δοκίμασε ξανά.",
    "loadError": "Δεν ήταν δυνατή η φόρτωση των συναλλαγών χαρτοφυλακίου.",
    "cost": "Κόστος κτήσης",
    "proceeds": "Έσοδα πώλησης"
  },
  sv:     {
        eyebrow: "DINA KRYPTO TILLGÅNGAR",
        title: "Min portfölj",
        description: "Hantera dina kryptotillgångar.",
        refresh: "Uppdatera",
        value: "Portföljvärde",
        invested: "Investerat",
        profit: "Total vinst / förlust",
        realized: "Realiserad vinst",
        unrealized: "Orealiserad vinst",
        add: "Lägg till transaktion",
        coin: "Mynt",
        type: "Transaktionstyp",
        buy: "Köp",
        sell: "Sälj",
        quantity: "Antal",
        price: "Pris per mynt",
        fee: "Avgift",
        addButton: "Lägg till transaktion",
        saving: "Sparar...",
        assets: "Mina tillgångar",
        history: "Transaktionshistorik",
        date: "Datum",
        operation: "Åtgärd",
        amount: "Belopp",
        noAssets: "Inga tillgångar ännu. Lägg till ditt första köp.",
        noHistory: "Transaktionshistoriken är tom.",
        loading: "Läser in portföljen...",
        login: "Logga in på CoinPilot för att se din portfölj.",
        invalidSymbol: "Ange en giltig myntsymbol.",
        invalidNumbers: "Kontrollera antal, pris och avgift.",
        insufficient: "Du har inte tillräckligt många mynt för den här försäljningen.",
        saved: "Transaktionen har sparats.",
        duplicate: "Transaktionen har redan skickats. Vänta.",
        example: "Till exempel BTC",
        currency: "Valuta",
        rateError: "Det gick inte att hämta växelkursen. Försök igen.",
        loadError: "Det gick inte att läsa in portföljtransaktionerna.",
        cost: "Anskaffningsvärde",
        proceeds: "Försäljningsintäkt"
    },
  da:     {
        eyebrow: "DINE KRYPTOAKTIVER",
        title: "Min portefølje",
        description: "Administrer dine kryptoaktiver.",
        refresh: "Opdater",
        value: "Porteføljeværdi",
        invested: "Investeret",
        profit: "Samlet gevinst / tab",
        realized: "Realiseret gevinst",
        unrealized: "Urealiseret gevinst",
        add: "Tilføj transaktion",
        coin: "Mønt",
        type: "Transaktionstype",
        buy: "Køb",
        sell: "Sælg",
        quantity: "Antal",
        price: "Pris pr. mønt",
        fee: "Gebyr",
        addButton: "Tilføj transaktion",
        saving: "Gemmer...",
        assets: "Mine aktiver",
        history: "Transaktionshistorik",
        date: "Dato",
        operation: "Handling",
        amount: "Beløb",
        noAssets: "Ingen aktiver endnu. Tilføj dit første køb.",
        noHistory: "Transaktionshistorikken er tom.",
        loading: "Indlæser portefølje...",
        login: "Log ind på CoinPilot for at se din portefølje.",
        invalidSymbol: "Indtast et gyldigt møntsymbol.",
        invalidNumbers: "Kontrollér antal, pris og gebyr.",
        insufficient: "Du har ikke nok mønter til dette salg.",
        saved: "Transaktionen er gemt.",
        duplicate: "Denne transaktion er allerede sendt. Vent venligst.",
        example: "For eksempel BTC",
        currency: "Valuta",
        rateError: "Valutakursen kunne ikke hentes. Prøv igen.",
        loadError: "Porteføljetransaktionerne kunne ikke indlæses.",
        cost: "Kostpris",
        proceeds: "Salgsprovenu"
    },
  no:     {
        eyebrow: "DINE KRYPTOAKTIVA",
        title: "Min portefølje",
        description: "Administrer kryptoaktivaene dine.",
        refresh: "Oppdater",
        value: "Porteføljeverdi",
        invested: "Investert",
        profit: "Samlet gevinst / tap",
        realized: "Realisert gevinst",
        unrealized: "Urealisert gevinst",
        add: "Legg til transaksjon",
        coin: "Mynt",
        type: "Transaksjonstype",
        buy: "Kjøp",
        sell: "Selg",
        quantity: "Antall",
        price: "Pris per mynt",
        fee: "Gebyr",
        addButton: "Legg til transaksjon",
        saving: "Lagrer...",
        assets: "Mine aktiva",
        history: "Transaksjonshistorikk",
        date: "Dato",
        operation: "Handling",
        amount: "Beløp",
        noAssets: "Ingen aktiva ennå. Legg til ditt første kjøp.",
        noHistory: "Transaksjonshistorikken er tom.",
        loading: "Laster porteføljen...",
        login: "Logg inn på CoinPilot for å se porteføljen din.",
        invalidSymbol: "Skriv inn et gyldig myntsymbol.",
        invalidNumbers: "Kontroller antall, pris og gebyr.",
        insufficient: "Du har ikke nok mynter til dette salget.",
        saved: "Transaksjonen er lagret.",
        duplicate: "Denne transaksjonen er allerede sendt. Vent litt.",
        example: "For eksempel BTC",
        currency: "Valuta",
        rateError: "Kunne ikke hente valutakursen. Prøv igjen.",
        loadError: "Kunne ikke laste porteføljetransaksjonene.",
        cost: "Kostpris",
        proceeds: "Salgsinntekt"
    },
  fi:     {
        eyebrow: "KRYPTOVARASI",
        title: "Oma salkku",
        description: "Hallitse kryptov varojasi.",
        refresh: "Päivitä",
        value: "Salkun arvo",
        invested: "Sijoitettu",
        profit: "Kokonaistuotto / -tappio",
        realized: "Realisoitu voitto",
        unrealized: "Realisoitumaton voitto",
        add: "Lisää tapahtuma",
        coin: "Kolikko",
        type: "Tapahtuman tyyppi",
        buy: "Osto",
        sell: "Myynti",
        quantity: "Määrä",
        price: "Hinta kolikkoa kohti",
        fee: "Maksu",
        addButton: "Lisää tapahtuma",
        saving: "Tallennetaan...",
        assets: "Omat varat",
        history: "Tapahtumahistoria",
        date: "Päivämäärä",
        operation: "Toiminto",
        amount: "Summa",
        noAssets: "Ei vielä varoja. Lisää ensimmäinen ostoksesi.",
        noHistory: "Tapahtumahistoria on tyhjä.",
        loading: "Ladataan salkkua...",
        login: "Kirjaudu CoinPilotiin nähdäksesi salkkusi.",
        invalidSymbol: "Anna kelvollinen kolikkosymboli.",
        invalidNumbers: "Tarkista määrä, hinta ja maksu.",
        insufficient: "Sinulla ei ole tarpeeksi kolikoita tähän myyntiin.",
        saved: "Tapahtuma tallennettiin.",
        duplicate: "Tämä tapahtuma on jo lähetetty. Odota hetki.",
        example: "Esimerkiksi BTC",
        currency: "Valuutta",
        rateError: "Valuuttakurssia ei voitu hakea. Yritä uudelleen.",
        loadError: "Salkun tapahtumia ei voitu ladata.",
        cost: "Hankintameno",
        proceeds: "Myyntituotto"
    },
  et:     {
        eyebrow: "SINU KRÜPTOVARAD",
        title: "Minu portfell",
        description: "Halda oma krüptovarasid.",
        refresh: "Värskenda",
        value: "Portfelli väärtus",
        invested: "Investeeritud",
        profit: "Kogukasum / -kahjum",
        realized: "Realiseeritud kasum",
        unrealized: "Realiseerimata kasum",
        add: "Lisa tehing",
        coin: "Münt",
        type: "Tehingu tüüp",
        buy: "Ost",
        sell: "Müük",
        quantity: "Kogus",
        price: "Hind mündi kohta",
        fee: "Tasu",
        addButton: "Lisa tehing",
        saving: "Salvestamine...",
        assets: "Minu varad",
        history: "Tehingute ajalugu",
        date: "Kuupäev",
        operation: "Toiming",
        amount: "Summa",
        noAssets: "Varasid veel pole. Lisa oma esimene ost.",
        noHistory: "Tehingute ajalugu on tühi.",
        loading: "Portfelli laadimine...",
        login: "Portfelli vaatamiseks logi CoinPiloti sisse.",
        invalidSymbol: "Sisesta kehtiv mündisümbol.",
        invalidNumbers: "Kontrolli kogust, hinda ja tasu.",
        insufficient: "Selle müügi jaoks pole sul piisavalt münte.",
        saved: "Tehing on salvestatud.",
        duplicate: "See tehing on juba esitatud. Palun oota.",
        example: "Näiteks BTC",
        currency: "Valuuta",
        rateError: "Vahetuskurssi ei õnnestunud hankida. Proovi uuesti.",
        loadError: "Portfelli tehinguid ei õnnestunud laadida.",
        cost: "Soetusmaksumus",
        proceeds: "Müügitulu"
    },
  lv:     {
        eyebrow: "TAVI KRIPTOAKTĪVI",
        title: "Mans portfelis",
        description: "Pārvaldi savus kriptoaktīvus.",
        refresh: "Atsvaidzināt",
        value: "Portfeļa vērtība",
        invested: "Ieguldīts",
        profit: "Kopējā peļņa / zaudējumi",
        realized: "Realizētā peļņa",
        unrealized: "Nerealizētā peļņa",
        add: "Pievienot darījumu",
        coin: "Monēta",
        type: "Darījuma veids",
        buy: "Pirkt",
        sell: "Pārdot",
        quantity: "Daudzums",
        price: "Cena par monētu",
        fee: "Komisija",
        addButton: "Pievienot darījumu",
        saving: "Saglabā...",
        assets: "Mani aktīvi",
        history: "Darījumu vēsture",
        date: "Datums",
        operation: "Darbība",
        amount: "Summa",
        noAssets: "Vēl nav aktīvu. Pievieno savu pirmo pirkumu.",
        noHistory: "Darījumu vēsture ir tukša.",
        loading: "Ielādē portfeli...",
        login: "Piesakies CoinPilot, lai skatītu savu portfeli.",
        invalidSymbol: "Ievadi derīgu monētas simbolu.",
        invalidNumbers: "Pārbaudi daudzumu, cenu un komisiju.",
        insufficient: "Šim pārdošanas darījumam nepietiek monētu.",
        saved: "Darījums ir veiksmīgi saglabāts.",
        duplicate: "Šis darījums jau ir iesniegts. Lūdzu, uzgaidi.",
        example: "Piemēram, BTC",
        currency: "Valūta",
        rateError: "Neizdevās iegūt valūtas maiņas kursu. Mēģini vēlreiz.",
        loadError: "Neizdevās ielādēt portfeļa darījumus.",
        cost: "Iegādes vērtība",
        proceeds: "Pārdošanas ieņēmumi"
    },
  lt:     {
        eyebrow: "TAVO KRIPTO TURTAS",
        title: "Mano portfelis",
        description: "Tvarkyk savo kriptoturtą.",
        refresh: "Atnaujinti",
        value: "Portfelio vertė",
        invested: "Investuota",
        profit: "Bendras pelnas / nuostolis",
        realized: "Realizuotas pelnas",
        unrealized: "Nerealizuotas pelnas",
        add: "Pridėti operaciją",
        coin: "Moneta",
        type: "Operacijos tipas",
        buy: "Pirkimas",
        sell: "Pardavimas",
        quantity: "Kiekis",
        price: "Vienos monetos kaina",
        fee: "Mokestis",
        addButton: "Pridėti operaciją",
        saving: "Saugoma...",
        assets: "Mano turtas",
        history: "Operacijų istorija",
        date: "Data",
        operation: "Veiksmas",
        amount: "Suma",
        noAssets: "Turto dar nėra. Pridėk pirmą pirkimą.",
        noHistory: "Operacijų istorija tuščia.",
        loading: "Įkeliama portfelio informacija...",
        login: "Prisijunk prie CoinPilot, kad matytum savo portfelį.",
        invalidSymbol: "Įvesk tinkamą monetos simbolį.",
        invalidNumbers: "Patikrink kiekį, kainą ir mokestį.",
        insufficient: "Šiam pardavimui neturi pakankamai monetų.",
        saved: "Operacija sėkmingai išsaugota.",
        duplicate: "Ši operacija jau pateikta. Palauk.",
        example: "Pavyzdžiui, BTC",
        currency: "Valiuta",
        rateError: "Nepavyko gauti valiutos kurso. Bandyk dar kartą.",
        loadError: "Nepavyko įkelti portfelio operacijų.",
        cost: "Įsigijimo savikaina",
        proceeds: "Pardavimo pajamos"
    },
  en: {
    eyebrow: 'YOUR CRYPTO ASSETS',
    title: 'My portfolio',
    description: 'Manage your crypto assets.',
    refresh: 'Refresh',
    value: 'Portfolio value',
    invested: 'Invested',
    profit: 'Total profit / loss',
    realized: 'Realized profit',
    unrealized: 'Unrealized profit',
    add: 'Add transaction',
    coin: 'Coin',
    type: 'Transaction type',
    buy: 'Buy',
    sell: 'Sell',
    quantity: 'Quantity',
    price: 'Price per coin',
    fee: 'Fee',
    addButton: 'Add transaction',
    saving: 'Saving...',
    assets: 'My assets',
    history: 'Transaction history',
    date: 'Date',
    operation: 'Operation',
    amount: 'Amount',
    noAssets: 'No assets yet. Add your first purchase.',
    noHistory: 'Transaction history is empty.',
    loading: 'Loading portfolio...',
    login: 'Log in to CoinPilot to see your portfolio.',
    invalidSymbol: 'Enter a valid coin symbol.',
    invalidNumbers: 'Check the quantity, price and fee.',
    insufficient: 'Not enough coins for this sale.',
    saved: 'Transaction saved successfully.',
    duplicate: 'This transaction has already been submitted. Please wait.',
    example: 'For example BTC',
    currency: 'Currency',
    rateError: 'Could not retrieve the exchange rate. Please try again.',
    loadError: 'Could not load portfolio transactions.',
    cost: 'Cost basis',
    proceeds: 'Sale proceeds'
  },
  sk: {
    eyebrow: 'VAŠE KRYPTOAKTÍVA',
    title: 'Moje portfólio',
    description: 'Spravujte svoje kryptoaktíva.',
    refresh: 'Obnoviť',
    value: 'Hodnota portfólia',
    invested: 'Investované',
    profit: 'Celkový zisk / strata',
    realized: 'Realizovaný zisk',
    unrealized: 'Nerealizovaný zisk',
    add: 'Pridať transakciu',
    coin: 'Kryptomena',
    type: 'Typ transakcie',
    buy: 'Kúpiť',
    sell: 'Predať',
    quantity: 'Množstvo',
    price: 'Cena za mincu',
    fee: 'Poplatok',
    addButton: 'Pridať transakciu',
    saving: 'Ukladá sa...',
    assets: 'Moje aktíva',
    history: 'História transakcií',
    date: 'Dátum',
    operation: 'Operácia',
    amount: 'Suma',
    noAssets: 'Zatiaľ nemáte žiadne aktíva. Pridajte svoj prvý nákup.',
    noHistory: 'História transakcií je prázdna.',
    loading: 'Načítava sa portfólio...',
    login: 'Prihláste sa do CoinPilot, aby ste videli svoje portfólio.',
    invalidSymbol: 'Zadajte platný symbol kryptomeny.',
    invalidNumbers: 'Skontrolujte množstvo, cenu a poplatok.',
    insufficient: 'Na tento predaj nemáte dostatok mincí.',
    saved: 'Transakcia bola úspešne uložená.',
    duplicate: 'Táto transakcia už bola odoslaná. Počkajte, prosím.',
    example: 'Napríklad BTC',
    currency: 'Mena',
    rateError: 'Nepodarilo sa získať výmenný kurz. Skúste to znova.',
    loadError: 'Nepodarilo sa načítať transakcie portfólia.',
    cost: 'Nákladová cena',
    proceeds: 'Výnos z predaja',
  },
  hu: {
    eyebrow: 'KRIPTOESZKÖZEID',
    title: 'Portfólióm',
    description: 'Kezeld a kriptoeszközeidet.',
    refresh: 'Frissítés',
    value: 'Portfólió értéke',
    invested: 'Befektetett összeg',
    profit: 'Teljes nyereség / veszteség',
    realized: 'Realizált nyereség',
    unrealized: 'Nem realizált nyereség',
    add: 'Tranzakció hozzáadása',
    coin: 'Kriptovaluta',
    type: 'Tranzakció típusa',
    buy: 'Vásárlás',
    sell: 'Eladás',
    quantity: 'Mennyiség',
    price: 'Egy érme ára',
    fee: 'Díj',
    addButton: 'Tranzakció hozzáadása',
    saving: 'Mentés...',
    assets: 'Eszközeim',
    history: 'Tranzakciós előzmények',
    date: 'Dátum',
    operation: 'Művelet',
    amount: 'Összeg',
    noAssets: 'Még nincsenek eszközeid. Add hozzá az első vásárlásodat.',
    noHistory: 'A tranzakciós előzmények üresek.',
    loading: 'Portfólió betöltése...',
    login: 'Jelentkezz be a CoinPilotba a portfóliód megtekintéséhez.',
    invalidSymbol: 'Adj meg érvényes kriptovaluta-szimbólumot.',
    invalidNumbers: 'Ellenőrizd a mennyiséget, az árat és a díjat.',
    insufficient: 'Nincs elegendő érméd ehhez az eladáshoz.',
    saved: 'A tranzakció sikeresen mentve.',
    duplicate: 'Ezt a tranzakciót már elküldted. Kérjük, várj.',
    example: 'Például BTC',
    currency: 'Pénznem',
    rateError: 'Nem sikerült lekérni az árfolyamot. Próbáld újra.',
    loadError: 'Nem sikerült betölteni a portfólió tranzakcióit.',
    cost: 'Bekerülési érték',
    proceeds: 'Eladási bevétel',
  },
  hr: {
    eyebrow: 'VAŠA KRIPTOIMOVINA',
    title: 'Moj portfelj',
    description: 'Upravljajte svojom kriptoimovinom.',
    refresh: 'Osvježi',
    value: 'Vrijednost portfelja',
    invested: 'Uloženo',
    profit: 'Ukupna dobit / gubitak',
    realized: 'Realizirana dobit',
    unrealized: 'Nerealizirana dobit',
    add: 'Dodaj transakciju',
    coin: 'Kriptovaluta',
    type: 'Vrsta transakcije',
    buy: 'Kupi',
    sell: 'Prodaj',
    quantity: 'Količina',
    price: 'Cijena po kovanici',
    fee: 'Naknada',
    addButton: 'Dodaj transakciju',
    saving: 'Spremanje...',
    assets: 'Moja imovina',
    history: 'Povijest transakcija',
    date: 'Datum',
    operation: 'Operacija',
    amount: 'Iznos',
    noAssets: 'Još nemate imovine. Dodajte svoju prvu kupnju.',
    noHistory: 'Povijest transakcija je prazna.',
    loading: 'Učitavanje portfelja...',
    login: 'Prijavite se u CoinPilot kako biste vidjeli svoj portfelj.',
    invalidSymbol: 'Unesite valjanu oznaku kriptovalute.',
    invalidNumbers: 'Provjerite količinu, cijenu i naknadu.',
    insufficient: 'Nemate dovoljno kovanica za ovu prodaju.',
    saved: 'Transakcija je uspješno spremljena.',
    duplicate: 'Ova je transakcija već poslana. Pričekajte, molimo.',
    example: 'Na primjer BTC',
    currency: 'Valuta',
    rateError: 'Nije moguće dohvatiti tečaj. Pokušajte ponovno.',
    loadError: 'Nije moguće učitati transakcije portfelja.',
    cost: 'Nabavna vrijednost',
    proceeds: 'Prihod od prodaje',
  },
  sl: {
    eyebrow: 'VAŠA KRIPTO SREDSTVA',
    title: 'Moj portfelj',
    description: 'Upravljajte svojimi kripto sredstvi.',
    refresh: 'Osveži',
    value: 'Vrednost portfelja',
    invested: 'Vloženo',
    profit: 'Skupni dobiček / izguba',
    realized: 'Realizirani dobiček',
    unrealized: 'Nerealizirani dobiček',
    add: 'Dodaj transakcijo',
    coin: 'Kriptovaluta',
    type: 'Vrsta transakcije',
    buy: 'Kupi',
    sell: 'Prodaj',
    quantity: 'Količina',
    price: 'Cena na kovanec',
    fee: 'Provizija',
    addButton: 'Dodaj transakcijo',
    saving: 'Shranjevanje...',
    assets: 'Moja sredstva',
    history: 'Zgodovina transakcij',
    date: 'Datum',
    operation: 'Operacija',
    amount: 'Znesek',
    noAssets: 'Za zdaj še nimate sredstev. Dodajte svoj prvi nakup.',
    noHistory: 'Zgodovina transakcij je prazna.',
    loading: 'Nalaganje portfelja...',
    login: 'Prijavite se v CoinPilot za ogled svojega portfelja.',
    invalidSymbol: 'Vnesite veljavno oznako kriptovalute.',
    invalidNumbers: 'Preverite količino, ceno in provizijo.',
    insufficient: 'Za to prodajo nimate dovolj kovancev.',
    saved: 'Transakcija je bila uspešno shranjena.',
    duplicate: 'Ta transakcija je bila že poslana. Počakajte, prosimo.',
    example: 'Na primer BTC',
    currency: 'Valuta',
    rateError: 'Menjalnega tečaja ni bilo mogoče pridobiti. Poskusite znova.',
    loadError: 'Transakcij portfelja ni bilo mogoče naložiti.',
    cost: 'Nabavna vrednost',
    proceeds: 'Prihodek od prodaje',
  },
  bg: {
    eyebrow: 'ВАШИТЕ КРИПТОАКТИВИ',
    title: 'Моят портфейл',
    description: 'Управлявайте своите криптоактиви.',
    refresh: 'Обнови',
    value: 'Стойност на портфейла',
    invested: 'Инвестирани средства',
    profit: 'Обща печалба / загуба',
    realized: 'Реализирана печалба',
    unrealized: 'Нереализирана печалба',
    add: 'Добави транзакция',
    coin: 'Криптовалута',
    type: 'Тип транзакция',
    buy: 'Купи',
    sell: 'Продай',
    quantity: 'Количество',
    price: 'Цена за монета',
    fee: 'Такса',
    addButton: 'Добави транзакция',
    saving: 'Запазване...',
    assets: 'Моите активи',
    history: 'История на транзакциите',
    date: 'Дата',
    operation: 'Операция',
    amount: 'Сума',
    noAssets: 'Все още нямате активи. Добавете първата си покупка.',
    noHistory: 'Историята на транзакциите е празна.',
    loading: 'Зареждане на портфейла...',
    login: 'Влезте в CoinPilot, за да видите портфейла си.',
    invalidSymbol: 'Въведете валиден символ на криптовалута.',
    invalidNumbers: 'Проверете количеството, цената и таксата.',
    insufficient: 'Нямате достатъчно монети за тази продажба.',
    saved: 'Транзакцията е запазена успешно.',
    duplicate: 'Тази транзакция вече е изпратена. Моля, изчакайте.',
    example: 'Например BTC',
    currency: 'Валута',
    rateError: 'Обменният курс не може да бъде получен. Опитайте отново.',
    loadError: 'Транзакциите в портфейла не могат да бъдат заредени.',
    cost: 'Себестойност',
    proceeds: 'Приходи от продажба',
  },

  de: {
    eyebrow: 'DEINE KRYPTO-ASSETS',
    title: 'Mein Portfolio',
    description: 'Verwalte deine Krypto-Assets.',
    refresh: 'Aktualisieren',
    value: 'Portfoliowert',
    invested: 'Investiert',
    profit: 'Gesamtgewinn / -verlust',
    realized: 'Realisierter Gewinn',
    unrealized: 'Nicht realisierter Gewinn',
    add: 'Transaktion hinzufügen',
    coin: 'Coin',
    type: 'Transaktionstyp',
    buy: 'Kauf',
    sell: 'Verkauf',
    quantity: 'Menge',
    price: 'Preis pro Coin',
    fee: 'Gebühr',
    addButton: 'Transaktion hinzufügen',
    saving: 'Wird gespeichert...',
    assets: 'Meine Assets',
    history: 'Transaktionsverlauf',
    date: 'Datum',
    operation: 'Vorgang',
    amount: 'Menge',
    noAssets: 'Noch keine Assets. Füge deinen ersten Kauf hinzu.',
    noHistory: 'Der Transaktionsverlauf ist leer.',
    loading: 'Portfolio wird geladen...',
    login: 'Melde dich bei CoinPilot an, um dein Portfolio zu sehen.',
    invalidSymbol: 'Gib ein gültiges Coin-Symbol ein.',
    invalidNumbers: 'Überprüfe Menge, Preis und Gebühr.',
    insufficient: 'Nicht genügend Coins für diesen Verkauf.',
    saved: 'Transaktion erfolgreich gespeichert.',
    duplicate: 'Diese Transaktion wurde bereits gesendet. Bitte warte.',
    example: 'Zum Beispiel BTC',
    currency: 'Währung',
    rateError: 'Wechselkurs konnte nicht geladen werden. Bitte erneut versuchen.',
    loadError: 'Portfolio-Transaktionen konnten nicht geladen werden.',
    cost: 'Einstandswert',
    proceeds: 'Verkaufserlös'
  },
  ru: {
    eyebrow: 'ТВОИ КРИПТОАКТИВЫ',
    title: 'Мой портфель',
    description: 'Управляй своими криптовалютными активами.',
    refresh: 'Обновить',
    value: 'Стоимость портфеля',
    invested: 'Себестоимость оставшихся активов',
    profit: 'Общая прибыль / убыток',
    realized: 'Реализованная прибыль',
    unrealized: 'Нереализованная прибыль',
    add: 'Добавить операцию',
    coin: 'Монета',
    type: 'Тип операции',
    buy: 'Покупка',
    sell: 'Продажа',
    quantity: 'Количество',
    price: 'Цена за монету',
    fee: 'Комиссия',
    addButton: 'Добавить операцию',
    saving: 'Сохранение...',
    assets: 'Мои активы',
    history: 'История операций',
    date: 'Дата',
    operation: 'Операция',
    amount: 'Количество',
    noAssets: 'Пока нет активов. Добавь первую покупку.',
    noHistory: 'История пока пуста.',
    loading: 'Загружаем портфель...',
    login: 'Войди в CoinPilot, чтобы увидеть свой портфель.',
    invalidSymbol: 'Введи корректный символ монеты.',
    invalidNumbers: 'Проверь количество, цену и комиссию.',
    insufficient: 'Недостаточно монет для этой продажи.',
    saved: 'Операция успешно сохранена.',
    duplicate: 'Эта операция уже отправлена. Подожди немного.',
    example: 'Например BTC',
    currency: 'Валюта',
    rateError: 'Не удалось получить курс валют. Попробуй ещё раз.',
    loadError: 'Не удалось загрузить операции портфеля.',
    cost: 'Себестоимость',
    proceeds: 'Выручка от продажи'
  },
  uk: {
    eyebrow: 'ТВОЇ КРИПТОАКТИВИ',
    title: 'Мій портфель',
    description: 'Керуй своїми криптовалютними активами.',
    refresh: 'Оновити',
    value: 'Вартість портфеля',
    invested: 'Вартість активів, що залишилися',
    profit: 'Загальний прибуток / збиток',
    realized: 'Реалізований прибуток',
    unrealized: 'Нереалізований прибуток',
    add: 'Додати операцію',
    coin: 'Монета',
    type: 'Тип операції',
    buy: 'Купівля',
    sell: 'Продаж',
    quantity: 'Кількість',
    price: 'Ціна за монету',
    fee: 'Комісія',
    addButton: 'Додати операцію',
    saving: 'Збереження...',
    assets: 'Мої активи',
    history: 'Історія операцій',
    date: 'Дата',
    operation: 'Операція',
    amount: 'Кількість',
    noAssets: 'Поки немає активів. Додай першу покупку.',
    noHistory: 'Історія поки порожня.',
    loading: 'Завантажуємо портфель...',
    login: 'Увійди в CoinPilot, щоб побачити свій портфель.',
    invalidSymbol: 'Введи коректний символ монети.',
    invalidNumbers: 'Перевір кількість, ціну та комісію.',
    insufficient: 'Недостатньо монет для цієї продажу.',
    saved: 'Операцію успішно збережено.',
    duplicate: 'Цю операцію вже надіслано. Зачекай трохи.',
    example: 'Наприклад BTC',
    currency: 'Валюта',
    rateError: 'Не вдалося отримати курс валют. Спробуй ще раз.',
    loadError: 'Не вдалося завантажити операції портфеля.',
    cost: 'Собівартість',
    proceeds: 'Виручка від продажу'
  },
  es: {
    eyebrow: 'TUS CRIPTOACTIVOS',
    title: 'Mi cartera',
    description: 'Gestiona tus activos de criptomonedas.',
    refresh: 'Actualizar',
    value: 'Valor de la cartera',
    invested: 'Coste de los activos restantes',
    profit: 'Ganancia / pérdida total',
    realized: 'Ganancia realizada',
    unrealized: 'Ganancia no realizada',
    add: 'Añadir operación',
    coin: 'Moneda',
    type: 'Tipo de operación',
    buy: 'Compra',
    sell: 'Venta',
    quantity: 'Cantidad',
    price: 'Precio por moneda',
    fee: 'Comisión',
    addButton: 'Añadir operación',
    saving: 'Guardando...',
    assets: 'Mis activos',
    history: 'Historial de operaciones',
    date: 'Fecha',
    operation: 'Operación',
    amount: 'Cantidad',
    noAssets: 'Todavía no hay activos. Añade tu primera compra.',
    noHistory: 'El historial está vacío.',
    loading: 'Cargando cartera...',
    login: 'Inicia sesión en CoinPilot para ver tu cartera.',
    invalidSymbol: 'Introduce un símbolo de moneda válido.',
    invalidNumbers: 'Comprueba la cantidad, el precio y la comisión.',
    insufficient: 'No tienes suficientes monedas para esta venta.',
    saved: 'Operación guardada correctamente.',
    duplicate: 'Esta operación ya se ha enviado. Espera un momento.',
    example: 'Por ejemplo BTC',
    currency: 'Moneda',
    rateError: 'No se pudo obtener el tipo de cambio. Inténtalo de nuevo.',
    loadError: 'No se pudieron cargar las operaciones.',
    cost: 'Coste de adquisición',
    proceeds: 'Ingresos por venta'
  },
  fr: {
    eyebrow: 'VOS CRYPTOACTIFS',
    title: 'Mon portefeuille',
    description: 'Gérez vos actifs cryptographiques.',
    refresh: 'Actualiser',
    value: 'Valeur du portefeuille',
    invested: 'Coût des actifs restants',
    profit: 'Profit / perte total',
    realized: 'Profit réalisé',
    unrealized: 'Profit non réalisé',
    add: 'Ajouter une opération',
    coin: 'Cryptomonnaie',
    type: 'Type d’opération',
    buy: 'Achat',
    sell: 'Vente',
    quantity: 'Quantité',
    price: 'Prix par unité',
    fee: 'Frais',
    addButton: 'Ajouter une opération',
    saving: 'Enregistrement...',
    assets: 'Mes actifs',
    history: 'Historique des opérations',
    date: 'Date',
    operation: 'Opération',
    amount: 'Quantité',
    noAssets: 'Aucun actif. Ajoutez votre premier achat.',
    noHistory: 'L’historique est vide.',
    loading: 'Chargement du portefeuille...',
    login: 'Connectez-vous à CoinPilot pour voir votre portefeuille.',
    invalidSymbol: 'Saisissez un symbole valide.',
    invalidNumbers: 'Vérifiez la quantité, le prix et les frais.',
    insufficient: 'Vous ne possédez pas assez de cryptomonnaies.',
    saved: 'Opération enregistrée avec succès.',
    duplicate: 'Cette opération a déjà été envoyée. Veuillez patienter.',
    example: 'Par exemple BTC',
    currency: 'Devise',
    rateError: 'Impossible de récupérer le taux de change. Réessayez.',
    loadError: 'Impossible de charger les opérations du portefeuille.',
    cost: 'Prix de revient',
    proceeds: 'Produit de la vente'
  },
  pt: {
    eyebrow: 'SEUS CRIPTOATIVOS',
    title: 'Meu portfólio',
    description: 'Gerencie seus ativos de criptomoedas.',
    refresh: 'Atualizar',
    value: 'Valor do portfólio',
    invested: 'Custo dos ativos restantes',
    profit: 'Lucro / prejuízo total',
    realized: 'Lucro realizado',
    unrealized: 'Lucro não realizado',
    add: 'Adicionar operação',
    coin: 'Moeda',
    type: 'Tipo de operação',
    buy: 'Compra',
    sell: 'Venda',
    quantity: 'Quantidade',
    price: 'Preço por moeda',
    fee: 'Taxa',
    addButton: 'Adicionar operação',
    saving: 'Salvando...',
    assets: 'Meus ativos',
    history: 'Histórico de operações',
    date: 'Data',
    operation: 'Operação',
    amount: 'Quantidade',
    noAssets: 'Ainda não há ativos. Adicione sua primeira compra.',
    noHistory: 'O histórico está vazio.',
    loading: 'Carregando portfólio...',
    login: 'Entre no CoinPilot para ver seu portfólio.',
    invalidSymbol: 'Insira um símbolo de moeda válido.',
    invalidNumbers: 'Verifique a quantidade, o preço e a taxa.',
    insufficient: 'Você não tem moedas suficientes para esta venda.',
    saved: 'Operação salva com sucesso.',
    duplicate: 'Esta operação já foi enviada. Aguarde um momento.',
    example: 'Por exemplo BTC',
    currency: 'Moeda',
    rateError: 'Não foi possível obter a taxa de câmbio. Tente novamente.',
    loadError: 'Não foi possível carregar as operações.',
    cost: 'Custo dos ativos',
    proceeds: 'Receita da venda'
  },
  tr: {
    eyebrow: 'KRİPTO VARLIKLARIN',
    title: 'Portföyüm',
    description: 'Kripto varlıklarını yönet.',
    refresh: 'Yenile',
    value: 'Portföy değeri',
    invested: 'Kalan varlıkların maliyeti',
    profit: 'Toplam kâr / zarar',
    realized: 'Gerçekleşen kâr',
    unrealized: 'Gerçekleşmemiş kâr',
    add: 'İşlem ekle',
    coin: 'Coin',
    type: 'İşlem türü',
    buy: 'Alış',
    sell: 'Satış',
    quantity: 'Miktar',
    price: 'Coin başına fiyat',
    fee: 'Komisyon',
    addButton: 'İşlem ekle',
    saving: 'Kaydediliyor...',
    assets: 'Varlıklarım',
    history: 'İşlem geçmişi',
    date: 'Tarih',
    operation: 'İşlem',
    amount: 'Miktar',
    noAssets: 'Henüz varlık yok. İlk alımını ekle.',
    noHistory: 'İşlem geçmişi boş.',
    loading: 'Portföy yükleniyor...',
    login: 'Portföyünü görmek için CoinPilot hesabına giriş yap.',
    invalidSymbol: 'Geçerli bir coin sembolü gir.',
    invalidNumbers: 'Miktarı, fiyatı ve komisyonu kontrol et.',
    insufficient: 'Bu satış için yeterli coin yok.',
    saved: 'İşlem başarıyla kaydedildi.',
    duplicate: 'Bu işlem zaten gönderildi. Lütfen bekle.',
    example: 'Örneğin BTC',
    currency: 'Para birimi',
    rateError: 'Döviz kuru alınamadı. Lütfen tekrar dene.',
    loadError: 'Portföy işlemleri yüklenemedi.',
    cost: 'Maliyet',
    proceeds: 'Satış geliri'
  }
}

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

const EPSILON = 0.00000001

function getTransactionRate(transaction) {
  const rate = Number(transaction.fx_to_eur)
  return Number.isFinite(rate) && rate > 0 ? rate : 1
}

function amountToEur(amount, transaction) {
  return Number(amount || 0) / getTransactionRate(transaction)
}

async function getCurrencyRate(currency) {
  const code = String(currency || 'eur').toLowerCase()

  if (code === 'eur') return 1

  const apiKey = import.meta.env.VITE_COINGECKO_API_KEY

  if (!apiKey) {
    throw new Error('CoinGecko API key is missing')
  }

  // Use CoinGecko for both market prices and currency conversion.
  // /exchange_rates returns the value of 1 BTC in each currency.
  const response = await fetch('https://api.coingecko.com/api/v3/exchange_rates', {
    headers: {
      'x-cg-demo-api-key': apiKey
    },
    cache: 'no-store'
  })

  if (!response.ok) {
    throw new Error('CoinGecko exchange-rate service unavailable')
  }

  const data = await response.json()
  const eurPerBtc = Number(data?.rates?.eur?.value)
  const currencyPerBtc = Number(data?.rates?.[code]?.value)

  if (
    !Number.isFinite(eurPerBtc) || eurPerBtc <= 0 ||
    !Number.isFinite(currencyPerBtc) || currencyPerBtc <= 0
  ) {
    throw new Error(`CoinGecko exchange rate unavailable for ${code.toUpperCase()}`)
  }

  // Number of selected-currency units for one EUR.
  return currencyPerBtc / eurPerBtc
}

function formatMoney(value, currency, locale) {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: String(currency || 'EUR').toUpperCase(),
      maximumFractionDigits: 2
    }).format(Number(value) || 0)
  } catch {
    return `${(Number(value) || 0).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${String(currency).toUpperCase()}`
  }
}

export default function Portfolio({
  user,
  coins = [],
  currency = 'eur',
  language = 'ru'
}) {
  const base = portfolioTranslations[language] || portfolioTranslations.en
  const t = useCallback((key) => base[key] || translate(language, key), [base, language])
  const locale = localeMap[language] || 'en-US'
  const displayCurrency = String(currency || 'eur').toLowerCase()

  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [symbol, setSymbol] = useState('')
  const [type, setType] = useState('buy')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [fee, setFee] = useState('0')

  const savingRef = useRef(false)
  const lastSubmissionRef = useRef({ key: '', time: 0 })
  const coinPickerRef = useRef(null)
  const [coinSearchOpen, setCoinSearchOpen] = useState(false)

  const [displayRate, setDisplayRate] = useState(1)

  const filteredCoins = useMemo(() => {
    const query = symbol.trim().toLowerCase()

    const sortedCoins = [...coins].sort((a, b) => {
      const aSymbol = String(a.symbol || '').toLowerCase()
      const bSymbol = String(b.symbol || '').toLowerCase()

      if (query && aSymbol === query && bSymbol !== query) return -1
      if (query && bSymbol === query && aSymbol !== query) return 1

      return 0
    })

    if (!query) return sortedCoins.slice(0, 8)

    return sortedCoins
      .filter((coin) => {
        const name = String(coin.name || '').toLowerCase()
        const ticker = String(coin.symbol || '').toLowerCase()
        return name.includes(query) || ticker.includes(query)
      })
      .slice(0, 8)
  }, [coins, symbol])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        coinPickerRef.current &&
        !coinPickerRef.current.contains(event.target)
      ) {
        setCoinSearchOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
    }
  }, [])

  const selectCoin = (coin) => {
    setSymbol(String(coin.symbol || '').toUpperCase())
    setCoinSearchOpen(false)
  }

  const formatPercent = value => new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: 'exceptZero'
  }).format(value)

  const money = (value) => formatMoney(value, displayCurrency, locale)

  const transactionMoney = (value, transaction) => {
    if (!displayRate) return '—'

    const valueEur = amountToEur(value, transaction)
    return formatMoney(valueEur * displayRate, displayCurrency, locale)
  }

  const loadTransactions = useCallback(async (showLoader = true) => {
    if (!user?.id) {
      setTransactions([])
      setLoading(false)
      return
    }

    if (showLoader) setLoading(true)
    setError('')

    try {
      const { data, error: fetchError } = await supabase
        .from('portfolio_transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true })

      if (fetchError) throw fetchError

      setTransactions(data || [])
    } catch (loadError) {
      console.error('Portfolio load error:', loadError)
      setError(loadError?.message || t('loadError'))
    } finally {
      setLoading(false)
    }
  }, [user, t])

  useEffect(() => {
    Promise.resolve().then(() => loadTransactions(true))
  }, [loadTransactions])

  const accounting = useMemo(() => {
    const result = {}
    let realizedProfitEur = 0

    const orderedTransactions = [...transactions].sort(
      (a, b) =>
        new Date(a.created_at).getTime() -
        new Date(b.created_at).getTime()
    )

    for (const transaction of orderedTransactions) {
      const key = String(transaction.asset_symbol || '').toUpperCase()
      if (!key) continue

      const qty = Number(transaction.quantity)
      const transactionPrice = Number(transaction.price)
      const transactionFee = Number(transaction.fee || 0)

      if (
        !Number.isFinite(qty) ||
        qty <= 0 ||
        !Number.isFinite(transactionPrice) ||
        transactionPrice < 0
      ) {
        continue
      }

      if (!result[key]) {
        result[key] = {
          symbol: key,
          quantity: 0,
          costEur: 0
        }
      }

      const holding = result[key]
      const transactionValueEur = amountToEur(
        qty * transactionPrice,
        transaction
      )
      const feeEur = amountToEur(transactionFee, transaction)

      if (transaction.transaction_type === 'buy') {
        holding.quantity += qty
        holding.costEur += transactionValueEur + feeEur
      }

      if (transaction.transaction_type === 'sell') {
        if (holding.quantity <= EPSILON) continue

        const soldQuantity = Math.min(qty, holding.quantity)
        const averageCostEur = holding.costEur / holding.quantity
        const soldCostEur = averageCostEur * soldQuantity
        const saleProceedsEur =
          amountToEur(soldQuantity * transactionPrice, transaction) - feeEur

        realizedProfitEur += saleProceedsEur - soldCostEur
        holding.costEur = Math.max(0, holding.costEur - soldCostEur)
        holding.quantity = Math.max(0, holding.quantity - soldQuantity)
      }
    }

    return {
      holdings: Object.values(result).filter(
        (holding) => holding.quantity > EPSILON
      ),
      realizedProfitEur
    }
  }, [transactions])

  const holdings = useMemo(() => {
    return accounting.holdings.map((holding) => {
      const coin = coins.find(
        (item) =>
          String(item.symbol || '').toUpperCase() === holding.symbol
      )

      const currentPrice = Number(coin?.current_price || 0)
      const currentValue = holding.quantity * currentPrice

      return {
        ...holding,
        name: coin?.name || holding.symbol,
        image: coin?.image,
        currentPrice,
        currentValue,
        costEur: holding.costEur
      }
    })
  }, [accounting.holdings, coins])

  const totalValue = holdings.reduce(
    (sum, item) => sum + item.currentValue,
    0
  )

  const totalCostEur = holdings.reduce(
    (sum, item) => sum + item.costEur,
    0
  )

  useEffect(() => {
    let active = true

    async function updateDisplayRate() {
      try {
        const rate = await getCurrencyRate(displayCurrency)
        if (active) setDisplayRate(rate)
      } catch (rateError) {
        console.error('Portfolio display-rate error:', rateError)
        if (active) setDisplayRate(displayCurrency === 'eur' ? 1 : null)
      }
    }

    updateDisplayRate()

    return () => {
      active = false
    }
  }, [displayCurrency])

  const totalCost = displayRate
    ? totalCostEur * displayRate
    : 0

  // Рыночная стоимость и себестоимость теперь сравниваются
  // в одной валюте интерфейса.
  const totalUnrealizedProfit = displayRate
    ? totalValue - totalCost
    : 0

  const totalRealizedProfit = displayRate
    ? accounting.realizedProfitEur * displayRate
    : 0

  const totalProfit = totalUnrealizedProfit + totalRealizedProfit

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (savingRef.current) return

    setError('')
    setMessage('')

    if (!user?.id) {
      setError(t('login'))
      return
    }

    const cleanSymbol = symbol.trim().toUpperCase()
    const cleanQuantity = Number(quantity)
    const cleanPrice = Number(price)
    const cleanFee = Number(fee)

    if (!cleanSymbol || cleanSymbol.length > 20) {
      setError(t('invalidSymbol'))
      return
    }

    if (
      !Number.isFinite(cleanQuantity) ||
      cleanQuantity <= 0 ||
      !Number.isFinite(cleanPrice) ||
      cleanPrice <= 0 ||
      !Number.isFinite(cleanFee) ||
      cleanFee < 0
    ) {
      setError(t('invalidNumbers'))
      return
    }

    if (type === 'sell') {
      const holding = holdings.find(
        (item) => item.symbol === cleanSymbol
      )

      if (!holding || cleanQuantity > holding.quantity + EPSILON) {
        setError(t('insufficient'))
        return
      }
    }

    const submissionKey = JSON.stringify({
      user: user.id,
      symbol: cleanSymbol,
      type,
      quantity: cleanQuantity,
      price: cleanPrice,
      fee: cleanFee,
      currency: displayCurrency
    })

    const now = Date.now()
    const previousSubmission = lastSubmissionRef.current

    if (
      previousSubmission.key === submissionKey &&
      now - previousSubmission.time < 15000
    ) {
      setError(t('duplicate'))
      return
    }

    savingRef.current = true
    setSaving(true)

    try {
      const transactionCurrency = displayCurrency
      const fxToEur = await getCurrencyRate(transactionCurrency)

      const { error: insertError } = await supabase
        .from('portfolio_transactions')
        .insert({
          user_id: user.id,
          asset_symbol: cleanSymbol,
          transaction_type: type,
          quantity: cleanQuantity,
          price: cleanPrice,
          fee: cleanFee,
          currency: transactionCurrency,
          fx_to_eur: fxToEur
        })

      if (insertError) throw insertError

      lastSubmissionRef.current = {
        key: submissionKey,
        time: Date.now()
      }

      setMessage(t('saved'))
      setSymbol('')
      setCoinSearchOpen(false)
      setQuantity('')
      setPrice('')
      setFee('0')

      await loadTransactions(false)
    } catch (submitError) {
      console.error('Portfolio save error:', submitError)

      if (
        String(submitError?.message || '').toLowerCase().includes('exchange') ||
        String(submitError?.message || '').toLowerCase().includes('rate')
      ) {
        setError(t('rateError'))
      } else {
        setError(submitError?.message || t('loadError'))
      }
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  if (!user) {
    return (
      <section className="portfolio-page">
        <h1>{t('title')}</h1>
        <p>{t('login')}</p>
      </section>
    )
  }

  return (
    <section className="portfolio-page" id="portfolio">
      <div className="portfolio-heading">
        <div>
          <p className="label">{t('eyebrow')}</p>
          <h1>{t('title')}</h1>
          <p>{t('description')}</p>
        </div>

        <button
          className="portfolio-refresh"
          onClick={() => loadTransactions(true)}
          disabled={loading || saving}
        >
          ↻ {t('refresh')}
        </button>
      </div>

      <div className="portfolio-stats">
        <div className="portfolio-stat-card">
          <span>{t('value')}</span>
          <strong>{money(totalValue)}</strong>
        </div>

        <div className="portfolio-stat-card">
          <span>{t('invested')}</span>
          <strong>{displayRate ? money(totalCost) : '—'}</strong>
        </div>

        <div className="portfolio-stat-card">
          <span>{t('profit')}</span>
          <strong className={totalProfit >= 0 ? 'positive' : 'negative'}>
            {displayRate ? money(totalProfit) : '—'}
          </strong>
          <small>
            {totalCost > 0 && displayRate
              ? formatPercent(totalProfit / totalCost)
              : '—'}
          </small>
        </div>

        <div className="portfolio-stat-card">
          <span>{t('realized')}</span>
          <strong className={
            totalRealizedProfit >= 0 ? 'positive' : 'negative'
          }>
            {displayRate ? money(totalRealizedProfit) : '—'}
          </strong>
        </div>

        <div className="portfolio-stat-card">
          <span>{t('unrealized')}</span>
          <strong className={
            totalUnrealizedProfit >= 0 ? 'positive' : 'negative'
          }>
            {displayRate ? money(totalUnrealizedProfit) : '—'}
          </strong>
        </div>
      </div>

      <PortfolioAnalytics
        holdings={holdings}
        transactions={transactions}
        displayRate={displayRate}
        currency={displayCurrency}
        language={language}
      />

      <div className="portfolio-form-section">
        <h2>{t('add')}</h2>

        <form className="portfolio-form" onSubmit={handleSubmit}>
          <label className="portfolio-coin-label">
            {t('coin')}

            <div className="portfolio-coin-picker" ref={coinPickerRef}>
              <input
                value={symbol}
                onChange={(event) => {
                  setSymbol(event.target.value)
                  setCoinSearchOpen(true)
                }}
                onFocus={() => setCoinSearchOpen(true)}
                placeholder={t('example')}
                maxLength={20}
                autoComplete="off"
                required
              />

              {coinSearchOpen && filteredCoins.length > 0 && (
                <div className="portfolio-coin-dropdown">
                  {filteredCoins.map((coin) => (
                    <button
                      type="button"
                      className="portfolio-coin-option"
                      key={coin.id || coin.symbol}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectCoin(coin)}
                    >
                      {coin.image ? (
                        <img src={coin.image} alt="" />
                      ) : (
                        <span className="portfolio-coin-placeholder">
                          {String(coin.symbol || '?').slice(0, 1).toUpperCase()}
                        </span>
                      )}

                      <span className="portfolio-coin-option-name">
                        <strong>{coin.name}</strong>
                        <small>{String(coin.symbol || '').toUpperCase()}</small>
                      </span>

                      <span className="portfolio-coin-option-price">
                        {Number(coin.current_price || 0).toLocaleString(locale, {
                          maximumFractionDigits: 8
                        })} {displayCurrency.toUpperCase()}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </label>

          <label>
            {t('type')}
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option value="buy">{t('buy')}</option>
              <option value="sell">{t('sell')}</option>
            </select>
          </label>

          <label>
            {t('quantity')}
            <input
              type="number"
              min="0"
              step="any"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              placeholder="0.00"
              required
            />
          </label>

          <label>
            {t('price')} ({displayCurrency.toUpperCase()})
            <input
              type="number"
              min="0"
              step="any"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="0.00"
              required
            />
          </label>

          <label>
            {t('fee')} ({displayCurrency.toUpperCase()})
            <input
              type="number"
              min="0"
              step="any"
              value={fee}
              onChange={(event) => setFee(event.target.value)}
              placeholder="0"
            />
          </label>

          <button type="submit" disabled={saving || !displayRate}>
            {saving ? t('saving') : t('addButton')}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="portfolio-success">{message}</p>}
      </div>

      <div className="portfolio-assets">
        <h2>{t('assets')}</h2>

        {loading ? (
          <p>{t('loading')}</p>
        ) : holdings.length === 0 ? (
          <p>{t('noAssets')}</p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>{t('coin')}</th>
                  <th>{t('quantity')}</th>
                  <th>{t('price')}</th>
                  <th>{t('value')}</th>
                  <th>{t('unrealized')}</th>
                </tr>
              </thead>

              <tbody>
                {holdings.map((item) => {
                  const itemCost = displayRate
                    ? item.costEur * displayRate
                    : 0

                  // Обе суммы уже выражены в валюте интерфейса.
                  const itemProfit = item.currentValue - itemCost

                  const itemProfitPercent = itemCost > 0
                    ? (itemProfit / itemCost) * 100
                    : 0

                  return (
                    <tr key={item.symbol}>
                      <td>
                        <div className="coin-name">
                          {item.image && (
                            <img src={item.image} alt={item.name} />
                          )}
                          <div>
                            <strong>{item.name}</strong>
                            <span>{item.symbol}</span>
                          </div>
                        </div>
                      </td>

                      <td>{item.quantity.toLocaleString(locale)}</td>
                      <td>{money(item.currentPrice)}</td>
                      <td>{money(item.currentValue)}</td>

                      <td className={
                        itemProfit >= 0 ? 'positive' : 'negative'
                      }>
                        {displayRate ? money(itemProfit) : '—'}
                        <br />
                        <small>
                          {displayRate
                            ? formatPercent(itemProfitPercent / 100)
                            : '—'}
                        </small>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="portfolio-history">
        <h2>{t('history')}</h2>

        {loading ? (
          <p>{t('loading')}</p>
        ) : transactions.length === 0 ? (
          <p>{t('noHistory')}</p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>{t('date')}</th>
                  <th>{t('coin')}</th>
                  <th>{t('operation')}</th>
                  <th>{t('quantity')}</th>
                  <th>{t('price')}</th>
                  <th>{t('fee')}</th>
                </tr>
              </thead>

              <tbody>
                {[...transactions].reverse().map((item) => (
                  <tr key={item.id}>
                    <td>
                      {new Date(item.created_at).toLocaleDateString(locale)}
                    </td>
                    <td>{item.asset_symbol}</td>
                    <td className={
                      item.transaction_type === 'buy'
                        ? 'positive'
                        : 'negative'
                    }>
                      {item.transaction_type === 'buy'
                        ? t('buy')
                        : t('sell')}
                    </td>
                    <td>
                      {Number(item.quantity).toLocaleString(locale)}
                    </td>
                    <td>
                      {transactionMoney(item.price, item)}
                    </td>
                    <td>
                      {transactionMoney(item.fee, item)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
