import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'

import './App.css'
import Portfolio from './Portfolio'
import Watchlist from './Watchlist'
import Alerts from './Alerts'
import News from './News'
import Intelligence from './Intelligence.jsx'
import Academy from './Academy'
import Subscription from './Subscription'
import Settings from './Settings'
import CandlestickChart from './CandlestickChart'
import MarketIndicators from './MarketIndicators'
import BitcoinHero from './BitcoinHero'
import { translations, translate } from './translations'
import { supabase } from './lib/supabase'

const SUPPORTED_CURRENCIES = [
  { code: 'eur', label: 'EUR €' },
  { code: 'usd', label: 'USD $' },
  { code: 'gbp', label: 'GBP £' },
  { code: 'chf', label: 'CHF Fr.' },
  { code: 'jpy', label: 'JPY ¥' },
  { code: 'pln', label: 'PLN zł' },
  { code: 'uah', label: 'UAH ₴' },
  { code: 'cad', label: 'CAD $' },
  { code: 'aud', label: 'AUD $' },
  { code: 'try', label: 'TRY ₺' },
  { code: 'brl', label: 'BRL R$' },
  { code: 'inr', label: 'INR ₹' },
  { code: 'cny', label: 'CNY ¥' },
  { code: 'krw', label: 'KRW ₩' },
  { code: 'mxn', label: 'MXN $' }
]

const MARKET_UI_TRANSLATIONS = {
  en: {
    heroTitleStart: 'Master the',
    heroTitleEnd: 'Crypto Market.',
    heroDescription: 'Track the market, discover opportunities and make smarter crypto decisions.',
    bitcoinPrice: 'Bitcoin price',
    change24h: '24H change',
    bitcoinName: 'BITCOIN',
    marketMovement: 'MARKET MOVEMENT',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'LIVE CRYPTO MARKET',
    poweredBy: 'POWERED BY COINPILOT',
    line: 'Line',
    candles: 'Candles',
    fullscreen: 'Fullscreen',
    exit: 'Exit',
    openFullscreenAria: 'Open fullscreen chart',
    exitFullscreenAria: 'Exit fullscreen chart',
    openFullscreenTitle: 'Open fullscreen chart',
    exitFullscreenTitle: 'Exit fullscreen (Esc)',
    minute1: '1 minute',
    minute5: '5 minutes',
    minute15: '15 minutes',
    minute30: '30 minutes',
    hour1: '1 hour',
    hour4: '4 hours',
    day1: '1 day',
    week1: '1 week',
    month1: '1 month',
    hours24: '24 hours',
    days7: '7 days',
    days30: '30 days',
    days90: '90 days'
  },
  sk: {
    "heroTitleStart": "Ovládnite",
    "heroTitleEnd": "trh s kryptomenami.",
    "heroDescription": "Sledujte trh, objavujte príležitosti a robte informovanejšie rozhodnutia o kryptomenách.",
    "bitcoinPrice": "Cena Bitcoinu",
    "change24h": "Zmena za 24 h",
    "bitcoinName": "BITCOIN",
    "marketMovement": "POHYB TRHU",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "ŽIVÝ KRYPTOTRH",
    "poweredBy": "POHÁŇA COINPILOT",
    "line": "Čiara",
    "candles": "Sviečky",
    "fullscreen": "Celá obrazovka",
    "exit": "Zavrieť",
    "openFullscreenAria": "Otvoriť graf na celú obrazovku",
    "exitFullscreenAria": "Zavrieť zobrazenie na celú obrazovku",
    "openFullscreenTitle": "Otvoriť graf na celú obrazovku",
    "exitFullscreenTitle": "Ukončiť celú obrazovku (Esc)",
    "minute1": "1 minúta",
    "minute5": "5 minút",
    "minute15": "15 minút",
    "minute30": "30 minút",
    "hour1": "1 hodina",
    "hour4": "4 hodiny",
    "day1": "1 deň",
    "week1": "1 týždeň",
    "month1": "1 mesiac",
    "hours24": "24 hodín",
    "days7": "7 dní",
    "days30": "30 dní",
    "days90": "90 dní"
  },
  hu: {
    "heroTitleStart": "Ismerd meg a",
    "heroTitleEnd": "kriptovaluta-piacot.",
    "heroDescription": "Kövesd a piacot, fedezz fel lehetőségeket, és hozz megalapozottabb kriptodöntéseket.",
    "bitcoinPrice": "Bitcoin ára",
    "change24h": "24 órás változás",
    "bitcoinName": "BITCOIN",
    "marketMovement": "PIACI MOZGÁS",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "ÉLŐ KRIPTOPIAC",
    "poweredBy": "A COINPILOT MŰKÖDTETI",
    "line": "Vonal",
    "candles": "Gyertyák",
    "fullscreen": "Teljes képernyő",
    "exit": "Kilépés",
    "openFullscreenAria": "Grafikon megnyitása teljes képernyőn",
    "exitFullscreenAria": "Kilépés a teljes képernyős nézetből",
    "openFullscreenTitle": "Grafikon megnyitása teljes képernyőn",
    "exitFullscreenTitle": "Kilépés a teljes képernyőből (Esc)",
    "minute1": "1 perc",
    "minute5": "5 perc",
    "minute15": "15 perc",
    "minute30": "30 perc",
    "hour1": "1 óra",
    "hour4": "4 óra",
    "day1": "1 nap",
    "week1": "1 hét",
    "month1": "1 hónap",
    "hours24": "24 óra",
    "days7": "7 nap",
    "days30": "30 nap",
    "days90": "90 nap"
  },
  hr: {
    "heroTitleStart": "Upoznajte",
    "heroTitleEnd": "kripto tržište.",
    "heroDescription": "Pratite tržište, otkrivajte prilike i donosite informiranije odluke o kriptovalutama.",
    "bitcoinPrice": "Cijena Bitcoina",
    "change24h": "Promjena u 24 h",
    "bitcoinName": "BITCOIN",
    "marketMovement": "KRETANJE TRŽIŠTA",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "KRIPTO TRŽIŠTE UŽIVO",
    "poweredBy": "POKREĆE COINPILOT",
    "line": "Linija",
    "candles": "Svijeće",
    "fullscreen": "Cijeli zaslon",
    "exit": "Izađi",
    "openFullscreenAria": "Otvori grafikon preko cijelog zaslona",
    "exitFullscreenAria": "Izađi iz prikaza preko cijelog zaslona",
    "openFullscreenTitle": "Otvori grafikon preko cijelog zaslona",
    "exitFullscreenTitle": "Izađi iz cijelog zaslona (Esc)",
    "minute1": "1 minuta",
    "minute5": "5 minuta",
    "minute15": "15 minuta",
    "minute30": "30 minuta",
    "hour1": "1 sat",
    "hour4": "4 sata",
    "day1": "1 dan",
    "week1": "1 tjedan",
    "month1": "1 mjesec",
    "hours24": "24 sata",
    "days7": "7 dana",
    "days30": "30 dana",
    "days90": "90 dana"
  },
  sl: {
    "heroTitleStart": "Spoznajte",
    "heroTitleEnd": "kripto trg.",
    "heroDescription": "Spremljajte trg, odkrivajte priložnosti in sprejemajte bolj premišljene odločitve o kriptovalutah.",
    "bitcoinPrice": "Cena Bitcoina",
    "change24h": "Sprememba v 24 urah",
    "bitcoinName": "BITCOIN",
    "marketMovement": "GIBANJE TRGA",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "TRG KRIPTOVALUT V ŽIVO",
    "poweredBy": "POGanja COINPILOT",
    "line": "Črta",
    "candles": "Svečniki",
    "fullscreen": "Celozaslonski način",
    "exit": "Izhod",
    "openFullscreenAria": "Odpri grafikon v celozaslonskem načinu",
    "exitFullscreenAria": "Zapri celozaslonski način",
    "openFullscreenTitle": "Odpri grafikon v celozaslonskem načinu",
    "exitFullscreenTitle": "Izhod iz celozaslonskega načina (Esc)",
    "minute1": "1 minuta",
    "minute5": "5 minut",
    "minute15": "15 minut",
    "minute30": "30 minut",
    "hour1": "1 ura",
    "hour4": "4 ure",
    "day1": "1 dan",
    "week1": "1 teden",
    "month1": "1 mesec",
    "hours24": "24 ur",
    "days7": "7 dni",
    "days30": "30 dni",
    "days90": "90 dni"
  },
  bg: {
    "heroTitleStart": "Овладейте",
    "heroTitleEnd": "криптопазара.",
    "heroDescription": "Следете пазара, откривайте възможности и вземайте по-информирани решения за криптовалутите.",
    "bitcoinPrice": "Цена на Bitcoin",
    "change24h": "Промяна за 24 ч.",
    "bitcoinName": "BITCOIN",
    "marketMovement": "ДВИЖЕНИЕ НА ПАЗАРА",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "КРИПТОПАЗАР НА ЖИВО",
    "poweredBy": "СЪЗДАДЕНО С COINPILOT",
    "line": "Линия",
    "candles": "Свещи",
    "fullscreen": "Цял екран",
    "exit": "Изход",
    "openFullscreenAria": "Отваряне на графиката на цял екран",
    "exitFullscreenAria": "Изход от режим на цял екран",
    "openFullscreenTitle": "Отваряне на графиката на цял екран",
    "exitFullscreenTitle": "Изход от цял екран (Esc)",
    "minute1": "1 минута",
    "minute5": "5 минути",
    "minute15": "15 минути",
    "minute30": "30 минути",
    "hour1": "1 час",
    "hour4": "4 часа",
    "day1": "1 ден",
    "week1": "1 седмица",
    "month1": "1 месец",
    "hours24": "24 часа",
    "days7": "7 дни",
    "days30": "30 дни",
    "days90": "90 дни"
  },

  pl: {
    heroTitleStart: "Poznaj",
    heroTitleEnd: "rynek kryptowalut.",
    heroDescription: "Śledź rynek, odkrywaj możliwości i podejmuj bardziej świadome decyzje dotyczące kryptowalut.",
    bitcoinPrice: "Cena Bitcoina",
    change24h: "Zmiana 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "RUCH RYNKU",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "RYNEK KRYPTO NA ŻYWO",
    poweredBy: "NAPĘDZANE PRZEZ COINPILOT",
    line: "Linia",
    candles: "Świece",
    fullscreen: "Pełny ekran",
    exit: "Wyjdź",
    openFullscreenAria: "Otwórz wykres na pełnym ekranie",
    exitFullscreenAria: "Zamknij pełny ekran",
    openFullscreenTitle: "Otwórz wykres na pełnym ekranie",
    exitFullscreenTitle: "Zamknij pełny ekran (Esc)",
    minute1: "1 minuta",
    minute5: "5 minut",
    minute15: "15 minut",
    minute30: "30 minut",
    hour1: "1 godzina",
    hour4: "4 godziny",
    day1: "1 dzień",
    week1: "1 tydzień",
    month1: "1 miesiąc",
    hours24: "24 godziny",
    days7: "7 dni",
    days30: "30 dni",
    days90: "90 dni"
  },
  cs: {
    heroTitleStart: "Poznejte",
    heroTitleEnd: "kryptoměnový trh.",
    heroDescription: "Sledujte trh, objevujte příležitosti a rozhodujte se o kryptoměnách informovaněji.",
    bitcoinPrice: "Cena Bitcoinu",
    change24h: "Změna za 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "POHYB TRHU",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "ŽIVÝ KRYPTOMĚNOVÝ TRH",
    poweredBy: "POHÁNÍ COINPILOT",
    line: "Čára",
    candles: "Svíčky",
    fullscreen: "Celá obrazovka",
    exit: "Ukončit",
    openFullscreenAria: "Otevřít graf na celou obrazovku",
    exitFullscreenAria: "Ukončit režim celé obrazovky",
    openFullscreenTitle: "Otevřít graf na celou obrazovku",
    exitFullscreenTitle: "Ukončit celou obrazovku (Esc)",
    minute1: "1 minuta",
    minute5: "5 minut",
    minute15: "15 minut",
    minute30: "30 minut",
    hour1: "1 hodina",
    hour4: "4 hodiny",
    day1: "1 den",
    week1: "1 týden",
    month1: "1 měsíc",
    hours24: "24 hodin",
    days7: "7 dní",
    days30: "30 dní",
    days90: "90 dní"
  },
  ro: {
    heroTitleStart: "Stăpânește",
    heroTitleEnd: "piața cripto.",
    heroDescription: "Urmărește piața, descoperă oportunități și ia decizii mai informate despre criptomonede.",
    bitcoinPrice: "Prețul Bitcoin",
    change24h: "Modificare 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "MIȘCAREA PIEȚEI",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "PIAȚĂ CRIPTO ÎN DIRECT",
    poweredBy: "SUSȚINUT DE COINPILOT",
    line: "Linie",
    candles: "Lumânări",
    fullscreen: "Ecran complet",
    exit: "Ieșire",
    openFullscreenAria: "Deschide graficul pe tot ecranul",
    exitFullscreenAria: "Ieși din modul ecran complet",
    openFullscreenTitle: "Deschide graficul pe tot ecranul",
    exitFullscreenTitle: "Ieși din ecran complet (Esc)",
    minute1: "1 minut",
    minute5: "5 minute",
    minute15: "15 minute",
    minute30: "30 minute",
    hour1: "1 oră",
    hour4: "4 ore",
    day1: "1 zi",
    week1: "1 săptămână",
    month1: "1 lună",
    hours24: "24 de ore",
    days7: "7 zile",
    days30: "30 de zile",
    days90: "90 de zile"
  },

  it: {
    "heroTitleStart": "Padroneggia il",
    "heroTitleEnd": "mercato crypto.",
    "heroDescription": "Segui il mercato, scopri opportunità e prendi decisioni più consapevoli sulle criptovalute.",
    "bitcoinPrice": "Prezzo di Bitcoin",
    "change24h": "Variazione 24 h",
    "bitcoinName": "BITCOIN",
    "marketMovement": "MOVIMENTO DEL MERCATO",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "MERCATO CRYPTO IN TEMPO REALE",
    "poweredBy": "CON IL SUPPORTO DI COINPILOT",
    "line": "Linea",
    "candles": "Candele",
    "fullscreen": "Schermo intero",
    "exit": "Esci",
    "openFullscreenAria": "Apri il grafico a schermo intero",
    "exitFullscreenAria": "Esci dalla modalità a schermo intero",
    "openFullscreenTitle": "Apri il grafico a schermo intero",
    "exitFullscreenTitle": "Esci dallo schermo intero (Esc)",
    "minute1": "1 minuto",
    "minute5": "5 minuti",
    "minute15": "15 minuti",
    "minute30": "30 minuti",
    "hour1": "1 ora",
    "hour4": "4 ore",
    "day1": "1 giorno",
    "week1": "1 settimana",
    "month1": "1 mese",
    "hours24": "24 ore",
    "days7": "7 giorni",
    "days30": "30 giorni",
    "days90": "90 giorni"
  },
  nl: {
    "heroTitleStart": "Beheers de",
    "heroTitleEnd": "cryptomarkt.",
    "heroDescription": "Volg de markt, ontdek kansen en neem beter onderbouwde beslissingen over crypto.",
    "bitcoinPrice": "Bitcoinprijs",
    "change24h": "Verandering 24 uur",
    "bitcoinName": "BITCOIN",
    "marketMovement": "MARKTBEWEGING",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "LIVE CRYPTOMARKT",
    "poweredBy": "MOGELIJK GEMAAKT DOOR COINPILOT",
    "line": "Lijn",
    "candles": "Kaarsen",
    "fullscreen": "Volledig scherm",
    "exit": "Afsluiten",
    "openFullscreenAria": "Grafiek op volledig scherm openen",
    "exitFullscreenAria": "Volledig scherm verlaten",
    "openFullscreenTitle": "Grafiek op volledig scherm openen",
    "exitFullscreenTitle": "Volledig scherm verlaten (Esc)",
    "minute1": "1 minuut",
    "minute5": "5 minuten",
    "minute15": "15 minuten",
    "minute30": "30 minuten",
    "hour1": "1 uur",
    "hour4": "4 uur",
    "day1": "1 dag",
    "week1": "1 week",
    "month1": "1 maand",
    "hours24": "24 uur",
    "days7": "7 dagen",
    "days30": "30 dagen",
    "days90": "90 dagen"
  },
  el: {
    "heroTitleStart": "Κατάκτησε την",
    "heroTitleEnd": "αγορά crypto.",
    "heroDescription": "Παρακολούθησε την αγορά, ανακάλυψε ευκαιρίες και πάρε πιο τεκμηριωμένες αποφάσεις για τα κρυπτονομίσματα.",
    "bitcoinPrice": "Τιμή Bitcoin",
    "change24h": "Μεταβολή 24 ωρών",
    "bitcoinName": "BITCOIN",
    "marketMovement": "ΚΙΝΗΣΗ ΑΓΟΡΑΣ",
    "bitcoinPair": "BITCOIN · BTC",
    "liveCryptoMarket": "ΖΩΝΤΑΝΗ ΑΓΟΡΑ CRYPTO",
    "poweredBy": "ΜΕ ΤΗΝ ΥΠΟΣΤΗΡΙΞΗ ΤΟΥ COINPILOT",
    "line": "Γραμμή",
    "candles": "Κεριά",
    "fullscreen": "Πλήρης οθόνη",
    "exit": "Έξοδος",
    "openFullscreenAria": "Άνοιγμα γραφήματος σε πλήρη οθόνη",
    "exitFullscreenAria": "Έξοδος από πλήρη οθόνη",
    "openFullscreenTitle": "Άνοιγμα γραφήματος σε πλήρη οθόνη",
    "exitFullscreenTitle": "Έξοδος από πλήρη οθόνη (Esc)",
    "minute1": "1 λεπτό",
    "minute5": "5 λεπτά",
    "minute15": "15 λεπτά",
    "minute30": "30 λεπτά",
    "hour1": "1 ώρα",
    "hour4": "4 ώρες",
    "day1": "1 ημέρα",
    "week1": "1 εβδομάδα",
    "month1": "1 μήνας",
    "hours24": "24 ώρες",
    "days7": "7 ημέρες",
    "days30": "30 ημέρες",
    "days90": "90 ημέρες"
  },
  de: {
    heroTitleStart: 'Meistere den',
    heroTitleEnd: 'Kryptomarkt.',
    heroDescription: 'Behalte den Markt im Blick, entdecke Chancen und triff fundiertere Krypto-Entscheidungen.',
    bitcoinPrice: 'Bitcoin-Preis',
    change24h: 'Änderung 24 Std.',
    bitcoinName: 'BITCOIN',
    marketMovement: 'MARKTBEWEGUNG',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'KRYPTOMARKT LIVE',
    poweredBy: 'UNTERSTÜTZT VON COINPILOT',
    line: 'Linie',
    candles: 'Kerzen',
    fullscreen: 'Vollbild',
    exit: 'Beenden',
    openFullscreenAria: 'Diagramm im Vollbild öffnen',
    exitFullscreenAria: 'Vollbildmodus verlassen',
    openFullscreenTitle: 'Diagramm im Vollbild öffnen',
    exitFullscreenTitle: 'Vollbild verlassen (Esc)',
    minute1: '1 Minute',
    minute5: '5 Minuten',
    minute15: '15 Minuten',
    minute30: '30 Minuten',
    hour1: '1 Stunde',
    hour4: '4 Stunden',
    day1: '1 Tag',
    week1: '1 Woche',
    month1: '1 Monat',
    hours24: '24 Stunden',
    days7: '7 Tage',
    days30: '30 Tage',
    days90: '90 Tage'
  },
  ru: {
    heroTitleStart: 'Покори',
    heroTitleEnd: 'крипторынок.',
    heroDescription: 'Следи за рынком, находи возможности и принимай более взвешенные решения в мире криптовалют.',
    bitcoinPrice: 'Цена Bitcoin',
    change24h: 'Изменение за 24 часа',
    bitcoinName: 'БИТКОИН',
    marketMovement: 'ДВИЖЕНИЕ РЫНКА',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'КРИПТОРЫНОК В РЕАЛЬНОМ ВРЕМЕНИ',
    poweredBy: 'ПРИ ПОДДЕРЖКЕ COINPILOT',
    line: 'Линия',
    candles: 'Свечи',
    fullscreen: 'На весь экран',
    exit: 'Выйти',
    openFullscreenAria: 'Открыть график на весь экран',
    exitFullscreenAria: 'Выйти из полноэкранного режима',
    openFullscreenTitle: 'Открыть график на весь экран',
    exitFullscreenTitle: 'Выйти из полноэкранного режима (Esc)',
    minute1: '1 минута',
    minute5: '5 минут',
    minute15: '15 минут',
    minute30: '30 минут',
    hour1: '1 час',
    hour4: '4 часа',
    day1: '1 день',
    week1: '1 неделя',
    month1: '1 месяц',
    hours24: '24 часа',
    days7: '7 дней',
    days30: '30 дней',
    days90: '90 дней'
  },
  uk: {
    heroTitleStart: 'Підкорюй',
    heroTitleEnd: 'крипторинок.',
    heroDescription: 'Стеж за ринком, знаходь можливості та ухвалюй зваженіші рішення щодо криптовалют.',
    bitcoinPrice: 'Ціна Bitcoin',
    change24h: 'Зміна за 24 години',
    bitcoinName: 'БІТКОЇН',
    marketMovement: 'РУХ РИНКУ',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'КРИПТОРИНОК У РЕАЛЬНОМУ ЧАСІ',
    poweredBy: 'ЗА ПІДТРИМКИ COINPILOT',
    line: 'Лінія',
    candles: 'Свічки',
    fullscreen: 'На весь екран',
    exit: 'Вийти',
    openFullscreenAria: 'Відкрити графік на весь екран',
    exitFullscreenAria: 'Вийти з повноекранного режиму',
    openFullscreenTitle: 'Відкрити графік на весь екран',
    exitFullscreenTitle: 'Вийти з повноекранного режиму (Esc)',
    minute1: '1 хвилина',
    minute5: '5 хвилин',
    minute15: '15 хвилин',
    minute30: '30 хвилин',
    hour1: '1 година',
    hour4: '4 години',
    day1: '1 день',
    week1: '1 тиждень',
    month1: '1 місяць',
    hours24: '24 години',
    days7: '7 днів',
    days30: '30 днів',
    days90: '90 днів'
  },
  es: {
    heroTitleStart: 'Domina el',
    heroTitleEnd: 'mercado cripto.',
    heroDescription: 'Sigue el mercado, descubre oportunidades y toma decisiones más inteligentes sobre criptomonedas.',
    bitcoinPrice: 'Precio de Bitcoin',
    change24h: 'Cambio en 24 h',
    bitcoinName: 'BITCOIN',
    marketMovement: 'MOVIMIENTO DEL MERCADO',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'MERCADO CRIPTO EN VIVO',
    poweredBy: 'CON LA TECNOLOGÍA DE COINPILOT',
    line: 'Línea',
    candles: 'Velas',
    fullscreen: 'Pantalla completa',
    exit: 'Salir',
    openFullscreenAria: 'Abrir gráfico en pantalla completa',
    exitFullscreenAria: 'Salir de pantalla completa',
    openFullscreenTitle: 'Abrir gráfico en pantalla completa',
    exitFullscreenTitle: 'Salir de pantalla completa (Esc)',
    minute1: '1 minuto',
    minute5: '5 minutos',
    minute15: '15 minutos',
    minute30: '30 minutos',
    hour1: '1 hora',
    hour4: '4 horas',
    day1: '1 día',
    week1: '1 semana',
    month1: '1 mes',
    hours24: '24 horas',
    days7: '7 días',
    days30: '30 días',
    days90: '90 días'
  },
  fr: {
    heroTitleStart: 'Maîtrisez le',
    heroTitleEnd: 'marché crypto.',
    heroDescription: 'Suivez le marché, repérez les opportunités et prenez de meilleures décisions en matière de cryptomonnaies.',
    bitcoinPrice: 'Cours du Bitcoin',
    change24h: 'Variation sur 24 h',
    bitcoinName: 'BITCOIN',
    marketMovement: 'MOUVEMENT DU MARCHÉ',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'MARCHÉ CRYPTO EN DIRECT',
    poweredBy: 'PROPULSÉ PAR COINPILOT',
    line: 'Ligne',
    candles: 'Chandeliers',
    fullscreen: 'Plein écran',
    exit: 'Quitter',
    openFullscreenAria: 'Ouvrir le graphique en plein écran',
    exitFullscreenAria: 'Quitter le plein écran',
    openFullscreenTitle: 'Ouvrir le graphique en plein écran',
    exitFullscreenTitle: 'Quitter le plein écran (Esc)',
    minute1: '1 minute',
    minute5: '5 minutes',
    minute15: '15 minutes',
    minute30: '30 minutes',
    hour1: '1 heure',
    hour4: '4 heures',
    day1: '1 jour',
    week1: '1 semaine',
    month1: '1 mois',
    hours24: '24 heures',
    days7: '7 jours',
    days30: '30 jours',
    days90: '90 jours'
  },
  pt: {
    heroTitleStart: 'Domina o',
    heroTitleEnd: 'mercado cripto.',
    heroDescription: 'Acompanha o mercado, descobre oportunidades e toma decisões mais informadas sobre criptomoedas.',
    bitcoinPrice: 'Preço do Bitcoin',
    change24h: 'Variação em 24 h',
    bitcoinName: 'BITCOIN',
    marketMovement: 'MOVIMENTO DO MERCADO',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'MERCADO CRIPTO EM DIRETO',
    poweredBy: 'COM TECNOLOGIA COINPILOT',
    line: 'Linha',
    candles: 'Velas',
    fullscreen: 'Ecrã inteiro',
    exit: 'Sair',
    openFullscreenAria: 'Abrir gráfico em ecrã inteiro',
    exitFullscreenAria: 'Sair do ecrã inteiro',
    openFullscreenTitle: 'Abrir gráfico em ecrã inteiro',
    exitFullscreenTitle: 'Sair do ecrã inteiro (Esc)',
    minute1: '1 minuto',
    minute5: '5 minutos',
    minute15: '15 minutos',
    minute30: '30 minutos',
    hour1: '1 hora',
    hour4: '4 horas',
    day1: '1 dia',
    week1: '1 semana',
    month1: '1 mês',
    hours24: '24 horas',
    days7: '7 dias',
    days30: '30 dias',
    days90: '90 dias'
  },
  tr: {
    heroTitleStart: 'Kripto piyasasına',
    heroTitleEnd: 'hâkim ol.',
    heroDescription: 'Piyasayı takip et, fırsatları keşfet ve kripto hakkında daha bilinçli kararlar al.',
    bitcoinPrice: 'Bitcoin fiyatı',
    change24h: '24 saatlik değişim',
    bitcoinName: 'BITCOIN',
    marketMovement: 'PİYASA HAREKETİ',
    bitcoinPair: 'BITCOIN · BTC',
    liveCryptoMarket: 'CANLI KRİPTO PİYASASI',
    poweredBy: 'COINPILOT TARAFINDAN SUNULUR',
    line: 'Çizgi',
    candles: 'Mumlar',
    fullscreen: 'Tam ekran',
    exit: 'Çık',
    openFullscreenAria: 'Grafiği tam ekranda aç',
    exitFullscreenAria: 'Tam ekrandan çık',
    openFullscreenTitle: 'Grafiği tam ekranda aç',
    exitFullscreenTitle: 'Tam ekrandan çık (Esc)',
    minute1: '1 dakika',
    minute5: '5 dakika',
    minute15: '15 dakika',
    minute30: '30 dakika',
    hour1: '1 saat',
    hour4: '4 saat',
    day1: '1 gün',
    week1: '1 hafta',
    month1: '1 ay',
    hours24: '24 saat',
    days7: '7 gün',
    days30: '30 gün',
    days90: '90 gün'
  },
  sv: {
    heroTitleStart: "Bemästra",
    heroTitleEnd: "kryptomarknaden.",
    heroDescription: "Följ marknaden, upptäck möjligheter och fatta smartare kryptobeslut.",
    bitcoinPrice: "Bitcoinpris",
    change24h: "Förändring 24 timmar",
    bitcoinName: "BITCOIN",
    marketMovement: "MARKNADSRÖRELSER",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRYPTOMARKNAD I REALTID",
    poweredBy: "DRIVS AV COINPILOT",
    line: "Linje",
    candles: "Candlesticks",
    fullscreen: "Helskärm",
    exit: "Avsluta",
    openFullscreenAria: "Öppna diagram i helskärm",
    exitFullscreenAria: "Avsluta helskärm",
    openFullscreenTitle: "Öppna diagram i helskärm",
    exitFullscreenTitle: "Avsluta helskärm (Esc)",
    minute1: "1 minut",
    minute5: "5 minuter",
    minute15: "15 minuter",
    minute30: "30 minuter",
    hour1: "1 timme",
    hour4: "4 timmar",
    day1: "1 dag",
    week1: "1 vecka",
    month1: "1 månad",
    hours24: "24 timmar",
    days7: "7 dagar",
    days30: "30 dagar",
    days90: "90 dagar",
  },
  da: {
    heroTitleStart: "Mestr",
    heroTitleEnd: "kryptomarkedet.",
    heroDescription: "Følg markedet, find muligheder, og træf bedre kryptobeslutninger.",
    bitcoinPrice: "Bitcoin-pris",
    change24h: "Ændring 24 timer",
    bitcoinName: "BITCOIN",
    marketMovement: "MARKEDSBEVÆGELSE",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRYPTOMARKED I REALTID",
    poweredBy: "DREVET AF COINPILOT",
    line: "Linje",
    candles: "Lys",
    fullscreen: "Fuld skærm",
    exit: "Afslut",
    openFullscreenAria: "Åbn diagram i fuld skærm",
    exitFullscreenAria: "Afslut fuld skærm",
    openFullscreenTitle: "Åbn diagram i fuld skærm",
    exitFullscreenTitle: "Afslut fuld skærm (Esc)",
    minute1: "1 minut",
    minute5: "5 minutter",
    minute15: "15 minutter",
    minute30: "30 minutter",
    hour1: "1 time",
    hour4: "4 timer",
    day1: "1 dag",
    week1: "1 uge",
    month1: "1 måned",
    hours24: "24 timer",
    days7: "7 dage",
    days30: "30 dage",
    days90: "90 dage",
  },
  no: {
    heroTitleStart: "Mestre",
    heroTitleEnd: "kryptomarkedet.",
    heroDescription: "Følg markedet, finn muligheter og ta smartere kryptobeslutninger.",
    bitcoinPrice: "Bitcoin-pris",
    change24h: "Endring siste 24 timer",
    bitcoinName: "BITCOIN",
    marketMovement: "MARKEDSBEVEGELSE",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRYPTOMARKEDET I SANNTID",
    poweredBy: "LEVERT AV COINPILOT",
    line: "Linje",
    candles: "Lys",
    fullscreen: "Fullskjerm",
    exit: "Avslutt",
    openFullscreenAria: "Åpne diagram i fullskjerm",
    exitFullscreenAria: "Avslutt fullskjerm",
    openFullscreenTitle: "Åpne diagram i fullskjerm",
    exitFullscreenTitle: "Avslutt fullskjerm (Esc)",
    minute1: "1 minutt",
    minute5: "5 minutter",
    minute15: "15 minutter",
    minute30: "30 minutter",
    hour1: "1 time",
    hour4: "4 timer",
    day1: "1 dag",
    week1: "1 uke",
    month1: "1 måned",
    hours24: "24 timer",
    days7: "7 dager",
    days30: "30 dager",
    days90: "90 dager",
  },
  fi: {
    heroTitleStart: "Hallitse",
    heroTitleEnd: "kryptomarkkinoita.",
    heroDescription: "Seuraa markkinoita, löydä mahdollisuuksia ja tee parempia kryptopäätöksiä.",
    bitcoinPrice: "Bitcoinin hinta",
    change24h: "Muutos 24 tunnissa",
    bitcoinName: "BITCOIN",
    marketMovement: "MARKKINALIIKE",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRYPTOMARKKINAT REAALIAJASSA",
    poweredBy: "TOTEUTTAA COINPILOT",
    line: "Viiva",
    candles: "Kynttilät",
    fullscreen: "Koko näyttö",
    exit: "Poistu",
    openFullscreenAria: "Avaa kaavio koko näytössä",
    exitFullscreenAria: "Poistu koko näytöstä",
    openFullscreenTitle: "Avaa kaavio koko näytössä",
    exitFullscreenTitle: "Poistu koko näytöstä (Esc)",
    minute1: "1 minuutti",
    minute5: "5 minuuttia",
    minute15: "15 minuuttia",
    minute30: "30 minuuttia",
    hour1: "1 tunti",
    hour4: "4 tuntia",
    day1: "1 päivä",
    week1: "1 viikko",
    month1: "1 kuukausi",
    hours24: "24 tuntia",
    days7: "7 päivää",
    days30: "30 päivää",
    days90: "90 päivää",
  },
  et: {
    heroTitleStart: "Valitse suund",
    heroTitleEnd: "krüptoturul.",
    heroDescription: "Jälgi turgu, leia võimalusi ja tee teadlikumaid krüptootsuseid.",
    bitcoinPrice: "Bitcoini hind",
    change24h: "Muutus 24 tunni jooksul",
    bitcoinName: "BITCOIN",
    marketMovement: "TURU LIIKUMINE",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRÜPTOTURG REAALAJAS",
    poweredBy: "TOOB TEIENI COINPILOT",
    line: "Joon",
    candles: "Küünlad",
    fullscreen: "Täisekraan",
    exit: "Välju",
    openFullscreenAria: "Ava graafik täisekraanil",
    exitFullscreenAria: "Välju täisekraanilt",
    openFullscreenTitle: "Ava graafik täisekraanil",
    exitFullscreenTitle: "Välju täisekraanilt (Esc)",
    minute1: "1 minut",
    minute5: "5 minutit",
    minute15: "15 minutit",
    minute30: "30 minutit",
    hour1: "1 tund",
    hour4: "4 tundi",
    day1: "1 päev",
    week1: "1 nädal",
    month1: "1 kuu",
    hours24: "24 tundi",
    days7: "7 päeva",
    days30: "30 päeva",
    days90: "90 päeva",
  },
  lv: {
    heroTitleStart: "Izzini",
    heroTitleEnd: "kriptovalūtu tirgu.",
    heroDescription: "Sekojiet tirgum, atklājiet iespējas un pieņemiet pārdomātākus kripto lēmumus.",
    bitcoinPrice: "Bitcoin cena",
    change24h: "Izmaiņas 24 stundās",
    bitcoinName: "BITCOIN",
    marketMovement: "TIRGUS KUSTĪBA",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRIPTOVALŪTU TIRGUS REĀLLAIKĀ",
    poweredBy: "NODROŠINA COINPILOT",
    line: "Līnija",
    candles: "Sveces",
    fullscreen: "Pilnekrāna režīms",
    exit: "Iziet",
    openFullscreenAria: "Atvērt diagrammu pilnekrānā",
    exitFullscreenAria: "Iziet no pilnekrāna režīma",
    openFullscreenTitle: "Atvērt diagrammu pilnekrānā",
    exitFullscreenTitle: "Iziet no pilnekrāna režīma (Esc)",
    minute1: "1 minūte",
    minute5: "5 minūtes",
    minute15: "15 minūtes",
    minute30: "30 minūtes",
    hour1: "1 stunda",
    hour4: "4 stundas",
    day1: "1 diena",
    week1: "1 nedēļa",
    month1: "1 mēnesis",
    hours24: "24 stundas",
    days7: "7 dienas",
    days30: "30 dienas",
    days90: "90 dienas",
  },
  lt: {
    heroTitleStart: "Įvaldykite",
    heroTitleEnd: "kriptovaliutų rinką.",
    heroDescription: "Stebėkite rinką, atraskite galimybes ir priimkite geriau apgalvotus kriptovaliutų sprendimus.",
    bitcoinPrice: "Bitcoin kaina",
    change24h: "Pokytis per 24 val.",
    bitcoinName: "BITCOIN",
    marketMovement: "RINKOS JUDĖJIMAS",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRIPTOVALIUTŲ RINKA REALIUOJU LAIKU",
    poweredBy: "PRISTATO COINPILOT",
    line: "Linija",
    candles: "Žvakės",
    fullscreen: "Visas ekranas",
    exit: "Išeiti",
    openFullscreenAria: "Atidaryti diagramą visame ekrane",
    exitFullscreenAria: "Išeiti iš viso ekrano režimo",
    openFullscreenTitle: "Atidaryti diagramą visame ekrane",
    exitFullscreenTitle: "Išeiti iš viso ekrano (Esc)",
    minute1: "1 minutė",
    minute5: "5 minutės",
    minute15: "15 minučių",
    minute30: "30 minučių",
    hour1: "1 valanda",
    hour4: "4 valandos",
    day1: "1 diena",
    week1: "1 savaitė",
    month1: "1 mėnuo",
    hours24: "24 valandos",
    days7: "7 dienos",
    days30: "30 dienų",
    days90: "90 dienų",
  }
}

function App({ user, onLoginClick, onLogout }) {
  const [coins, setCoins] = useState([])
  const coinsRef = useRef(coins)

  useEffect(() => {
    coinsRef.current = coins
  }, [coins])
  const [isPremium, setIsPremium] = useState(false)
  const [subscriptionChecking, setSubscriptionChecking] = useState(true)

  const [currency, setCurrency] = useState(() => {
    const savedCurrency = localStorage.getItem('coinpilot-currency')

    return SUPPORTED_CURRENCIES.some(
      (item) => item.code === savedCurrency
    )
      ? savedCurrency
      : 'eur'
  })

  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [sortBy, setSortBy] = useState('market_cap_desc')

  const [chartData, setChartData] = useState([])
  const [chartLoading, setChartLoading] = useState(false)
  const [chartError, setChartError] = useState('')
  const [chartCoin, setChartCoin] = useState('bitcoin')
  const [chartDays, setChartDays] = useState('1')

  const [chartType, setChartType] = useState('line')
  const [chartInterval, setChartInterval] = useState('1m')
  const [chartFullscreen, setChartFullscreen] = useState(false)

  const [globalData, setGlobalData] = useState(null)
  const [activePage, setActivePage] = useState('market')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('coinpilot-language')
    if (translations[savedLanguage]) return savedLanguage

    const browserLanguages =
      typeof navigator !== 'undefined'
        ? [...(navigator.languages || []), navigator.language].filter(Boolean)
        : []

    for (const browserLanguage of browserLanguages) {
      const languageCode = String(browserLanguage).toLowerCase().split('-')[0]
      const supportedLanguage =
        languageCode === 'nb' || languageCode === 'nn'
          ? 'no'
          : languageCode

      if (translations[supportedLanguage]) return supportedLanguage
    }

    return 'en'
  })

  const t = useCallback((key) => translate(language, key), [language])
  const marketUi = MARKET_UI_TRANSLATIONS[language] || MARKET_UI_TRANSLATIONS.en

  // Проверка Premium-подписки через Supabase.
  // Если пользователь не вошёл или подписка не активна,
  // приложение оставляет доступ Free.
  useEffect(() => {
    let cancelled = false

    const checkSubscription = async () => {
      if (!user?.id) {
        setIsPremium(false)
        setSubscriptionChecking(false)
        return
      }

      setSubscriptionChecking(true)

      try {
        const { data, error } = await supabase
          .from('subscriptions')
          .select('plan, status')
          .eq('user_id', user.id)
          .maybeSingle()

        if (error) throw error

        if (!cancelled) {
          setIsPremium(
            data?.plan === 'premium' &&
            data?.status === 'active'
          )
        }
      } catch (err) {
        console.error('Premium subscription check:', err)

        if (!cancelled) {
          setIsPremium(false)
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

  // Полноэкранный режим графика и выход клавишей Escape.
  useEffect(() => {
    if (!chartFullscreen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setChartFullscreen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [chartFullscreen])

  const navigateTo = (page) => {
    setActivePage(page)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    localStorage.setItem('coinpilot-language', language)
  }, [language])

  useEffect(() => {
    localStorage.setItem('coinpilot-currency', currency)
  }, [currency])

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

export default App
