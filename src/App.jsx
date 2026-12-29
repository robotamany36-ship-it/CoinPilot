import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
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
const Portfolio = lazy(() => import('./Portfolio'))
const Watchlist = lazy(() => import('./Watchlist'))
const Alerts = lazy(() => import('./Alerts'))
const News = lazy(() => import('./News'))
const Intelligence = lazy(() => import('./Intelligence.jsx'))
const Academy = lazy(() => import('./Academy'))
const Subscription = lazy(() => import('./Subscription'))
const Settings = lazy(() => import('./Settings'))
const CandlestickChart = lazy(() => import('./CandlestickChart'))
const MarketIndicators = lazy(() => import('./MarketIndicators'))
import BitcoinHero from './BitcoinHero'
import CryptoHeatmap from './CryptoHeatmap'
import FearGreed from './FearGreed'
import AIAnalyst from './AIAnalyst'
import GlobalMarkets from './GlobalMarkets'
import { translations, translate } from './translations'
import { supabase } from './lib/supabase'

const FEATURE_NAV_LABELS = {
  en: { heatmap: 'Crypto Heatmap', fearGreed: 'Fear & Greed', aiAnalyst: 'AI Analyst' },
  de: { heatmap: 'Krypto-Heatmap', fearGreed: 'Angst & Gier', aiAnalyst: 'KI-Analyst' },
  ru: { heatmap: 'Тепловая карта', fearGreed: 'Страх и жадность', aiAnalyst: 'AI-аналитик' },
  uk: { heatmap: 'Теплова карта', fearGreed: 'Страх і жадібність', aiAnalyst: 'AI-аналітик' },
  es: { heatmap: 'Mapa de calor', fearGreed: 'Miedo y codicia', aiAnalyst: 'Analista IA' },
  fr: { heatmap: 'Carte thermique', fearGreed: 'Peur et cupidité', aiAnalyst: 'Analyste IA' },
  pt: { heatmap: 'Mapa de calor', fearGreed: 'Medo e ganância', aiAnalyst: 'Analista IA' },
  tr: { heatmap: 'Isı haritası', fearGreed: 'Korku ve açgözlülük', aiAnalyst: 'Yapay Zekâ' },
  pl: { heatmap: 'Mapa rynku', fearGreed: 'Strach i chciwość', aiAnalyst: 'Analityk AI' },
  cs: { heatmap: 'Tepelná mapa', fearGreed: 'Strach a chamtivost', aiAnalyst: 'AI analytik' },
  ro: { heatmap: 'Hartă termică', fearGreed: 'Frică și lăcomie', aiAnalyst: 'Analist AI' },
  it: { heatmap: 'Mappa termica', fearGreed: 'Paura e avidità', aiAnalyst: 'Analista IA' },
  nl: { heatmap: 'Heatmap', fearGreed: 'Angst & hebzucht', aiAnalyst: 'AI-analist' },
  el: { heatmap: 'Θερμικός χάρτης', fearGreed: 'Φόβος και απληστία', aiAnalyst: 'Αναλυτής AI' },
  sk: { heatmap: 'Tepelná mapa', fearGreed: 'Strach a chamtivosť', aiAnalyst: 'AI analytik' },
  hu: { heatmap: 'Hőtérkép', fearGreed: 'Félelem és kapzsiság', aiAnalyst: 'MI-elemző' },
  hr: { heatmap: 'Toplinska karta', fearGreed: 'Strah i pohlepa', aiAnalyst: 'AI analitičar' },
  sl: { heatmap: 'Toplotni zemljevid', fearGreed: 'Strah in pohlep', aiAnalyst: 'Analitik AI' },
  bg: { heatmap: 'Топлинна карта', fearGreed: 'Страх и алчност', aiAnalyst: 'AI анализатор' },
  sv: { heatmap: 'Värmekarta', fearGreed: 'Rädsla och girighet', aiAnalyst: 'AI-analytiker' },
  da: { heatmap: 'Varmekort', fearGreed: 'Frygt og grådighed', aiAnalyst: 'AI-analytiker' },
  no: { heatmap: 'Varmekart', fearGreed: 'Frykt og grådighet', aiAnalyst: 'AI-analytiker' },
  fi: { heatmap: 'Lämpökartta', fearGreed: 'Pelko ja ahneus', aiAnalyst: 'Tekoälyanalyytikko' },
  et: { heatmap: 'Soojuskaart', fearGreed: 'Hirm ja ahnus', aiAnalyst: 'AI-analüütik' },
  lv: { heatmap: 'Siltumkarte', fearGreed: 'Bailes un alkatība', aiAnalyst: 'AI analītiķis' },
  lt: { heatmap: 'Šilumos žemėlapis', fearGreed: 'Baimė ir godumas', aiAnalyst: 'AI analitikas' }
}


const GLOBAL_MARKETS_LABELS = {
  en: 'Global Markets', de: 'Globale Märkte', ru: 'Мировые рынки', uk: 'Світові ринки',
  es: 'Mercados globales', fr: 'Marchés mondiaux', pt: 'Mercados globais', tr: 'Küresel Piyasalar',
  pl: 'Rynki globalne', cs: 'Globální trhy', ro: 'Piețe globale', it: 'Mercati globali',
  nl: 'Wereldwijde markten', el: 'Παγκόσμιες αγορές', sk: 'Globálne trhy', hu: 'Globális piacok',
  hr: 'Globalna tržišta', sl: 'Globalni trgi', bg: 'Глобални пазари', sv: 'Globala marknader',
  da: 'Globale markeder', no: 'Globale markeder', fi: 'Globaalit markkinat', et: 'Maailmaturud',
  lv: 'Globālie tirgi', lt: 'Pasaulinės rinkos'
}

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
    workspaceLabel: "WORKSPACE",
    mainNavigation: "Main navigation",
    brandTagline: "CRYPTO INTELLIGENCE",
    liveMarketData: "LIVE MARKET DATA",
    marketLive: "MARKET LIVE",
    toggleNavigation: "Toggle navigation",
    displayCurrency: "Display currency",
    selectChartCoin: "Select cryptocurrency for chart",
    premiumChartAvailable: "Candlestick chart is available in Premium",
    checkingSubscription: "Checking subscription…",
    premiumChartTitle: "Candlestick chart — Premium",
    premiumChartDescription: "Unlock candlesticks, intervals from 1 minute to 1 month and advanced technical indicators with Premium.",
    premiumChartAction: "Unlock Premium",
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
    workspaceLabel: "PRACOVNÝ PRIESTOR",
    mainNavigation: "Hlavná navigácia",
    brandTagline: "KRYPTOMENOVÁ ANALÝZA",
    liveMarketData: "ŽIVÉ TRHOVÉ ÚDAJE",
    marketLive: "TRH NAŽIVO",
    toggleNavigation: "Prepnúť navigáciu",
    displayCurrency: "Zobrazovaná mena",
    selectChartCoin: "Vybrať kryptomenu pre graf",
    premiumChartAvailable: "Sviečkový graf je dostupný v Premium",
    checkingSubscription: "Kontrola predplatného…",
    premiumChartTitle: "Sviečkový graf — Premium",
    premiumChartDescription: "Odomknite sviečkové grafy, intervaly od 1 minúty do 1 mesiaca a pokročilé technické ukazovatele s Premium.",
    premiumChartAction: "Odomknúť Premium",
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
    workspaceLabel: "MUNKATERÜLET",
    mainNavigation: "Fő navigáció",
    brandTagline: "KRIPTÓPIACI ELEMZÉS",
    liveMarketData: "ÉLŐ PIACI ADATOK",
    marketLive: "PIAC ÉLŐBEN",
    toggleNavigation: "Navigáció váltása",
    displayCurrency: "Megjelenítési pénznem",
    selectChartCoin: "Kriptovaluta kiválasztása a grafikonhoz",
    premiumChartAvailable: "A gyertyagrafikon a Premium csomagban érhető el",
    checkingSubscription: "Előfizetés ellenőrzése…",
    premiumChartTitle: "Gyertyagrafikon — Premium",
    premiumChartDescription: "Oldd fel a gyertyagrafikonokat, az 1 perctől 1 hónapig terjedő időközöket és a fejlett technikai mutatókat a Premium csomaggal.",
    premiumChartAction: "Premium feloldása",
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
    workspaceLabel: "RADNI PROSTOR",
    mainNavigation: "Glavna navigacija",
    brandTagline: "KRIPTO ANALITIKA",
    liveMarketData: "TRŽIŠNI PODACI UŽIVO",
    marketLive: "TRŽIŠTE UŽIVO",
    toggleNavigation: "Uključi/isključi navigaciju",
    displayCurrency: "Valuta prikaza",
    selectChartCoin: "Odaberite kriptovalutu za grafikon",
    premiumChartAvailable: "Grafikon svijeća dostupan je u Premium paketu",
    checkingSubscription: "Provjera pretplate…",
    premiumChartTitle: "Grafikon svijeća — Premium",
    premiumChartDescription: "Otključajte grafikone svijeća, intervale od 1 minute do 1 mjeseca i napredne tehničke pokazatelje uz Premium.",
    premiumChartAction: "Otključaj Premium",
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
    workspaceLabel: "DELOVNI PROSTOR",
    mainNavigation: "Glavna navigacija",
    brandTagline: "KRIPTO ANALITIKA",
    liveMarketData: "TRŽNI PODATKI V ŽIVO",
    marketLive: "TRG V ŽIVO",
    toggleNavigation: "Preklopi navigacijo",
    displayCurrency: "Valuta prikaza",
    selectChartCoin: "Izberite kriptovaluto za grafikon",
    premiumChartAvailable: "Svečni grafikon je na voljo v paketu Premium",
    checkingSubscription: "Preverjanje naročnine…",
    premiumChartTitle: "Svečni grafikon — Premium",
    premiumChartDescription: "Odklenite svečne grafikone, intervale od 1 minute do 1 meseca in napredne tehnične kazalnike s paketom Premium.",
    premiumChartAction: "Odkleni Premium",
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
    workspaceLabel: "РАБОТНО ПРОСТРАНСТВО",
    mainNavigation: "Основна навигация",
    brandTagline: "КРИПТО АНАЛИЗ",
    liveMarketData: "ПАЗАРНИ ДАННИ В РЕАЛНО ВРЕМЕ",
    marketLive: "ПАЗАРЪТ Е НА ЖИВО",
    toggleNavigation: "Превключване на навигацията",
    displayCurrency: "Валута за показване",
    selectChartCoin: "Изберете криптовалута за графиката",
    premiumChartAvailable: "Графиката със свещи е достъпна в Premium",
    checkingSubscription: "Проверка на абонамента…",
    premiumChartTitle: "Графика със свещи — Premium",
    premiumChartDescription: "Отключете графики със свещи, интервали от 1 минута до 1 месец и разширени технически индикатори с Premium.",
    premiumChartAction: "Отключи Premium",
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
    workspaceLabel: "OBSZAR ROBOCZY",
    mainNavigation: "Nawigacja główna",
    brandTagline: "INTELIGENCJA KRYPTO",
    liveMarketData: "DANE RYNKOWE NA ŻYWO",
    marketLive: "RYNEK NA ŻYWO",
    toggleNavigation: "Przełącz nawigację",
    displayCurrency: "Waluta wyświetlania",
    selectChartCoin: "Wybierz kryptowalutę do wykresu",
    premiumChartAvailable: "Wykres świecowy jest dostępny w Premium",
    checkingSubscription: "Sprawdzanie subskrypcji…",
    premiumChartTitle: "Wykres świecowy — Premium",
    premiumChartDescription: "Odblokuj wykresy świecowe, interwały od 1 minuty do 1 miesiąca i zaawansowane wskaźniki techniczne w Premium.",
    premiumChartAction: "Odblokuj Premium",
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
    workspaceLabel: "PRACOVNÍ PROSTOR",
    mainNavigation: "Hlavní navigace",
    brandTagline: "KRYPTOMĚNOVÁ ANALÝZA",
    liveMarketData: "ŽIVÁ TRŽNÍ DATA",
    marketLive: "TRH ŽIVĚ",
    toggleNavigation: "Přepnout navigaci",
    displayCurrency: "Zobrazovaná měna",
    selectChartCoin: "Vybrat kryptoměnu pro graf",
    premiumChartAvailable: "Svíčkový graf je dostupný v Premium",
    checkingSubscription: "Kontrola předplatného…",
    premiumChartTitle: "Svíčkový graf — Premium",
    premiumChartDescription: "Odemkněte svíčkové grafy, intervaly od 1 minuty do 1 měsíce a pokročilé technické ukazatele s Premium.",
    premiumChartAction: "Odemknout Premium",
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
    workspaceLabel: "SPAȚIU DE LUCRU",
    mainNavigation: "Navigare principală",
    brandTagline: "INTELIGENȚĂ CRIPTO",
    liveMarketData: "DATE DE PIAȚĂ ÎN TIMP REAL",
    marketLive: "PIAȚĂ LIVE",
    toggleNavigation: "Comută navigarea",
    displayCurrency: "Monedă de afișare",
    selectChartCoin: "Selectează criptomoneda pentru grafic",
    premiumChartAvailable: "Graficul cu lumânări este disponibil în Premium",
    checkingSubscription: "Se verifică abonamentul…",
    premiumChartTitle: "Grafic cu lumânări — Premium",
    premiumChartDescription: "Deblochează graficele cu lumânări, intervale de la 1 minut la 1 lună și indicatori tehnici avansați cu Premium.",
    premiumChartAction: "Deblochează Premium",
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
    workspaceLabel: "AREA DI LAVORO",
    mainNavigation: "Navigazione principale",
    brandTagline: "INTELLIGENCE CRYPTO",
    liveMarketData: "DATI DI MERCATO IN TEMPO REALE",
    marketLive: "MERCATO LIVE",
    toggleNavigation: "Mostra/nascondi navigazione",
    displayCurrency: "Valuta di visualizzazione",
    selectChartCoin: "Seleziona la criptovaluta per il grafico",
    premiumChartAvailable: "Il grafico a candele è disponibile con Premium",
    checkingSubscription: "Verifica dell'abbonamento…",
    premiumChartTitle: "Grafico a candele — Premium",
    premiumChartDescription: "Sblocca grafici a candele, intervalli da 1 minuto a 1 mese e indicatori tecnici avanzati con Premium.",
    premiumChartAction: "Sblocca Premium",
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
    workspaceLabel: "WERKRUIMTE",
    mainNavigation: "Hoofdnavigatie",
    brandTagline: "CRYPTO-INTELLIGENTIE",
    liveMarketData: "LIVE MARKTGEGEVENS",
    marketLive: "MARKT LIVE",
    toggleNavigation: "Navigatie in-/uitschakelen",
    displayCurrency: "Weergavevaluta",
    selectChartCoin: "Selecteer cryptovaluta voor de grafiek",
    premiumChartAvailable: "Candlestickgrafieken zijn beschikbaar in Premium",
    checkingSubscription: "Abonnement controleren…",
    premiumChartTitle: "Candlestickgrafiek — Premium",
    premiumChartDescription: "Ontgrendel candlestickgrafieken, intervallen van 1 minuut tot 1 maand en geavanceerde technische indicatoren met Premium.",
    premiumChartAction: "Premium ontgrendelen",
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
    workspaceLabel: "ΧΩΡΟΣ ΕΡΓΑΣΙΑΣ",
    mainNavigation: "Κύρια πλοήγηση",
    brandTagline: "ΚΡΥΠΤΟΝΟΜΙΣΜΑΤΙΚΗ ΑΝΑΛΥΣΗ",
    liveMarketData: "ΔΕΔΟΜΕΝΑ ΑΓΟΡΑΣ ΣΕ ΠΡΑΓΜΑΤΙΚΟ ΧΡΟΝΟ",
    marketLive: "ΖΩΝΤΑΝΗ ΑΓΟΡΑ",
    toggleNavigation: "Εναλλαγή πλοήγησης",
    displayCurrency: "Νόμισμα εμφάνισης",
    selectChartCoin: "Επιλογή κρυπτονομίσματος για το γράφημα",
    premiumChartAvailable: "Το γράφημα κεριών είναι διαθέσιμο στο Premium",
    checkingSubscription: "Έλεγχος συνδρομής…",
    premiumChartTitle: "Γράφημα κεριών — Premium",
    premiumChartDescription: "Ξεκλειδώστε γραφήματα κεριών, διαστήματα από 1 λεπτό έως 1 μήνα και προηγμένους τεχνικούς δείκτες με το Premium.",
    premiumChartAction: "Ξεκλείδωμα Premium",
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
    workspaceLabel: "ARBEITSBEREICH",
    mainNavigation: "Hauptnavigation",
    brandTagline: "KRYPTO-ANALYSE",
    liveMarketData: "LIVE-MARKTDATEN",
    marketLive: "MARKT LIVE",
    toggleNavigation: "Navigation umschalten",
    displayCurrency: "Anzeigewährung",
    selectChartCoin: "Kryptowährung für den Chart auswählen",
    premiumChartAvailable: "Kerzendiagramm ist in Premium verfügbar",
    checkingSubscription: "Abonnement wird überprüft…",
    premiumChartTitle: "Kerzendiagramm — Premium",
    premiumChartDescription: "Schalten Sie Kerzencharts, Intervalle von 1 Minute bis 1 Monat und erweiterte technische Indikatoren mit Premium frei.",
    premiumChartAction: "Premium freischalten",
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
    workspaceLabel: "РАБОЧЕЕ ПРОСТРАНСТВО",
    mainNavigation: "Основная навигация",
    brandTagline: "КРИПТОАНАЛИТИКА",
    liveMarketData: "РЫНОЧНЫЕ ДАННЫЕ В РЕАЛЬНОМ ВРЕМЕНИ",
    marketLive: "РЫНОК В РЕАЛЬНОМ ВРЕМЕНИ",
    toggleNavigation: "Переключить навигацию",
    displayCurrency: "Валюта отображения",
    selectChartCoin: "Выбрать криптовалюту для графика",
    premiumChartAvailable: "Свечной график доступен в Premium",
    checkingSubscription: "Проверяем подписку…",
    premiumChartTitle: "Свечной график — Premium",
    premiumChartDescription: "Откройте свечные графики, интервалы от 1 минуты до 1 месяца и расширенные технические индикаторы с Premium.",
    premiumChartAction: "Открыть Premium",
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
    workspaceLabel: "РОБОЧИЙ ПРОСТІР",
    mainNavigation: "Головна навігація",
    brandTagline: "КРИПОАНАЛІТИКА",
    liveMarketData: "РИНОКОВІ ДАНІ В РЕАЛЬНОМУ ЧАСІ",
    marketLive: "РИНОК У РЕАЛЬНОМУ ЧАСІ",
    toggleNavigation: "Перемкнути навігацію",
    displayCurrency: "Валюта відображення",
    selectChartCoin: "Вибрати криптовалюту для графіка",
    premiumChartAvailable: "Свічковий графік доступний у Premium",
    checkingSubscription: "Перевіряємо підписку…",
    premiumChartTitle: "Свічковий графік — Premium",
    premiumChartDescription: "Отримайте свічкові графіки, інтервали від 1 хвилини до 1 місяця та розширені технічні індикатори з Premium.",
    premiumChartAction: "Відкрити Premium",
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
    workspaceLabel: "ESPACIO DE TRABAJO",
    mainNavigation: "Navegación principal",
    brandTagline: "INTELIGENCIA CRIPTO",
    liveMarketData: "DATOS DEL MERCADO EN DIRECTO",
    marketLive: "MERCADO EN DIRECTO",
    toggleNavigation: "Alternar navegación",
    displayCurrency: "Moneda de visualización",
    selectChartCoin: "Seleccionar criptomoneda para el gráfico",
    premiumChartAvailable: "El gráfico de velas está disponible en Premium",
    checkingSubscription: "Comprobando la suscripción…",
    premiumChartTitle: "Gráfico de velas — Premium",
    premiumChartDescription: "Desbloquea gráficos de velas, intervalos de 1 minuto a 1 mes e indicadores técnicos avanzados con Premium.",
    premiumChartAction: "Activar Premium",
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
    workspaceLabel: "ESPACE DE TRAVAIL",
    mainNavigation: "Navigation principale",
    brandTagline: "INTELLIGENCE CRYPTO",
    liveMarketData: "DONNÉES DE MARCHÉ EN DIRECT",
    marketLive: "MARCHÉ EN DIRECT",
    toggleNavigation: "Afficher ou masquer la navigation",
    displayCurrency: "Devise d’affichage",
    selectChartCoin: "Sélectionner une cryptomonnaie pour le graphique",
    premiumChartAvailable: "Le graphique en chandeliers est disponible avec Premium",
    checkingSubscription: "Vérification de l’abonnement…",
    premiumChartTitle: "Graphique en chandeliers — Premium",
    premiumChartDescription: "Débloquez les chandeliers, les intervalles de 1 minute à 1 mois et les indicateurs techniques avancés avec Premium.",
    premiumChartAction: "Débloquer Premium",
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
    workspaceLabel: "ÁREA DE TRABALHO",
    mainNavigation: "Navegação principal",
    brandTagline: "INTELIGÊNCIA CRIPTO",
    liveMarketData: "DADOS DE MERCADO EM TEMPO REAL",
    marketLive: "MERCADO AO VIVO",
    toggleNavigation: "Alternar navegação",
    displayCurrency: "Moeda de apresentação",
    selectChartCoin: "Selecionar criptomoeda para o gráfico",
    premiumChartAvailable: "O gráfico de velas está disponível no Premium",
    checkingSubscription: "A verificar a assinatura…",
    premiumChartTitle: "Gráfico de velas — Premium",
    premiumChartDescription: "Desbloqueie gráficos de velas, intervalos de 1 minuto a 1 mês e indicadores técnicos avançados com o Premium.",
    premiumChartAction: "Ativar Premium",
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
    workspaceLabel: "ÇALIŞMA ALANI",
    mainNavigation: "Ana gezinme",
    brandTagline: "KRİPTO İSTİHBARATI",
    liveMarketData: "CANLI PİYASA VERİLERİ",
    marketLive: "PİYASA CANLI",
    toggleNavigation: "Gezinmeyi aç/kapat",
    displayCurrency: "Görüntüleme para birimi",
    selectChartCoin: "Grafik için kripto para seçin",
    premiumChartAvailable: "Mum grafik Premium'da kullanılabilir",
    checkingSubscription: "Abonelik kontrol ediliyor…",
    premiumChartTitle: "Mum grafik — Premium",
    premiumChartDescription: "Premium ile mum grafiklerini, 1 dakikadan 1 aya kadar aralıkları ve gelişmiş teknik göstergeleri açın.",
    premiumChartAction: "Premium'u aç",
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
  it: {
    heroTitleStart: "Domina il",
    heroTitleEnd: "mercato crypto.",
    heroDescription: "Segui il mercato, scopri opportunità e prendi decisioni più consapevoli sulle criptovalute.",
    bitcoinPrice: "Prezzo di Bitcoin",
    change24h: "Variazione 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "MOVIMENTO DEL MERCATO",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "MERCATO CRYPTO IN TEMPO REALE",
    poweredBy: "CON LA TECNOLOGIA COINPILOT",
    line: "Linea",
    candles: "Candele",
    fullscreen: "Schermo intero",
    exit: "Esci",
    openFullscreenAria: "Apri il grafico a schermo intero",
    exitFullscreenAria: "Esci dal grafico a schermo intero",
    openFullscreenTitle: "Apri a schermo intero",
    exitFullscreenTitle: "Esci dallo schermo intero (Esc)",
    minute1: "1 minuto",
    minute5: "5 minuti",
    minute15: "15 minuti",
    minute30: "30 minuti",
    hour1: "1 ora",
    hour4: "4 ore",
    day1: "1 giorno",
    week1: "1 settimana",
    month1: "1 mese",
    hours24: "24 ore",
    days7: "7 giorni",
    days30: "30 giorni",
    days90: "90 giorni",
  },
  nl: {
    heroTitleStart: "Beheers de",
    heroTitleEnd: "cryptomarkt.",
    heroDescription: "Volg de markt, ontdek kansen en neem beter onderbouwde cryptobeslissingen.",
    bitcoinPrice: "Bitcoinprijs",
    change24h: "Wijziging 24 uur",
    bitcoinName: "BITCOIN",
    marketMovement: "MARKTBEWEGING",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "LIVE CRYPTOMARKT",
    poweredBy: "MOGELIJK GEMAAKT DOOR COINPILOT",
    line: "Lijn",
    candles: "Kaarsen",
    fullscreen: "Volledig scherm",
    exit: "Sluiten",
    openFullscreenAria: "Grafiek op volledig scherm openen",
    exitFullscreenAria: "Volledig scherm sluiten",
    openFullscreenTitle: "Volledig scherm openen",
    exitFullscreenTitle: "Volledig scherm sluiten (Esc)",
    minute1: "1 minuut",
    minute5: "5 minuten",
    minute15: "15 minuten",
    minute30: "30 minuten",
    hour1: "1 uur",
    hour4: "4 uur",
    day1: "1 dag",
    week1: "1 week",
    month1: "1 maand",
    hours24: "24 uur",
    days7: "7 dagen",
    days30: "30 dagen",
    days90: "90 dagen",
  },
  el: {
    heroTitleStart: "Κατακτήστε την",
    heroTitleEnd: "αγορά κρυπτονομισμάτων.",
    heroDescription: "Παρακολουθήστε την αγορά, ανακαλύψτε ευκαιρίες και λάβετε πιο τεκμηριωμένες αποφάσεις για τα κρυπτονομίσματα.",
    bitcoinPrice: "Τιμή Bitcoin",
    change24h: "Μεταβολή 24 ωρών",
    bitcoinName: "BITCOIN",
    marketMovement: "ΚΙΝΗΣΗ ΑΓΟΡΑΣ",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "ΖΩΝΤΑΝΗ ΑΓΟΡΑ ΚΡΥΠΤΟΝΟΜΙΣΜΑΤΩΝ",
    poweredBy: "ΜΕ ΤΗΝ ΥΠΟΣΤΗΡΙΞΗ ΤΟΥ COINPILOT",
    line: "Γραμμή",
    candles: "Κεριά",
    fullscreen: "Πλήρης οθόνη",
    exit: "Έξοδος",
    openFullscreenAria: "Άνοιγμα γραφήματος σε πλήρη οθόνη",
    exitFullscreenAria: "Έξοδος από την πλήρη οθόνη",
    openFullscreenTitle: "Άνοιγμα πλήρους οθόνης",
    exitFullscreenTitle: "Έξοδος από πλήρη οθόνη (Esc)",
    minute1: "1 λεπτό",
    minute5: "5 λεπτά",
    minute15: "15 λεπτά",
    minute30: "30 λεπτά",
    hour1: "1 ώρα",
    hour4: "4 ώρες",
    day1: "1 ημέρα",
    week1: "1 εβδομάδα",
    month1: "1 μήνας",
    hours24: "24 ώρες",
    days7: "7 ημέρες",
    days30: "30 ημέρες",
    days90: "90 ημέρες",
  },
  sk: {
    heroTitleStart: "Ovládnite",
    heroTitleEnd: "kryptotrh.",
    heroDescription: "Sledujte trh, objavujte príležitosti a robte informovanejšie rozhodnutia o kryptomenách.",
    bitcoinPrice: "Cena Bitcoinu",
    change24h: "Zmena za 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "POHYB TRHU",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "ŽIVÝ KRYPTOTRH",
    poweredBy: "POHÁŇA COINPILOT",
    line: "Čiara",
    candles: "Sviečky",
    fullscreen: "Celá obrazovka",
    exit: "Zavrieť",
    openFullscreenAria: "Otvoriť graf na celej obrazovke",
    exitFullscreenAria: "Zavrieť graf na celej obrazovke",
    openFullscreenTitle: "Otvoriť na celú obrazovku",
    exitFullscreenTitle: "Zavrieť celú obrazovku (Esc)",
    minute1: "1 minúta",
    minute5: "5 minút",
    minute15: "15 minút",
    minute30: "30 minút",
    hour1: "1 hodina",
    hour4: "4 hodiny",
    day1: "1 deň",
    week1: "1 týždeň",
    month1: "1 mesiac",
    hours24: "24 hodín",
    days7: "7 dní",
    days30: "30 dní",
    days90: "90 dní",
  },
  hu: {
    heroTitleStart: "Ismerd meg a",
    heroTitleEnd: "kriptovaluta-piacot.",
    heroDescription: "Kövesd a piacot, fedezz fel lehetőségeket, és hozz megalapozottabb kriptovaluta-döntéseket.",
    bitcoinPrice: "Bitcoin árfolyama",
    change24h: "24 órás változás",
    bitcoinName: "BITCOIN",
    marketMovement: "PIACI MOZGÁS",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "ÉLŐ KRIPTOPIAC",
    poweredBy: "A COINPILOT MŰKÖDTETI",
    line: "Vonal",
    candles: "Gyertyák",
    fullscreen: "Teljes képernyő",
    exit: "Kilépés",
    openFullscreenAria: "Grafikon megnyitása teljes képernyőn",
    exitFullscreenAria: "Kilépés a teljes képernyős nézetből",
    openFullscreenTitle: "Teljes képernyő megnyitása",
    exitFullscreenTitle: "Kilépés a teljes képernyőből (Esc)",
    minute1: "1 perc",
    minute5: "5 perc",
    minute15: "15 perc",
    minute30: "30 perc",
    hour1: "1 óra",
    hour4: "4 óra",
    day1: "1 nap",
    week1: "1 hét",
    month1: "1 hónap",
    hours24: "24 óra",
    days7: "7 nap",
    days30: "30 nap",
    days90: "90 nap",
  },
  hr: {
    heroTitleStart: "Upoznajte",
    heroTitleEnd: "kripto tržište.",
    heroDescription: "Pratite tržište, otkrivajte prilike i donosite informiranije odluke o kriptovalutama.",
    bitcoinPrice: "Cijena Bitcoina",
    change24h: "Promjena u 24 h",
    bitcoinName: "BITCOIN",
    marketMovement: "KRETANJE TRŽIŠTA",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRIPTO TRŽIŠTE UŽIVO",
    poweredBy: "POGONI COINPILOT",
    line: "Linija",
    candles: "Svijeće",
    fullscreen: "Cijeli zaslon",
    exit: "Izađi",
    openFullscreenAria: "Otvori grafikon preko cijelog zaslona",
    exitFullscreenAria: "Izađi iz prikaza preko cijelog zaslona",
    openFullscreenTitle: "Otvori cijeli zaslon",
    exitFullscreenTitle: "Izađi iz cijelog zaslona (Esc)",
    minute1: "1 minuta",
    minute5: "5 minuta",
    minute15: "15 minuta",
    minute30: "30 minuta",
    hour1: "1 sat",
    hour4: "4 sata",
    day1: "1 dan",
    week1: "1 tjedan",
    month1: "1 mjesec",
    hours24: "24 sata",
    days7: "7 dana",
    days30: "30 dana",
    days90: "90 dana",
  },
  sl: {
    heroTitleStart: "Obvladajte",
    heroTitleEnd: "kripto trg.",
    heroDescription: "Spremljajte trg, odkrivajte priložnosti in sprejemajte bolj premišljene odločitve o kriptovalutah.",
    bitcoinPrice: "Cena Bitcoina",
    change24h: "Sprememba v 24 urah",
    bitcoinName: "BITCOIN",
    marketMovement: "GIBANJE TRGA",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "KRIPTO TRG V ŽIVO",
    poweredBy: "POGON COINPILOT",
    line: "Črta",
    candles: "Sveče",
    fullscreen: "Celozaslonski način",
    exit: "Izhod",
    openFullscreenAria: "Odpri grafikon v celozaslonskem načinu",
    exitFullscreenAria: "Zapri celozaslonski način",
    openFullscreenTitle: "Odpri celozaslonski način",
    exitFullscreenTitle: "Zapri celozaslonski način (Esc)",
    minute1: "1 minuta",
    minute5: "5 minut",
    minute15: "15 minut",
    minute30: "30 minut",
    hour1: "1 ura",
    hour4: "4 ure",
    day1: "1 dan",
    week1: "1 teden",
    month1: "1 mesec",
    hours24: "24 ur",
    days7: "7 dni",
    days30: "30 dni",
    days90: "90 dni",
  },
  bg: {
    heroTitleStart: "Овладейте",
    heroTitleEnd: "криптопазара.",
    heroDescription: "Следете пазара, откривайте възможности и вземайте по-информирани решения за криптовалутите.",
    bitcoinPrice: "Цена на Bitcoin",
    change24h: "Промяна за 24 ч.",
    bitcoinName: "BITCOIN",
    marketMovement: "ДВИЖЕНИЕ НА ПАЗАРА",
    bitcoinPair: "BITCOIN · BTC",
    liveCryptoMarket: "КРИПТОПАЗАР НА ЖИВО",
    poweredBy: "С ПОДКРЕПАТА НА COINPILOT",
    line: "Линия",
    candles: "Свещи",
    fullscreen: "Цял екран",
    exit: "Изход",
    openFullscreenAria: "Отваряне на графиката на цял екран",
    exitFullscreenAria: "Изход от режим на цял екран",
    openFullscreenTitle: "Отваряне на цял екран",
    exitFullscreenTitle: "Изход от цял екран (Esc)",
    minute1: "1 минута",
    minute5: "5 минути",
    minute15: "15 минути",
    minute30: "30 минути",
    hour1: "1 час",
    hour4: "4 часа",
    day1: "1 ден",
    week1: "1 седмица",
    month1: "1 месец",
    hours24: "24 часа",
    days7: "7 дни",
    days30: "30 дни",
    days90: "90 дни",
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
    workspaceLabel: "ARBETSYTA",
    mainNavigation: "Huvudnavigering",
    brandTagline: "KRYPTOANALYS",
    liveMarketData: "MARKNADSDATA I REALTID",
    marketLive: "MARKNADEN ÄR LIVE",
    toggleNavigation: "Växla navigering",
    displayCurrency: "Visningsvaluta",
    selectChartCoin: "Välj kryptovaluta för diagrammet",
    premiumChartAvailable: "Candlestick-diagram är tillgängliga med Premium",
    checkingSubscription: "Kontrollerar prenumerationen…",
    premiumChartTitle: "Candlestick-diagram — Premium",
    premiumChartDescription: "Lås upp candlestick-diagram, intervall från 1 minut till 1 månad och avancerade tekniska indikatorer med Premium.",
    premiumChartAction: "Lås upp Premium",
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
    workspaceLabel: "ARBEJDSOMRÅDE",
    mainNavigation: "Hovednavigation",
    brandTagline: "KRYPTOANALYSE",
    liveMarketData: "MARKEDSDATA I REALTID",
    marketLive: "MARKEDET ER LIVE",
    toggleNavigation: "Skift navigation",
    displayCurrency: "Visningsvaluta",
    selectChartCoin: "Vælg kryptovaluta til diagrammet",
    premiumChartAvailable: "Candlestick-diagram er tilgængelige med Premium",
    checkingSubscription: "Kontrollerer abonnement…",
    premiumChartTitle: "Candlestick-diagram — Premium",
    premiumChartDescription: "Lås op for candlestick-diagrammer, intervaller fra 1 minut til 1 måned og avancerede tekniske indikatorer med Premium.",
    premiumChartAction: "Lås op for Premium",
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
    workspaceLabel: "ARBEIDSOMRÅDE",
    mainNavigation: "Hovednavigasjon",
    brandTagline: "KRYPTOANALYSE",
    liveMarketData: "MARKEDSDATA I SANNTID",
    marketLive: "MARKEDET ER LIVE",
    toggleNavigation: "Veksle navigasjon",
    displayCurrency: "Visningsvaluta",
    selectChartCoin: "Velg kryptovaluta for diagrammet",
    premiumChartAvailable: "Candlestick-diagrammer er tilgjengelige med Premium",
    checkingSubscription: "Kontrollerer abonnementet…",
    premiumChartTitle: "Candlestick-diagram — Premium",
    premiumChartDescription: "Lås opp candlestick-diagrammer, intervaller fra 1 minutt til 1 måned og avanserte tekniske indikatorer med Premium.",
    premiumChartAction: "Lås opp Premium",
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
    workspaceLabel: "TYÖTILA",
    mainNavigation: "Päänavigointi",
    brandTagline: "KRYPTOANALYYSI",
    liveMarketData: "MARKKINATIEDOT REAALIAJASSA",
    marketLive: "MARKKINAT LIVE",
    toggleNavigation: "Vaihda navigointia",
    displayCurrency: "Näyttövaluutta",
    selectChartCoin: "Valitse kaavion kryptovaluutta",
    premiumChartAvailable: "Kynttiläkaaviot ovat saatavilla Premiumissa",
    checkingSubscription: "Tarkistetaan tilausta…",
    premiumChartTitle: "Kynttiläkaavio — Premium",
    premiumChartDescription: "Avaa kynttiläkaaviot, 1 minuutin–1 kuukauden aikavälit ja edistyneet tekniset indikaattorit Premiumilla.",
    premiumChartAction: "Avaa Premium",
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
    workspaceLabel: "TÖÖRUUM",
    mainNavigation: "Peamine navigeerimine",
    brandTagline: "KRÜPTOANALÜÜTIKA",
    liveMarketData: "TURUANDMED REAALAJAS",
    marketLive: "TURG OTSEÜLEKANDES",
    toggleNavigation: "Lülita navigeerimist",
    displayCurrency: "Kuvamise valuuta",
    selectChartCoin: "Vali graafiku krüptovaluuta",
    premiumChartAvailable: "Küünlagraafikud on saadaval Premiumis",
    checkingSubscription: "Tellimuse kontrollimine…",
    premiumChartTitle: "Küünlagraafik — Premium",
    premiumChartDescription: "Ava küünlagraafikud, 1 minuti kuni 1 kuu intervallid ja täiustatud tehnilised näitajad Premiumiga.",
    premiumChartAction: "Ava Premium",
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
    workspaceLabel: "DARBA TELPA",
    mainNavigation: "Galvenā navigācija",
    brandTagline: "KRIPTOANALĪTIKA",
    liveMarketData: "TIRGUS DATI REĀLLAIKĀ",
    marketLive: "TIRGUS TIEŠRAIDĒ",
    toggleNavigation: "Pārslēgt navigāciju",
    displayCurrency: "Attēlošanas valūta",
    selectChartCoin: "Izvēlieties diagrammas kriptovalūtu",
    premiumChartAvailable: "Sveces diagrammas ir pieejamas Premium",
    checkingSubscription: "Tiek pārbaudīts abonements…",
    premiumChartTitle: "Sveces diagramma — Premium",
    premiumChartDescription: "Atbloķējiet sveces diagrammas, intervālus no 1 minūtes līdz 1 mēnesim un paplašinātus tehniskos indikatorus ar Premium.",
    premiumChartAction: "Atbloķēt Premium",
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
    workspaceLabel: "DARBO ERDVĖ",
    mainNavigation: "Pagrindinė navigacija",
    brandTagline: "KRIPTOVALUUTŲ ANALITIKA",
    liveMarketData: "RINKOS DUOMENYS REALIUOJU LAIKU",
    marketLive: "RINKA VEIKIA TIESIOGIAI",
    toggleNavigation: "Perjungti navigaciją",
    displayCurrency: "Rodoma valiuta",
    selectChartCoin: "Pasirinkite diagramos kriptovaliutą",
    premiumChartAvailable: "Žvakių diagramos pasiekiamos su Premium",
    checkingSubscription: "Tikrinama prenumerata…",
    premiumChartTitle: "Žvakių diagrama — Premium",
    premiumChartDescription: "Atrakinkite žvakių diagramas, intervalus nuo 1 minutės iki 1 mėnesio ir išplėstinius techninius indikatorius su Premium.",
    premiumChartAction: "Atrakinti Premium",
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
  const featureNav = FEATURE_NAV_LABELS[language] || FEATURE_NAV_LABELS.en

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

  const locale = localeMap[language] || 'en-US'

  const loadCoins = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true)
    setError('')

    try {
      const requests = [1, 2].map((page) => {
        const params = new URLSearchParams({
          resource: 'markets',
          vs_currency: currency,
          order: 'market_cap_desc',
          per_page: '250',
          page: String(page),
          sparkline: 'false',
          price_change_percentage: '24h'
        })

        return fetch(`/.netlify/functions/coingecko?${params}`)
      })

      const responses = await Promise.all(requests)

      if (responses.some((response) => !response.ok)) {
        throw new Error(t('marketError'))
      }

      const results = await Promise.all(
        responses.map((response) => response.json())
      )

      const loadedCoins = results.flat()

      setCoins(loadedCoins)

      setChartCoin((currentCoin) => {
        const stillExists = loadedCoins.some(
          (coin) => coin.id === currentCoin
        )

        return stillExists
          ? currentCoin
          : loadedCoins[0]?.id || 'bitcoin'
      })

      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [currency, t])

  const loadGlobalData = useCallback(async () => {
    try {
      const response = await fetch(
        '/.netlify/functions/coingecko?resource=global'
      )

      if (!response.ok) {
        throw new Error(t('globalError'))
      }

      const result = await response.json()
      setGlobalData(result.data)
    } catch (err) {
      console.error('Global market data:', err.message)
    }
  }, [t])

  const loadChart = useCallback(async () => {
    setChartLoading(true)
    setChartError('')

    try {
      const params = new URLSearchParams({
        resource: 'market_chart',
        coin_id: chartCoin,
        vs_currency: currency,
        days: chartDays
      })

      const response = await fetch(
        `/.netlify/functions/coingecko?${params}`
      )

      if (!response.ok) {
        throw new Error(t('chartError'))
      }

      const data = await response.json()

      if (!Array.isArray(data.prices) || data.prices.length === 0) {
        throw new Error(t('chartError'))
      }

      setChartData(
        data.prices.map(([timestamp, price]) => ({
          time: new Date(timestamp).toLocaleString(locale),
          price
        }))
      )
    } catch (err) {
      setChartData([])
      setChartError(err.message)
    } finally {
      setChartLoading(false)
    }
  }, [currency, chartDays, chartCoin, t, locale])

  useEffect(() => {
    if (chartType === 'line' && coins.length > 0) {
      Promise.resolve().then(() => loadChart())
    }
  }, [chartType, coins.length, loadChart])

  useEffect(() => {
    Promise.resolve().then(() => loadGlobalData())

    const interval = setInterval(() => {
      loadGlobalData()
    }, 600000)

    return () => clearInterval(interval)
  }, [loadGlobalData])

  useEffect(() => {
    Promise.resolve().then(() => loadCoins())

    const interval = setInterval(() => {
      loadCoins(false)
    }, 600000)

    return () => clearInterval(interval)
  }, [loadCoins])

  // Live spot prices from Binance WebSocket.
  // Updates market prices approximately once per second.
  // CoinGecko remains the fallback for unavailable trading pairs.
  useEffect(() => {
    if (coinsRef.current.length === 0) return

    let socket = null
    let reconnectTimer = null
    let stopped = false
    let reconnectAttempts = 0

    const latestTickerPrices = new Map()
    const symbolCounts = new Map()
    const currentCoins = coinsRef.current

    currentCoins.forEach((coin) => {
      const symbol = String(coin.symbol || '').toUpperCase()

      if (symbol) {
        symbolCounts.set(
          symbol,
          (symbolCounts.get(symbol) || 0) + 1
        )
      }
    })

    const symbolToCoinId = new Map()

    currentCoins.forEach((coin) => {
      const symbol = String(coin.symbol || '').toUpperCase()

      if (symbol && symbolCounts.get(symbol) === 1) {
        symbolToCoinId.set(`${symbol}USDT`, coin.id)
      }
    })

    const bitcoinSnapshot = coinsRef.current.find(
      (coin) => coin.id === 'bitcoin'
    )

    const scheduleReconnect = () => {
      if (stopped || reconnectTimer) return

      reconnectAttempts += 1

      const delay = Math.min(
        30000,
        1000 * (2 ** Math.min(reconnectAttempts - 1, 5))
      )

      reconnectTimer = setTimeout(() => {
        reconnectTimer = null
        connect()
      }, delay)
    }

    const connect = () => {
      if (stopped) return

      try {
        const currentSocket = new WebSocket(
          'wss://data-stream.binance.vision/ws/!miniTicker@arr'
        )

        socket = currentSocket

        currentSocket.onopen = () => {
          if (stopped) {
            currentSocket.close()
            return
          }

          reconnectAttempts = 0
        }

        currentSocket.onmessage = (event) => {
          if (stopped || socket !== currentSocket) return

          try {
            const tickers = JSON.parse(event.data)

            if (!Array.isArray(tickers)) return

            tickers.forEach((ticker) => {
              const price = Number(ticker?.c)

              if (
                ticker?.s &&
                Number.isFinite(price) &&
                price > 0
              ) {
                latestTickerPrices.set(ticker.s, price)
              }
            })

            const btcUsdt = latestTickerPrices.get('BTCUSDT')

            const exchangeCurrencyRate =
              currency.toLowerCase() === 'usd'
                ? 1
                : latestTickerPrices.get(
                    `${currency.toUpperCase()}USDT`
                  )

            const fallbackCurrencyRate =
              btcUsdt && bitcoinSnapshot?.current_price > 0
                ? btcUsdt / bitcoinSnapshot.current_price
                : null

            const usdtPerCurrencyUnit =
              exchangeCurrencyRate || fallbackCurrencyRate

            if (
              !usdtPerCurrencyUnit ||
              !Number.isFinite(usdtPerCurrencyUnit) ||
              usdtPerCurrencyUnit <= 0
            ) {
              return
            }

            const livePrices = new Map()

            latestTickerPrices.forEach((usdtPrice, pair) => {
              const coinId = symbolToCoinId.get(pair)

              if (
                coinId &&
                Number.isFinite(usdtPrice) &&
                usdtPrice > 0
              ) {
                livePrices.set(
                  coinId,
                  usdtPrice / usdtPerCurrencyUnit
                )
              }
            })

            if (livePrices.size > 0) {
              setCoins((currentCoins) =>
                currentCoins.map((coin) => {
                  const livePrice = livePrices.get(coin.id)

                  if (livePrice == null) return coin

                  return {
                    ...coin,
                    current_price: livePrice
                  }
                })
              )
            }
          } catch (err) {
            console.error('Live market price update:', err)
          }
        }

        currentSocket.onerror = () => {
          currentSocket.close()
        }

        currentSocket.onclose = () => {
          if (socket === currentSocket) {
            socket = null
          }

          if (!stopped) {
            scheduleReconnect()
          }
        }
      } catch (err) {
        console.error('Binance WebSocket:', err)
        scheduleReconnect()
      }
    }

    connect()

    return () => {
      stopped = true

      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
        reconnectTimer = null
      }

      if (socket) {
        socket.onclose = null
        socket.onerror = null
        socket.onmessage = null
        socket.close()
        socket = null
      }
    }
  }, [coins.length, currency])

  const filteredCoins = coins.filter((coin) => {
    const query = search.toLowerCase()

    return (
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
    )
  })

  const money = (value) => {
    if (value == null) return '—'

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumSignificantDigits: 6
    }).format(value)
  }

  const compactMoney = (value) => {
    if (value == null) return '—'

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      notation: 'compact',
      maximumFractionDigits: 2
    }).format(value)
  }

  const sortedCoins = [...filteredCoins].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return b.current_price - a.current_price

      case 'volume':
        return b.total_volume - a.total_volume

      case 'change':
        return (
          (b.price_change_percentage_24h ?? -Infinity) -
          (a.price_change_percentage_24h ?? -Infinity)
        )

      case 'change_asc':
        return (
          (a.price_change_percentage_24h ?? Infinity) -
          (b.price_change_percentage_24h ?? Infinity)
        )

      default:
        return b.market_cap - a.market_cap
    }
  })

  const selectedChartCoin = coins.find(
    (coin) => coin.id === chartCoin
  )

  const bitcoin = coins.find((coin) => coin.id === 'bitcoin')

  const chartStartPrice = chartData[0]?.price
  const chartLastPrice = chartData[chartData.length - 1]?.price

  const chartChange =
    chartStartPrice && chartLastPrice
      ? ((chartLastPrice - chartStartPrice) / chartStartPrice) * 100
      : null

  const navigationItems = [
    ['market', 'market'],
    ['portfolio', 'portfolio'],
    ['watchlist', 'watchlist'],
    ['alerts', 'alerts'],
    ['news', 'news'],
    ['intelligence', 'intelligence'],
    ['heatmap', 'heatmap'],
    ['fear-greed', 'fearGreed'],
    ['ai-analyst', 'aiAnalyst'],
    ['global-markets', 'globalMarkets'],
    ['academy', 'academy'],
    ['subscription', 'premium'],
    ['settings', 'settings']
  ]

  return (
    <div className="app">
      <aside className={mobileMenuOpen ? 'sidebar sidebar-open' : 'sidebar'}>
        <button
          className="brand"
          onClick={() => navigateTo('market')}
          aria-label="CoinPilot home"
        >
          <span className="brand-mark">₿</span>
          <span className="brand-name">
            Coin<span>Pilot</span>
            <small>{marketUi.brandTagline}</small>
          </span>
        </button>

        <div className="sidebar-caption">{marketUi.workspaceLabel}</div>

        <nav className="main-nav" aria-label={marketUi.mainNavigation}>
          {navigationItems.map(([page, label]) => {
            const icons = {
              market: '◈',
              portfolio: '▦',
              watchlist: '☆',
              alerts: '◉',
              news: '▤',
              intelligence: '✧',
              heatmap: '▦',
              'fear-greed': '◉',
              'ai-analyst': '✧',
              'global-markets': '◎',
              academy: '⌘',
              subscription: '♛',
              settings: '⚙'
            }

            return (
              <a
                key={page}
                href={`#${page}`}
                className={activePage === page ? 'active' : ''}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(page)
                }}
              >
                <span className="nav-icon" aria-hidden="true">
                  {icons[page]}
                </span>
                <span>{page === 'heatmap' ? featureNav.heatmap : page === 'fear-greed' ? featureNav.fearGreed : page === 'ai-analyst' ? featureNav.aiAnalyst : page === 'global-markets' ? (GLOBAL_MARKETS_LABELS[language] || GLOBAL_MARKETS_LABELS.en) : t(label)}</span>
                {page === 'subscription' && (
                  <span className="nav-premium">PRO</span>
                )}
              </a>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status">
            <span className="status-dot" /> {marketUi.liveMarketData}
          </div>
          <div className="sidebar-version">
            COINPILOT TERMINAL · 2026
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={marketUi.toggleNavigation}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>

          <div className="topbar-context">
            <span className="topbar-eyebrow">
              COINPILOT / {activePage.toUpperCase()}
            </span>
            <strong>
              {activePage === 'market'
                ? t('marketTitle')
                 : activePage === 'global-markets'
                  ? (GLOBAL_MARKETS_LABELS[language] || GLOBAL_MARKETS_LABELS.en)
                  : t(
                    navigationItems.find(
                      ([page]) => page === activePage
                    )?.[1] || 'market'
                  )}
            </strong>
          </div>

          <div className="topbar-actions">
            <div className="market-live">
              <span className="status-dot" /> {marketUi.marketLive}
            </div>

            <select
              className="currency-select"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              aria-label={marketUi.displayCurrency}
            >
              {SUPPORTED_CURRENCIES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>

            <button
              className="refresh-button"
              onClick={() => loadCoins()}
              disabled={loading}
            >
              {loading ? t('loading') : `↻ ${t('refresh')}`}
            </button>

            <select
              className="language-select"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label={t('selectLanguage')}
            >
              {Object.entries(translations).map(([code, dictionary]) => (
                <option key={code} value={code}>
                  {dictionary.language}
                </option>
              ))}
            </select>

            {user ? (
              <div className="account-control">
                <span className="account-avatar">
                  {(user.email || 'U').charAt(0).toUpperCase()}
                </span>
                <span className="account-email">{user.email}</span>
                <button className="login-button" onClick={onLogout}>
                  {t('logout')}
                </button>
              </div>
            ) : (
              <button className="login-button" onClick={onLoginClick}>
                {t('login')}
              </button>
            )}
          </div>
        </header>

        <div className="workspace-content">
          <Suspense fallback={<p className="status-message">{t('loading')}</p>}>
          {activePage === 'market' ? (
            <main className="market-page" id="market">
              <BitcoinHero
                bitcoin={bitcoin}
                money={money}
                labels={marketUi}
                locale={locale}
              />

              {globalData && (
                <div className="global-stats">
                  <div className="global-stat-card">
                    <span>{t('globalMarketCap')}</span>
                    <strong>
                      {compactMoney(globalData.total_market_cap?.[currency])}
                    </strong>
                  </div>

                  <div className="global-stat-card">
                    <span>{t('globalVolume')}</span>
                    <strong>
                      {compactMoney(globalData.total_volume?.[currency])}
                    </strong>
                  </div>

                  <div className="global-stat-card">
                    <span>{t('btcDominance')}</span>
                    <strong>
                      {globalData.market_cap_percentage?.btc == null
                        ? '—'
                        : new Intl.NumberFormat(locale, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          }).format(globalData.market_cap_percentage.btc) + '%'}
                    </strong>
                  </div>
                </div>
              )}

              <div className="market-summary">
                <div>
                  <span>{t('coinsLoaded')}</span>
                  <strong>{coins.length || '—'}</strong>
                </div>

                <div>
                  <span>{t('dataSource')}</span>
                  <strong>CoinGecko</strong>
                </div>

                <div>
                  <span>{t('lastUpdate')}</span>
                  <strong>
                    {lastUpdated
                      ? lastUpdated.toLocaleTimeString(locale)
                      : '—'}
                  </strong>
                </div>
              </div>

              <div
                className={
                  chartFullscreen
                    ? 'chart-section chart-section-fullscreen'
                    : 'chart-section'
                }
              >
                {selectedChartCoin && (
                  <div className="coin-overview">
                    <div>
                      <span className="overview-label">
                        {t('selectedCoin')}
                      </span>
                      <h2>
                        {selectedChartCoin.name} (
                        {selectedChartCoin.symbol.toUpperCase()})
                      </h2>
                    </div>

                    <div>
                      <span className="overview-label">
                        {t('currentPrice')}
                      </span>
                      <strong className="overview-price">
                        {money(selectedChartCoin.current_price)}
                      </strong>
                    </div>

                    <div>
                      <span className="overview-label">
                        {t('periodChange')}
                      </span>
                      <strong
                        className={
                          chartChange == null
                            ? ''
                            : chartChange >= 0
                              ? 'positive'
                              : 'negative'
                        }
                      >
                        {chartChange == null
                          ? '—'
                          : new Intl.NumberFormat(locale, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                            }).format(chartChange) + '%'}
                      </strong>
                    </div>
                  </div>
                )}

                <div className="chart-heading">
                  <h2>{t('chartTitle')}</h2>

                  <div className="chart-controls">
                    <select
                      value={chartCoin}
                      onChange={(event) => setChartCoin(event.target.value)}
                      aria-label={marketUi.selectChartCoin}
                      disabled={coins.length === 0}
                    >
                      {coins.map((coin) => (
                        <option key={coin.id} value={coin.id}>
                          {coin.name} ({coin.symbol.toUpperCase()})
                        </option>
                      ))}
                    </select>

                    <div className="chart-mode-switch">
                      <button
                        type="button"
                        className={
                          chartType === 'line'
                            ? 'chart-mode-button active'
                            : 'chart-mode-button'
                        }
                        onClick={() => setChartType('line')}
                      >
                        {marketUi.line}
                      </button>

                      <button
                        type="button"
                        className={
                          chartType === 'candles'
                            ? 'chart-mode-button active'
                            : 'chart-mode-button'
                        }
                        onClick={() => setChartType('candles')}
                        title={
                          isPremium && !subscriptionChecking
                            ? marketUi.candles
                            : marketUi.premiumChartAvailable
                        }
                      >
                        {marketUi.candles}
                      </button>
                    </div>

                    <button
                      type="button"
                      className="chart-fullscreen-button"
                      onClick={() =>
                        setChartFullscreen((current) => !current)
                      }
                      aria-label={
                        chartFullscreen
                          ? marketUi.exitFullscreenAria
                          : marketUi.openFullscreenAria
                      }
                      title={
                        chartFullscreen
                          ? marketUi.exitFullscreenTitle
                          : marketUi.openFullscreenTitle
                      }
                    >
                      {chartFullscreen
                        ? `✕ ${marketUi.exit}`
                        : `⛶ ${marketUi.fullscreen}`}
                    </button>

                    {chartType === 'line' ? (
                      <select
                        value={chartDays}
                        onChange={(event) => setChartDays(event.target.value)}
                      >
                        <option value="1">{marketUi.hours24}</option>
                        <option value="7">{marketUi.days7}</option>
                        <option value="30">{marketUi.days30}</option>
                        <option value="90">{marketUi.days90}</option>
                      </select>
                    ) : (
                      <select
                        value={chartInterval}
                        disabled={!isPremium || subscriptionChecking}
                        onChange={(event) =>
                          setChartInterval(event.target.value)
                        }
                      >
                        <option value="1m">{marketUi.minute1}</option>
                        <option value="5m">{marketUi.minute5}</option>
                        <option value="15m">{marketUi.minute15}</option>
                        <option value="30m">{marketUi.minute30}</option>
                        <option value="1h">{marketUi.hour1}</option>
                        <option value="4h">{marketUi.hour4}</option>
                        <option value="1d">{marketUi.day1}</option>
                        <option value="1w">{marketUi.week1}</option>
                        <option value="1M">{marketUi.month1}</option>
                      </select>
                    )}
                  </div>
                </div>

                {chartType === 'line' ? (
                  <>
                    {chartLoading && <p>{t('loading')}</p>}

                    {chartError && (
                      <p className="error-message">{chartError}</p>
                    )}

                    {!chartLoading &&
                      !chartError &&
                      chartData.length > 0 && (
                        <div
                          className="chart-plot-area"
                          style={{
                            height: chartFullscreen
                              ? 'calc(100dvh - 300px)'
                              : '320px'
                          }}
                        >
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                              <CartesianGrid
                                stroke="#263a2e"
                                strokeDasharray="3 3"
                              />

                              <XAxis dataKey="time" hide />

                              <YAxis
                                stroke="#9ca3af"
                                domain={['auto', 'auto']}
                                tickFormatter={(value) => money(value)}
                              />

                              <Tooltip
                                formatter={(value) => money(value)}
                                contentStyle={{
                                  background: '#111a15',
                                  border: '1px solid #263a2e',
                                  borderRadius: '8px'
                                }}
                              />

                              <Line
                                type="monotone"
                                dataKey="price"
                                stroke="#22c55e"
                                strokeWidth={2}
                                dot={false}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                  </>
                ) : isPremium && !subscriptionChecking ? (
                  <CandlestickChart
                    coin={chartCoin}
                    symbol={selectedChartCoin?.symbol}
                    currency={currency}
                    interval={chartInterval}
                    language={language}
                  />
                ) : (
                  <div
                    className="premium-chart-gate"
                    style={{
                      minHeight: '320px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '14px',
                      padding: '28px',
                      textAlign: 'center',
                      background: 'rgba(0, 245, 138, 0.035)',
                      border: '1px solid rgba(0, 245, 138, 0.18)',
                      borderRadius: '14px'
                    }}
                  >
                    <div style={{ fontSize: '32px' }}>🔒</div>

                    <h3 style={{ margin: 0 }}>
                      {subscriptionChecking ? marketUi.checkingSubscription : marketUi.premiumChartTitle}
                    </h3>

                    <p
                      style={{
                        maxWidth: '560px',
                        margin: 0,
                        color: '#aab8af'
                      }}
                    >
                      {marketUi.premiumChartDescription}
                    </p>

                    {!subscriptionChecking && (
                      <button
                        type="button"
                        className="login-button"
                        onClick={() => navigateTo('subscription')}
                      >
                        {marketUi.premiumChartAction}
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="market-table">
                {chartType === 'candles' &&
                  selectedChartCoin &&
                  isPremium &&
                  !subscriptionChecking && (
                    <MarketIndicators
                      coin={selectedChartCoin}
                      currency={currency}
                      language={language}
                    />
                  )}

                <div className="table-heading">
                  <h2>{t('allCoins')}</h2>

                  <input
                    type="text"
                    placeholder={t('search')}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />

                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                  >
                    <option value="market_cap_desc">{t('marketCap')}</option>
                    <option value="price">{t('price')}</option>
                    <option value="volume">{t('volume24h')}</option>
                    <option value="change">{t('topGainers')}</option>
                    <option value="change_asc">{t('topLosers')}</option>
                  </select>
                </div>

                {loading && (
                  <p className="status-message">{t('loading')}</p>
                )}

                {error && (
                  <p className="error-message">{error}</p>
                )}

                {!loading && !error && (
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>{t('allCoins')}</th>
                          <th>{t('price')}</th>
                          <th>{t('change24h')}</th>
                          <th>{t('marketCap')}</th>
                          <th>{t('volume24h')}</th>
                        </tr>
                      </thead>

                      <tbody>
                        {sortedCoins.map((coin) => (
                          <tr key={coin.id}>
                            <td>{coin.market_cap_rank}</td>

                            <td>
                              <div className="coin-name">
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
                                coin.price_change_percentage_24h >= 0
                                  ? 'positive'
                                  : 'negative'
                              }
                            >
                              {coin.price_change_percentage_24h == null
                                ? '—'
                                : new Intl.NumberFormat(locale, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                  }).format(
                                    coin.price_change_percentage_24h
                                  ) + '%'}
                            </td>

                            <td>{compactMoney(coin.market_cap)}</td>
                            <td>{compactMoney(coin.total_volume)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {filteredCoins.length === 0 && (
                      <p className="status-message">{t('noCoins')}</p>
                    )}
                  </div>
                )}
              </div>
            </main>
          ) : activePage === 'portfolio' ? (
            <Portfolio
              user={user}
              coins={coins}
              currency={currency}
              language={language}
            />
          ) : activePage === 'watchlist' ? (
            <Watchlist
              user={user}
              coins={coins}
              currency={currency}
              language={language}
            />
          ) : activePage === 'alerts' ? (
            <Alerts
              user={user}
              coins={coins}
              currency={currency}
              language={language}
            />
          ) : activePage === 'news' ? (
            <News language={language} />
          ) : activePage === 'intelligence' ? (
            <Intelligence
              coins={coins}
              currency={currency}
              language={language}
              isPremium={isPremium}
              subscriptionChecking={subscriptionChecking}
              onNavigate={navigateTo}
            />
          ) : activePage === 'heatmap' ? (
            <CryptoHeatmap
              coins={coins}
              language={language}
              currency={currency}
              onSelectCoin={(coinId) => {
                setChartCoin(coinId)
                navigateTo('market')
              }}
            />
          ) : activePage === 'fear-greed' ? (
            <FearGreed language={language} />
          ) : activePage === 'ai-analyst' ? (
            <AIAnalyst
              coins={coins}
              currency={currency}
              language={language}
              onSelectCoin={(coinId) => {
                setChartCoin(coinId)
                navigateTo('market')
              }}
            />
          ) : activePage === 'global-markets' ? (
            <GlobalMarkets language={language} />
          ) : activePage === 'academy' ? (
            <Academy language={language} />
          ) : activePage === 'settings' ? (
            <Settings
              user={user}
              onLogout={onLogout}
              language={language}
            />
          ) : (
            <Subscription
              user={user}
              onLoginClick={onLoginClick}
              language={language}
            />
          )}
          </Suspense>

          <footer>
            © 2026 CoinPilot. {t('footer')}
          </footer>
        </div>
      </div>
    </div>
  )
}

export default App
