
import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import './Academy.css'

const STORAGE_KEY = 'coinpilot-academy-completed'

const translations = {
  pl: {
    eyebrow: "CENTRUM EDUKACYJNE COINPILOT",
    title: "Akademia Krypto",
    subtitle: "Poznaj kryptowaluty, technologię blockchain, bezpieczeństwo i analizę rynku.",
    progress: "Twój postęp",
    completedCount: "Ukończone lekcje",
    all: "Wszystkie lekcje",
    basics: "Podstawy",
    technology: "Technologia",
    security: "Bezpieczeństwo",
    analytics: "Analityka",
    back: "← Wszystkie lekcje",
    library: "Biblioteka wiedzy",
    choose: "Wybierz lekcję i ucz się we własnym tempie.",
    lessons: "lekcji",
    completed: "✓ Ukończono",
    repeat: "Powtórz lekcję",
    start: "Rozpocznij naukę",
    markDone: "Oznacz jako ukończoną",
    done: "✓ Lekcja ukończona",
    disclaimer: "Materiały edukacyjne mają wyłącznie charakter informacyjny i nie stanowią porady inwestycyjnej.",
    beginner: "Początkujący",
    intermediate: "Średnio zaawansowany",
    advanced: "Zaawansowany",
    minutes: "minut",
    items: [{"title":"Czym jest kryptowaluta","description":"Poznaj aktywa cyfrowe i zasady ich działania.","content":["Kryptowaluta to aktywo cyfrowe, które można przesyłać między użytkownikami za pośrednictwem specjalnych sieci.","W przeciwieństwie do tradycyjnych pieniędzy wiele kryptowalut działa bez jednego centralnego emitenta.","Ceny kryptowalut mogą znacznie się zmieniać. Przed podjęciem decyzji finansowych poznaj związane z nimi ryzyko."]},{"title":"Jak działa Bitcoin","description":"Poznaj pierwszą i najbardziej znaną kryptowalutę.","content":["Bitcoin to zdecentralizowana sieć płatnicza i aktywo cyfrowe.","Transakcje są zapisywane w publicznym rejestrze zwanym blockchainem.","Nowe bloki powstają dzięki mechanizmowi Proof of Work."]},{"title":"Czym jest blockchain","description":"Dowiedz się, jak działa technologia rozproszonego rejestru.","content":["Blockchain to sekwencja połączonych ze sobą bloków danych.","Kopie rejestru mogą być przechowywane przez wielu uczestników sieci.","Mechanizmy kryptograficzne pomagają sprawdzać integralność zapisów."]},{"title":"Portfele kryptowalutowe","description":"Poznaj różnice między portfelami gorącymi i zimnymi.","content":["Portfel kryptowalutowy zarządza kluczami zapewniającymi dostęp do aktywów w blockchainie.","Portfele gorące są połączone z internetem, a zimne przechowują klucze offline.","Nigdy nie udostępniaj nikomu frazy odzyskiwania ani kluczy prywatnych."]},{"title":"Jak czytać wykresy","description":"Poznaj cenę, wolumen i ruchy rynku.","content":["Wykres przedstawia zmiany ceny aktywa w wybranym okresie.","Wolumen obrotu pomaga mierzyć aktywność rynku.","Dotychczasowe zmiany cen nie gwarantują przyszłych wyników."]},{"title":"Jak rozpoznawać oszustwa","description":"Poznaj najczęstsze oszustwa w branży krypto.","content":["Zachowaj ostrożność wobec obietnic gwarantowanych, wysokich zysków.","Sprawdzaj adresy stron internetowych i nigdy nie wpisuj frazy odzyskiwania na nieznanych stronach.","Nie ufaj nieznajomym, którzy wywierają presję, aby pilnie przelać środki."]},{"title":"Analiza fundamentalna","description":"Poznaj kluczowe wskaźniki oceny projektów krypto.","content":["Analiza fundamentalna uwzględnia technologię projektu, zespół, zastosowania i ekonomię.","Przydatne czynniki to kapitalizacja rynkowa, podaż tokenów, aktywność sieci i konkurencja.","Żaden pojedynczy wskaźnik nie gwarantuje sukcesu projektu."]},{"title":"Inteligentne kontrakty","description":"Dowiedz się, jak programy działają w blockchainie.","content":["Inteligentny kontrakt to program działający w sieci blockchain.","Inteligentne kontrakty są wykorzystywane w DeFi, NFT i innych aplikacjach.","Błędy w kodzie inteligentnego kontraktu mogą prowadzić do utraty środków."]}]
  },
  cs: {
    eyebrow: "VZDĚLÁVACÍ CENTRUM COINPILOT",
    title: "Krypto akademie",
    subtitle: "Poznejte kryptoměny, technologii blockchain, zabezpečení a analýzu trhu.",
    progress: "Váš pokrok",
    completedCount: "Dokončené lekce",
    all: "Všechny lekce",
    basics: "Základy",
    technology: "Technologie",
    security: "Zabezpečení",
    analytics: "Analytika",
    back: "← Všechny lekce",
    library: "Knihovna znalostí",
    choose: "Vyberte si lekci a učte se vlastním tempem.",
    lessons: "lekcí",
    completed: "✓ Dokončeno",
    repeat: "Zopakovat lekci",
    start: "Začít se učit",
    markDone: "Označit jako dokončené",
    done: "✓ Lekce dokončena",
    disclaimer: "Vzdělávací materiály slouží pouze k informačním účelům a nepředstavují investiční doporučení.",
    beginner: "Začátečník",
    intermediate: "Pokročilejší",
    advanced: "Pokročilý",
    minutes: "minut",
    items: [{"title":"Co je kryptoměna","description":"Seznamte se s digitálními aktivy a jejich fungováním.","content":["Kryptoměna je digitální aktivum, které lze převádět mezi uživateli prostřednictvím specializovaných sítí.","Na rozdíl od běžných peněz funguje mnoho kryptoměn bez jediného centrálního vydavatele.","Ceny kryptoměn se mohou výrazně měnit. Před finančními rozhodnutími porozumějte rizikům."]},{"title":"Jak funguje Bitcoin","description":"Poznejte první a nejznámější kryptoměnu.","content":["Bitcoin je decentralizovaná platební síť a digitální aktivum.","Transakce se zaznamenávají do veřejného registru zvaného blockchain.","Nové bloky vznikají pomocí mechanismu Proof of Work."]},{"title":"Co je blockchain","description":"Pochopte fungování technologie distribuované účetní knihy.","content":["Blockchain je posloupnost vzájemně propojených datových bloků.","Kopie registru mohou uchovávat mnozí účastníci sítě.","Kryptografické mechanismy pomáhají ověřovat integritu záznamů."]},{"title":"Kryptoměnové peněženky","description":"Poznejte rozdíl mezi hot a cold peněženkami.","content":["Kryptoměnová peněženka spravuje klíče, které umožňují přístup k aktivům na blockchainu.","Hot peněženky jsou připojené k internetu, cold peněženky uchovávají klíče offline.","Nikdy nikomu nesdělujte obnovovací frázi ani soukromé klíče."]},{"title":"Jak číst grafy","description":"Seznamte se s cenou, objemem a pohyby trhu.","content":["Graf zobrazuje pohyb ceny aktiva ve zvoleném období.","Objem obchodování pomáhá měřit aktivitu trhu.","Minulé pohyby cen nezaručují budoucí výsledky."]},{"title":"Jak rozpoznat podvody","description":"Poznejte běžné podvody v kryptoměnovém odvětví.","content":["Buďte opatrní vůči slibům zaručených vysokých výnosů.","Kontrolujte adresy webových stránek a nikdy nezadávejte obnovovací frázi na neznámých stránkách.","Nedůvěřujte cizím lidem, kteří vás naléhavě nutí převést prostředky."]},{"title":"Fundamentální analýza","description":"Poznejte klíčové ukazatele pro hodnocení kryptoměnových projektů.","content":["Fundamentální analýza zohledňuje technologii projektu, tým, využití a ekonomiku.","Mezi užitečné faktory patří tržní kapitalizace, nabídka tokenů, aktivita sítě a konkurence.","Žádný jednotlivý ukazatel nemůže zaručit úspěch projektu."]},{"title":"Chytré kontrakty","description":"Pochopte, jak programy fungují na blockchainech.","content":["Chytrý kontrakt je program, který běží v blockchainové síti.","Chytré kontrakty se používají v DeFi, NFT a dalších aplikacích.","Chyby v kódu chytrého kontraktu mohou vést ke ztrátě prostředků."]}]
  },
  ro: {
    eyebrow: "CENTRUL DE ÎNVĂȚARE COINPILOT",
    title: "Academia Crypto",
    subtitle: "Învață despre criptomonede, tehnologia blockchain, securitate și analiza pieței.",
    progress: "Progresul tău",
    completedCount: "Lecții finalizate",
    all: "Toate lecțiile",
    basics: "Noțiuni de bază",
    technology: "Tehnologie",
    security: "Securitate",
    analytics: "Analiză",
    back: "← Toate lecțiile",
    library: "Biblioteca de cunoștințe",
    choose: "Alege o lecție și învață în ritmul tău.",
    lessons: "lecții",
    completed: "✓ Finalizat",
    repeat: "Repetă lecția",
    start: "Începe să înveți",
    markDone: "Marchează ca finalizată",
    done: "✓ Lecție finalizată",
    disclaimer: "Materialele educaționale au doar scop informativ și nu constituie recomandări de investiții.",
    beginner: "Începător",
    intermediate: "Intermediar",
    advanced: "Avansat",
    minutes: "minute",
    items: [{"title":"Ce este o criptomonedă","description":"Descoperă activele digitale și modul lor de funcționare.","content":["O criptomonedă este un activ digital care poate fi transferat între utilizatori prin rețele specializate.","Spre deosebire de banii tradiționali, multe criptomonede funcționează fără un emitent central unic.","Prețurile criptomonedelor se pot schimba semnificativ. Înțelege riscurile înainte de a lua decizii financiare."]},{"title":"Cum funcționează Bitcoin","description":"Descoperă prima și cea mai cunoscută criptomonedă.","content":["Bitcoin este o rețea de plăți descentralizată și un activ digital.","Tranzacțiile sunt înregistrate într-un registru public numit blockchain.","Blocurile noi sunt create folosind mecanismul Proof of Work."]},{"title":"Ce este blockchain-ul","description":"Înțelege cum funcționează tehnologia registrelor distribuite.","content":["Un blockchain este o succesiune de blocuri de date conectate între ele.","Copii ale registrului pot fi păstrate de numeroși participanți la rețea.","Mecanismele criptografice ajută la verificarea integrității înregistrărilor."]},{"title":"Portofele crypto","description":"Află diferența dintre portofelele hot și cold.","content":["Un portofel crypto gestionează cheile care oferă acces la activele de pe blockchain.","Portofelele hot sunt conectate la internet; portofelele cold păstrează cheile offline.","Nu comunica niciodată altcuiva fraza de recuperare sau cheile private."]},{"title":"Cum să citești graficele","description":"Învață despre preț, volum și mișcările pieței.","content":["Un grafic arată evoluția prețului unui activ într-o perioadă selectată.","Volumul tranzacțiilor ajută la măsurarea activității pieței.","Evoluțiile anterioare ale prețurilor nu garantează rezultate viitoare."]},{"title":"Cum să recunoști escrocheriile","description":"Află despre escrocheriile frecvente din industria crypto.","content":["Fii prudent în fața promisiunilor de câștiguri mari garantate.","Verifică adresele site-urilor și nu introduce niciodată fraza de recuperare pe pagini necunoscute.","Nu avea încredere în persoane necunoscute care te presează să transferi urgent fonduri."]},{"title":"Analiză fundamentală","description":"Descoperă indicatorii importanți pentru evaluarea proiectelor crypto.","content":["Analiza fundamentală ia în considerare tehnologia proiectului, echipa, cazurile de utilizare și economia acestuia.","Factorii utili includ capitalizarea de piață, oferta de tokenuri, activitatea rețelei și concurența.","Niciun indicator singular nu poate garanta succesul unui proiect."]},{"title":"Contracte inteligente","description":"Înțelege cum rulează programele pe blockchain.","content":["Un contract inteligent este un program care rulează într-o rețea blockchain.","Contractele inteligente sunt folosite în DeFi, NFT-uri și alte aplicații.","Erorile din codul unui contract inteligent pot duce la pierderea fondurilor."]}]
  },

  ru: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Криптоакадемия',
    subtitle: 'Изучай криптовалюты, технологии блокчейна, безопасность и анализ рынка.',
    progress: 'Твой прогресс',
    completedCount: 'Завершено уроков',
    all: 'Все уроки',
    basics: 'Основы',
    technology: 'Технологии',
    security: 'Безопасность',
    analytics: 'Аналитика',
    back: '← Все уроки',
    library: 'Библиотека знаний',
    choose: 'Выбери урок и изучай в своём темпе.',
    lessons: 'уроков',
    completed: '✓ Завершён',
    repeat: 'Повторить урок',
    start: 'Начать обучение',
    markDone: 'Отметить как завершённый',
    done: '✓ Урок завершён',
    disclaimer: 'Образовательные материалы предназначены исключительно для информационных целей и не являются инвестиционной рекомендацией.',
    beginner: 'Начальный',
    intermediate: 'Средний',
    advanced: 'Продвинутый',
    minutes: 'минут',
    items: [
      {
        title: 'Что такое криптовалюта',
        description: 'Познакомься с цифровыми активами и принципами их работы.',
        content: [
          'Криптовалюта — это цифровой актив, который может передаваться между пользователями через специальные сети.',
          'В отличие от обычных денег, многие криптовалюты работают без единого центрального эмитента.',
          'Цена криптовалют может сильно меняться. Перед принятием финансовых решений важно понимать риски.'
        ]
      },
      {
        title: 'Как работает Bitcoin',
        description: 'Разберись в первой и самой известной криптовалюте.',
        content: [
          'Bitcoin — децентрализованная платёжная сеть и цифровой актив.',
          'Транзакции записываются в публичный реестр — блокчейн.',
          'Новые блоки создаются с помощью механизма Proof of Work.'
        ]
      },
      {
        title: 'Что такое блокчейн',
        description: 'Пойми, как устроена технология распределённого реестра.',
        content: [
          'Блокчейн — это последовательность связанных между собой блоков данных.',
          'Копии реестра могут храниться у множества участников сети.',
          'Криптографические механизмы помогают проверять целостность записей.'
        ]
      },
      {
        title: 'Криптовалютные кошельки',
        description: 'Узнай разницу между горячими и холодными кошельками.',
        content: [
          'Криптовалютный кошелёк управляет ключами, которые дают доступ к активам в блокчейне.',
          'Горячие кошельки подключены к интернету, холодные хранят ключи отдельно от него.',
          'Никогда не передавай другим людям seed-фразу и приватные ключи.'
        ]
      },
      {
        title: 'Как читать графики',
        description: 'Познакомься с ценой, объёмом и изменениями рынка.',
        content: [
          'График показывает изменение цены актива за выбранный период.',
          'Объём торгов помогает оценить активность участников рынка.',
          'Исторические изменения цены не гарантируют будущего результата.'
        ]
      },
      {
        title: 'Как распознавать мошенничество',
        description: 'Изучи распространённые схемы обмана в криптоиндустрии.',
        content: [
          'Остерегайся обещаний гарантированной высокой прибыли.',
          'Проверяй адреса сайтов и никогда не вводи seed-фразу на неизвестных страницах.',
          'Не доверяй сообщениям от незнакомцев, которые требуют срочно перевести средства.'
        ]
      },
      {
        title: 'Фундаментальный анализ',
        description: 'Изучи основные показатели оценки криптопроектов.',
        content: [
          'Фундаментальный анализ рассматривает технологию, команду, применение и экономику проекта.',
          'Полезно изучать капитализацию, предложение токенов, активность сети и конкурентов.',
          'Ни один показатель сам по себе не гарантирует успешность проекта.'
        ]
      },
      {
        title: 'Смарт-контракты',
        description: 'Пойми, как работают программы внутри блокчейна.',
        content: [
          'Смарт-контракт — программа, которая выполняется в блокчейн-сети.',
          'Такие программы используются в DeFi, NFT и других приложениях.',
          'Ошибки в коде смарт-контракта могут привести к потере средств.'
        ]
      }
    ]
  },

  en: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Crypto Academy',
    subtitle: 'Learn about cryptocurrencies, blockchain technology, security and market analysis.',
    progress: 'Your progress',
    completedCount: 'Lessons completed',
    all: 'All lessons',
    basics: 'Basics',
    technology: 'Technology',
    security: 'Security',
    analytics: 'Analytics',
    back: '← All lessons',
    library: 'Knowledge library',
    choose: 'Choose a lesson and learn at your own pace.',
    lessons: 'lessons',
    completed: '✓ Completed',
    repeat: 'Review lesson',
    start: 'Start learning',
    markDone: 'Mark as completed',
    done: '✓ Lesson completed',
    disclaimer: 'Educational materials are for informational purposes only and do not constitute investment advice.',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    minutes: 'minutes',
    items: [
      { title: 'What is cryptocurrency', description: 'Discover digital assets and how they work.', content: ['Cryptocurrency is a digital asset that can be transferred between users through specialized networks.', 'Unlike traditional money, many cryptocurrencies operate without a central issuer.', 'Cryptocurrency prices can change significantly. Understand the risks before making financial decisions.'] },
      { title: 'How Bitcoin works', description: 'Explore the first and best-known cryptocurrency.', content: ['Bitcoin is a decentralized payment network and digital asset.', 'Transactions are recorded in a public ledger called the blockchain.', 'New blocks are created using the Proof of Work mechanism.'] },
      { title: 'What is blockchain', description: 'Understand how distributed ledger technology works.', content: ['A blockchain is a sequence of data blocks linked together.', 'Copies of the ledger can be stored by many network participants.', 'Cryptographic mechanisms help verify the integrity of records.'] },
      { title: 'Crypto wallets', description: 'Learn the difference between hot and cold wallets.', content: ['A crypto wallet manages the keys that provide access to blockchain assets.', 'Hot wallets are connected to the internet; cold wallets keep keys offline.', 'Never share your seed phrase or private keys with anyone.'] },
      { title: 'How to read charts', description: 'Learn about price, volume and market movements.', content: ['A chart shows an asset’s price movement over a selected period.', 'Trading volume helps measure market activity.', 'Past price movements do not guarantee future results.'] },
      { title: 'How to recognize scams', description: 'Learn about common scams in the crypto industry.', content: ['Be cautious of promises of guaranteed high returns.', 'Check website addresses and never enter your seed phrase on unknown pages.', 'Do not trust strangers who pressure you to transfer funds urgently.'] },
      { title: 'Fundamental analysis', description: 'Explore key metrics for evaluating crypto projects.', content: ['Fundamental analysis considers a project’s technology, team, use cases and economics.', 'Useful factors include market capitalization, token supply, network activity and competitors.', 'No single metric can guarantee a project’s success.'] },
      { title: 'Smart contracts', description: 'Understand how programs run on blockchains.', content: ['A smart contract is a program that runs on a blockchain network.', 'Smart contracts are used in DeFi, NFTs and other applications.', 'Errors in smart contract code can lead to loss of funds.'] }
    ]
  },

  de: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Krypto-Akademie',
    subtitle: 'Lerne mehr über Kryptowährungen, Blockchain-Technologie, Sicherheit und Marktanalyse.',
    progress: 'Dein Fortschritt',
    completedCount: 'Abgeschlossene Lektionen',
    all: 'Alle Lektionen',
    basics: 'Grundlagen',
    technology: 'Technologie',
    security: 'Sicherheit',
    analytics: 'Analyse',
    back: '← Alle Lektionen',
    library: 'Wissensbibliothek',
    choose: 'Wähle eine Lektion und lerne in deinem eigenen Tempo.',
    lessons: 'Lektionen',
    completed: '✓ Abgeschlossen',
    repeat: 'Lektion wiederholen',
    start: 'Lernen beginnen',
    markDone: 'Als abgeschlossen markieren',
    done: '✓ Lektion abgeschlossen',
    disclaimer: 'Die Lernmaterialien dienen ausschließlich Informationszwecken und stellen keine Anlageberatung dar.',
    beginner: 'Anfänger',
    intermediate: 'Mittelstufe',
    advanced: 'Fortgeschritten',
    minutes: 'Minuten',
    items: [
      { title: 'Was ist Kryptowährung', description: 'Lerne digitale Vermögenswerte und ihre Funktionsweise kennen.', content: ['Eine Kryptowährung ist ein digitaler Vermögenswert, der über spezielle Netzwerke zwischen Nutzern übertragen werden kann.', 'Im Gegensatz zu herkömmlichem Geld funktionieren viele Kryptowährungen ohne zentrale Ausgabestelle.', 'Kryptopreise können stark schwanken. Verstehe die Risiken, bevor du finanzielle Entscheidungen triffst.'] },
      { title: 'Wie Bitcoin funktioniert', description: 'Lerne die erste und bekannteste Kryptowährung kennen.', content: ['Bitcoin ist ein dezentrales Zahlungsnetzwerk und ein digitaler Vermögenswert.', 'Transaktionen werden in einem öffentlichen Register, der Blockchain, gespeichert.', 'Neue Blöcke entstehen durch den Proof-of-Work-Mechanismus.'] },
      { title: 'Was ist Blockchain', description: 'Verstehe die Technologie des verteilten Registers.', content: ['Eine Blockchain ist eine Folge miteinander verbundener Datenblöcke.', 'Kopien des Registers können bei vielen Netzwerkteilnehmern gespeichert sein.', 'Kryptografische Verfahren helfen, die Integrität der Einträge zu überprüfen.'] },
      { title: 'Krypto-Wallets', description: 'Lerne den Unterschied zwischen Hot- und Cold-Wallets kennen.', content: ['Eine Krypto-Wallet verwaltet Schlüssel, die Zugriff auf Blockchain-Vermögenswerte ermöglichen.', 'Hot-Wallets sind mit dem Internet verbunden; Cold-Wallets speichern Schlüssel offline.', 'Gib niemals deine Seed-Phrase oder privaten Schlüssel weiter.'] },
      { title: 'Charts lesen lernen', description: 'Lerne Preis, Handelsvolumen und Marktbewegungen kennen.', content: ['Ein Chart zeigt die Preisentwicklung eines Vermögenswerts über einen bestimmten Zeitraum.', 'Das Handelsvolumen hilft, die Aktivität am Markt einzuschätzen.', 'Vergangene Kursbewegungen garantieren keine zukünftigen Ergebnisse.'] },
      { title: 'Betrug erkennen', description: 'Lerne typische Betrugsmaschen in der Kryptowelt kennen.', content: ['Sei vorsichtig bei Versprechen garantierter hoher Gewinne.', 'Prüfe Website-Adressen und gib deine Seed-Phrase niemals auf unbekannten Seiten ein.', 'Vertraue keinen Fremden, die dich zu einer sofortigen Überweisung drängen.'] },
      { title: 'Fundamentalanalyse', description: 'Lerne wichtige Kennzahlen zur Bewertung von Krypto-Projekten kennen.', content: ['Die Fundamentalanalyse betrachtet Technologie, Team, Anwendungsfälle und Wirtschaftlichkeit eines Projekts.', 'Wichtige Faktoren sind Marktkapitalisierung, Token-Angebot, Netzwerkaktivität und Wettbewerber.', 'Keine einzelne Kennzahl garantiert den Erfolg eines Projekts.'] },
      { title: 'Smart Contracts', description: 'Verstehe, wie Programme auf einer Blockchain funktionieren.', content: ['Ein Smart Contract ist ein Programm, das in einem Blockchain-Netzwerk ausgeführt wird.', 'Solche Programme werden in DeFi, NFTs und anderen Anwendungen eingesetzt.', 'Fehler im Code eines Smart Contracts können zum Verlust von Vermögenswerten führen.'] }
    ]
  },

  uk: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Криптоакадемія',
    subtitle: 'Вивчай криптовалюти, технології блокчейну, безпеку та аналіз ринку.',
    progress: 'Твій прогрес',
    completedCount: 'Завершено уроків',
    all: 'Усі уроки',
    basics: 'Основи',
    technology: 'Технології',
    security: 'Безпека',
    analytics: 'Аналітика',
    back: '← Усі уроки',
    library: 'Бібліотека знань',
    choose: 'Обери урок і навчайся у власному темпі.',
    lessons: 'уроків',
    completed: '✓ Завершено',
    repeat: 'Повторити урок',
    start: 'Почати навчання',
    markDone: 'Позначити як завершений',
    done: '✓ Урок завершено',
    disclaimer: 'Навчальні матеріали призначені виключно для інформаційних цілей і не є інвестиційною рекомендацією.',
    beginner: 'Початковий',
    intermediate: 'Середній',
    advanced: 'Просунутий',
    minutes: 'хвилин',
    items: [
      { title: 'Що таке криптовалюта', description: 'Познайомся з цифровими активами та принципами їхньої роботи.', content: ['Криптовалюта — це цифровий актив, який можна передавати між користувачами через спеціальні мережі.', 'На відміну від звичайних грошей, багато криптовалют працюють без єдиного центрального емітента.', 'Ціни криптовалют можуть сильно змінюватися. Важливо розуміти ризики перед фінансовими рішеннями.'] },
      { title: 'Як працює Bitcoin', description: 'Розберися в першій і найвідомішій криптовалюті.', content: ['Bitcoin — це децентралізована платіжна мережа та цифровий актив.', 'Транзакції записуються у публічний реєстр — блокчейн.', 'Нові блоки створюються за допомогою механізму Proof of Work.'] },
      { title: 'Що таке блокчейн', description: 'Зрозумій, як працює технологія розподіленого реєстру.', content: ['Блокчейн — це послідовність пов’язаних між собою блоків даних.', 'Копії реєстру можуть зберігатися у багатьох учасників мережі.', 'Криптографічні механізми допомагають перевіряти цілісність записів.'] },
      { title: 'Криптовалютні гаманці', description: 'Дізнайся різницю між гарячими та холодними гаманцями.', content: ['Криптовалютний гаманець керує ключами, які надають доступ до активів у блокчейні.', 'Гарячі гаманці підключені до інтернету, холодні зберігають ключі окремо від нього.', 'Ніколи не передавай іншим seed-фразу та приватні ключі.'] },
      { title: 'Як читати графіки', description: 'Познайомся з ціною, обсягом і змінами ринку.', content: ['Графік показує зміну ціни активу за обраний період.', 'Обсяг торгів допомагає оцінити активність учасників ринку.', 'Історичні зміни ціни не гарантують майбутнього результату.'] },
      { title: 'Як розпізнавати шахрайство', description: 'Вивчи поширені схеми обману у криптоіндустрії.', content: ['Остерігайся обіцянок гарантованого високого прибутку.', 'Перевіряй адреси сайтів і ніколи не вводь seed-фразу на невідомих сторінках.', 'Не довіряй незнайомцям, які вимагають терміново переказати кошти.'] },
      { title: 'Фундаментальний аналіз', description: 'Вивчи основні показники оцінки криптопроєктів.', content: ['Фундаментальний аналіз розглядає технологію, команду, застосування та економіку проєкту.', 'Корисно вивчати капіталізацію, пропозицію токенів, активність мережі та конкурентів.', 'Жоден показник сам по собі не гарантує успіху проєкту.'] },
      { title: 'Смартконтракти', description: 'Зрозумій, як працюють програми всередині блокчейну.', content: ['Смартконтракт — це програма, яка виконується в блокчейн-мережі.', 'Такі програми використовуються у DeFi, NFT та інших застосунках.', 'Помилки в коді смартконтракту можуть призвести до втрати коштів.'] }
    ]
  },

  es: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Academia Cripto',
    subtitle: 'Aprende sobre criptomonedas, tecnología blockchain, seguridad y análisis de mercado.',
    progress: 'Tu progreso',
    completedCount: 'Lecciones completadas',
    all: 'Todas las lecciones',
    basics: 'Fundamentos',
    technology: 'Tecnología',
    security: 'Seguridad',
    analytics: 'Análisis',
    back: '← Todas las lecciones',
    library: 'Biblioteca de conocimiento',
    choose: 'Elige una lección y aprende a tu propio ritmo.',
    lessons: 'lecciones',
    completed: '✓ Completada',
    repeat: 'Repetir lección',
    start: 'Empezar a aprender',
    markDone: 'Marcar como completada',
    done: '✓ Lección completada',
    disclaimer: 'Los materiales educativos son solo informativos y no constituyen asesoramiento de inversión.',
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    minutes: 'minutos',
    items: [
      { title: 'Qué es una criptomoneda', description: 'Conoce los activos digitales y cómo funcionan.', content: ['Una criptomoneda es un activo digital que puede transferirse entre usuarios mediante redes especializadas.', 'A diferencia del dinero tradicional, muchas criptomonedas funcionan sin un emisor central.', 'Los precios pueden cambiar mucho. Comprende los riesgos antes de tomar decisiones financieras.'] },
      { title: 'Cómo funciona Bitcoin', description: 'Descubre la primera y más conocida criptomoneda.', content: ['Bitcoin es una red de pagos descentralizada y un activo digital.', 'Las transacciones se registran en un registro público llamado blockchain.', 'Los nuevos bloques se crean mediante el mecanismo Proof of Work.'] },
      { title: 'Qué es blockchain', description: 'Comprende la tecnología de registro distribuido.', content: ['Una blockchain es una secuencia de bloques de datos conectados.', 'Las copias del registro pueden almacenarse entre muchos participantes de la red.', 'Los mecanismos criptográficos ayudan a verificar la integridad de los registros.'] },
      { title: 'Monederos de criptomonedas', description: 'Conoce la diferencia entre monederos calientes y fríos.', content: ['Un monedero gestiona las claves que permiten acceder a los activos de la blockchain.', 'Los monederos calientes están conectados a Internet; los fríos mantienen las claves fuera de línea.', 'Nunca compartas tu frase semilla ni tus claves privadas.'] },
      { title: 'Cómo leer gráficos', description: 'Conoce el precio, el volumen y los movimientos del mercado.', content: ['Un gráfico muestra el cambio de precio de un activo durante un periodo seleccionado.', 'El volumen de operaciones ayuda a medir la actividad del mercado.', 'Los movimientos históricos no garantizan resultados futuros.'] },
      { title: 'Cómo reconocer estafas', description: 'Aprende sobre las estafas más comunes del sector cripto.', content: ['Desconfía de las promesas de ganancias altas garantizadas.', 'Comprueba las direcciones web y nunca introduzcas tu frase semilla en páginas desconocidas.', 'No confíes en desconocidos que te presionan para transferir fondos urgentemente.'] },
      { title: 'Análisis fundamental', description: 'Conoce los principales indicadores para evaluar proyectos cripto.', content: ['El análisis fundamental estudia la tecnología, el equipo, los usos y la economía de un proyecto.', 'Conviene analizar la capitalización, la oferta de tokens, la actividad de la red y los competidores.', 'Ningún indicador por sí solo garantiza el éxito de un proyecto.'] },
      { title: 'Contratos inteligentes', description: 'Comprende cómo funcionan los programas dentro de una blockchain.', content: ['Un contrato inteligente es un programa que se ejecuta en una red blockchain.', 'Se utilizan en DeFi, NFT y otras aplicaciones.', 'Los errores en su código pueden provocar la pérdida de fondos.'] }
    ]
  },

  fr: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Académie Crypto',
    subtitle: 'Apprenez les cryptomonnaies, la blockchain, la sécurité et l’analyse du marché.',
    progress: 'Votre progression',
    completedCount: 'Leçons terminées',
    all: 'Toutes les leçons',
    basics: 'Bases',
    technology: 'Technologie',
    security: 'Sécurité',
    analytics: 'Analyse',
    back: '← Toutes les leçons',
    library: 'Bibliothèque de connaissances',
    choose: 'Choisissez une leçon et apprenez à votre rythme.',
    lessons: 'leçons',
    completed: '✓ Terminée',
    repeat: 'Revoir la leçon',
    start: 'Commencer',
    markDone: 'Marquer comme terminée',
    done: '✓ Leçon terminée',
    disclaimer: 'Les contenus éducatifs sont fournis à titre informatif uniquement et ne constituent pas un conseil en investissement.',
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
    minutes: 'minutes',
    items: [
      { title: 'Qu’est-ce qu’une cryptomonnaie', description: 'Découvrez les actifs numériques et leur fonctionnement.', content: ['Une cryptomonnaie est un actif numérique qui peut être transféré entre utilisateurs via des réseaux spécialisés.', 'Contrairement à la monnaie traditionnelle, de nombreuses cryptomonnaies fonctionnent sans émetteur central.', 'Les prix peuvent fortement varier. Comprenez les risques avant toute décision financière.'] },
      { title: 'Comment fonctionne Bitcoin', description: 'Découvrez la première et la plus connue des cryptomonnaies.', content: ['Bitcoin est un réseau de paiement décentralisé et un actif numérique.', 'Les transactions sont enregistrées dans un registre public appelé blockchain.', 'Les nouveaux blocs sont créés grâce au mécanisme Proof of Work.'] },
      { title: 'Qu’est-ce que la blockchain', description: 'Comprenez la technologie du registre distribué.', content: ['Une blockchain est une suite de blocs de données reliés entre eux.', 'Des copies du registre peuvent être conservées par de nombreux participants.', 'Les mécanismes cryptographiques aident à vérifier l’intégrité des données.'] },
      { title: 'Portefeuilles crypto', description: 'Découvrez la différence entre portefeuilles chauds et froids.', content: ['Un portefeuille crypto gère les clés donnant accès aux actifs sur la blockchain.', 'Les portefeuilles chauds sont connectés à Internet ; les portefeuilles froids gardent les clés hors ligne.', 'Ne partagez jamais votre phrase de récupération ni vos clés privées.'] },
      { title: 'Comment lire les graphiques', description: 'Découvrez les prix, les volumes et les mouvements du marché.', content: ['Un graphique montre l’évolution du prix d’un actif sur une période choisie.', 'Le volume des échanges aide à évaluer l’activité du marché.', 'Les évolutions passées ne garantissent pas les résultats futurs.'] },
      { title: 'Reconnaître les arnaques', description: 'Découvrez les escroqueries courantes dans le secteur crypto.', content: ['Méfiez-vous des promesses de rendements élevés garantis.', 'Vérifiez les adresses des sites et ne saisissez jamais votre phrase de récupération sur une page inconnue.', 'Ne faites pas confiance aux inconnus qui vous pressent de transférer des fonds.'] },
      { title: 'Analyse fondamentale', description: 'Découvrez les indicateurs clés pour évaluer les projets crypto.', content: ['L’analyse fondamentale étudie la technologie, l’équipe, les usages et l’économie d’un projet.', 'Il est utile d’examiner la capitalisation, l’offre de jetons, l’activité du réseau et les concurrents.', 'Aucun indicateur ne garantit à lui seul le succès d’un projet.'] },
      { title: 'Contrats intelligents', description: 'Comprenez comment fonctionnent les programmes sur la blockchain.', content: ['Un contrat intelligent est un programme exécuté sur un réseau blockchain.', 'Ces programmes sont utilisés dans la DeFi, les NFT et d’autres applications.', 'Des erreurs dans leur code peuvent entraîner une perte de fonds.'] }
    ]
  },

  pt: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Academia Cripto',
    subtitle: 'Aprenda sobre criptomoedas, blockchain, segurança e análise de mercado.',
    progress: 'Seu progresso',
    completedCount: 'Aulas concluídas',
    all: 'Todas as aulas',
    basics: 'Fundamentos',
    technology: 'Tecnologia',
    security: 'Segurança',
    analytics: 'Análise',
    back: '← Todas as aulas',
    library: 'Biblioteca de conhecimento',
    choose: 'Escolha uma aula e aprenda no seu ritmo.',
    lessons: 'aulas',
    completed: '✓ Concluída',
    repeat: 'Rever aula',
    start: 'Começar a aprender',
    markDone: 'Marcar como concluída',
    done: '✓ Aula concluída',
    disclaimer: 'Os materiais educativos são apenas informativos e não constituem aconselhamento de investimento.',
    beginner: 'Iniciante',
    intermediate: 'Intermediário',
    advanced: 'Avançado',
    minutes: 'minutos',
    items: [
      { title: 'O que é criptomoeda', description: 'Conheça os ativos digitais e como funcionam.', content: ['Uma criptomoeda é um ativo digital que pode ser transferido entre usuários por redes especializadas.', 'Ao contrário do dinheiro tradicional, muitas criptomoedas funcionam sem um emissor central.', 'Os preços podem variar bastante. Entenda os riscos antes de tomar decisões financeiras.'] },
      { title: 'Como funciona o Bitcoin', description: 'Conheça a primeira e mais conhecida criptomoeda.', content: ['Bitcoin é uma rede de pagamentos descentralizada e um ativo digital.', 'As transações são registradas em um livro público chamado blockchain.', 'Novos blocos são criados usando o mecanismo Proof of Work.'] },
      { title: 'O que é blockchain', description: 'Entenda a tecnologia de registro distribuído.', content: ['Uma blockchain é uma sequência de blocos de dados interligados.', 'Cópias do registro podem ser armazenadas por muitos participantes da rede.', 'Mecanismos criptográficos ajudam a verificar a integridade dos registros.'] },
      { title: 'Carteiras de criptomoedas', description: 'Entenda a diferença entre carteiras quentes e frias.', content: ['Uma carteira gerencia as chaves que dão acesso aos ativos na blockchain.', 'Carteiras quentes estão conectadas à internet; carteiras frias mantêm as chaves offline.', 'Nunca compartilhe sua frase-semente ou suas chaves privadas.'] },
      { title: 'Como ler gráficos', description: 'Conheça preços, volumes e movimentos do mercado.', content: ['Um gráfico mostra a variação do preço de um ativo em um período selecionado.', 'O volume de negociação ajuda a avaliar a atividade do mercado.', 'Movimentos históricos não garantem resultados futuros.'] },
      { title: 'Como identificar golpes', description: 'Aprenda sobre golpes comuns no setor cripto.', content: ['Desconfie de promessas de lucros altos garantidos.', 'Verifique os endereços dos sites e nunca insira sua frase-semente em páginas desconhecidas.', 'Não confie em desconhecidos que pressionam você a transferir fundos com urgência.'] },
      { title: 'Análise fundamentalista', description: 'Conheça os principais indicadores para avaliar projetos cripto.', content: ['A análise fundamentalista considera tecnologia, equipe, utilidade e economia de um projeto.', 'É útil estudar capitalização, oferta de tokens, atividade da rede e concorrentes.', 'Nenhum indicador isolado garante o sucesso de um projeto.'] },
      { title: 'Contratos inteligentes', description: 'Entenda como os programas funcionam dentro da blockchain.', content: ['Um contrato inteligente é um programa executado em uma rede blockchain.', 'Esses programas são usados em DeFi, NFTs e outras aplicações.', 'Erros no código de contratos inteligentes podem causar perda de fundos.'] }
    ]
  },

  tr: {
    eyebrow: 'COINPILOT LEARNING CENTER',
    title: 'Kripto Akademisi',
    subtitle: 'Kripto paraları, blok zinciri teknolojisini, güvenliği ve piyasa analizini öğren.',
    progress: 'İlerlemen',
    completedCount: 'Tamamlanan dersler',
    all: 'Tüm dersler',
    basics: 'Temeller',
    technology: 'Teknoloji',
    security: 'Güvenlik',
    analytics: 'Analiz',
    back: '← Tüm dersler',
    library: 'Bilgi kütüphanesi',
    choose: 'Bir ders seç ve kendi hızında öğren.',
    lessons: 'ders',
    completed: '✓ Tamamlandı',
    repeat: 'Dersi tekrarla',
    start: 'Öğrenmeye başla',
    markDone: 'Tamamlandı olarak işaretle',
    done: '✓ Ders tamamlandı',
    disclaimer: 'Eğitim materyalleri yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir.',
    beginner: 'Başlangıç',
    intermediate: 'Orta',
    advanced: 'İleri',
    minutes: 'dakika',
    items: [
      { title: 'Kripto para nedir', description: 'Dijital varlıkları ve çalışma prensiplerini keşfet.', content: ['Kripto para, özel ağlar üzerinden kullanıcılar arasında aktarılabilen dijital bir varlıktır.', 'Geleneksel paranın aksine birçok kripto para merkezi bir ihraççı olmadan çalışır.', 'Kripto para fiyatları önemli ölçüde değişebilir. Finansal kararlar vermeden önce riskleri anla.'] },
      { title: 'Bitcoin nasıl çalışır', description: 'İlk ve en tanınmış kripto parayı keşfet.', content: ['Bitcoin, merkeziyetsiz bir ödeme ağı ve dijital varlıktır.', 'İşlemler blockchain adı verilen halka açık bir kayıt defterine yazılır.', 'Yeni bloklar Proof of Work mekanizmasıyla oluşturulur.'] },
      { title: 'Blockchain nedir', description: 'Dağıtık defter teknolojisinin nasıl çalıştığını anla.', content: ['Blockchain, birbirine bağlı veri bloklarından oluşan bir dizidir.', 'Kayıt defterinin kopyaları birçok ağ katılımcısında saklanabilir.', 'Kriptografik mekanizmalar kayıtların bütünlüğünü doğrulamaya yardımcı olur.'] },
      { title: 'Kripto cüzdanları', description: 'Sıcak ve soğuk cüzdanlar arasındaki farkı öğren.', content: ['Kripto cüzdanı, blockchain varlıklarına erişim sağlayan anahtarları yönetir.', 'Sıcak cüzdanlar internete bağlıdır; soğuk cüzdanlar anahtarları çevrimdışı tutar.', 'Seed ifreni ve özel anahtarlarını asla kimseyle paylaşma.'] },
      { title: 'Grafikler nasıl okunur', description: 'Fiyatı, işlem hacmini ve piyasa hareketlerini öğren.', content: ['Grafik, bir varlığın seçilen dönem içindeki fiyat değişimini gösterir.', 'İşlem hacmi piyasa katılımcılarının faaliyetini değerlendirmeye yardımcı olur.', 'Geçmiş fiyat hareketleri gelecekteki sonuçları garanti etmez.'] },
      { title: 'Dolandırıcılık nasıl anlaşılır', description: 'Kripto sektöründeki yaygın dolandırıcılık yöntemlerini öğren.', content: ['Garantili yüksek kazanç vaatlerine karşı dikkatli ol.', 'Web sitesi adreslerini kontrol et ve seed ifreni bilinmeyen sayfalara asla girme.', 'Seni acil para göndermeye zorlayan yabancılara güvenme.'] },
      { title: 'Temel analiz', description: 'Kripto projelerini değerlendirmek için temel göstergeleri öğren.', content: ['Temel analiz bir projenin teknolojisini, ekibini, kullanım alanlarını ve ekonomisini inceler.', 'Piyasa değeri, token arzı, ağ etkinliği ve rakipleri incelemek faydalıdır.', 'Tek bir gösterge projenin başarısını garanti etmez.'] },
      { title: 'Akıllı sözleşmeler', description: 'Blockchain içindeki programların nasıl çalıştığını anla.', content: ['Akıllı sözleşme, blockchain ağında çalışan bir programdır.', 'Bu programlar DeFi, NFT ve diğer uygulamalarda kullanılır.', 'Akıllı sözleşme kodundaki hatalar varlık kaybına neden olabilir.'] }
    ]
  }
}

const lessonMeta = [
  { id: 1, category: 'basics', level: 'beginner', duration: 8 },
  { id: 2, category: 'basics', level: 'beginner', duration: 10 },
  { id: 3, category: 'technology', level: 'intermediate', duration: 12 },
  { id: 4, category: 'security', level: 'beginner', duration: 9 },
  { id: 5, category: 'analytics', level: 'intermediate', duration: 14 },
  { id: 6, category: 'security', level: 'intermediate', duration: 11 },
  { id: 7, category: 'analytics', level: 'advanced', duration: 16 },
  { id: 8, category: 'technology', level: 'advanced', duration: 18 }
]

function readLocalProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []

    return Array.isArray(parsed)
      ? [...new Set(
          parsed.filter(
            id => Number.isInteger(id) && id >= 1 && id <= lessonMeta.length
          )
        )]
      : []
  } catch {
    return []
  }
}

function normalizeProgress(value) {
  if (!Array.isArray(value)) return []

  return [...new Set(
    value
      .map(Number)
      .filter(
        id => Number.isInteger(id) && id >= 1 && id <= lessonMeta.length
      )
  )]
}

export default function Academy({ language = 'ru' }) {
  const t = translations[language] || translations.en

  const [category, setCategory] = useState('all')
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [completed, setCompleted] = useState(readLocalProgress)
  const [, setSyncStatus] = useState('loading')

  const userRef = useRef(null)
  const loadedUserRef = useRef(null)
  const saveTimerRef = useRef(null)
  const mountedRef = useRef(true)

  // Keep the existing local browser copy as a fallback.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch (error) {
      console.error('Could not save Academy progress locally:', error)
    }
  }, [completed])

  // Listen for the current Supabase authentication session.
  useEffect(() => {
    mountedRef.current = true

    let active = true

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!active) return

      if (error) {
        console.error('Academy session error:', error)
        setSyncStatus('local')
        return
      }

      userRef.current = data?.session?.user ?? null
      setSyncStatus(userRef.current ? 'loading' : 'local')

      if (!userRef.current) {
        loadedUserRef.current = null
      }
    }

    loadSession()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return

      const nextUser = session?.user ?? null
      const previousUserId = userRef.current?.id ?? null
      const nextUserId = nextUser?.id ?? null

      userRef.current = nextUser

      if (previousUserId !== nextUserId) {
        loadedUserRef.current = null
        setSyncStatus(nextUser ? 'loading' : 'local')
      }
    })

    return () => {
      active = false
      mountedRef.current = false
      subscription.unsubscribe()

      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current)
      }
    }
  }, [])

  // Load progress belonging to the authenticated user.
  useEffect(() => {
    let active = true

    const loadProgress = async () => {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession()

      if (!active) return

      if (sessionError) {
        console.error('Academy session lookup:', sessionError)
        setSyncStatus('local')
        return
      }

      const user = sessionData?.session?.user ?? null
      userRef.current = user

      if (!user) {
        loadedUserRef.current = null
        setSyncStatus('local')
        return
      }

      setSyncStatus('loading')

      const { data, error } = await supabase
        .from('academy_progress')
        .select('completed_lessons')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!active) return

      if (error) {
        console.error('Could not load Academy progress:', error)
        loadedUserRef.current = user.id
        setSyncStatus('error')
        return
      }

      if (data) {
        const cloudProgress = normalizeProgress(data.completed_lessons)

        setCompleted(cloudProgress)

        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cloudProgress)
          )
        } catch (storageError) {
          console.error('Academy local backup:', storageError)
        }
      } else {
        // First cloud save: transfer existing browser progress.
        const localProgress = readLocalProgress()

        const { error: insertError } = await supabase
          .from('academy_progress')
          .upsert(
            {
              user_id: user.id,
              completed_lessons: localProgress,
              updated_at: new Date().toISOString()
            },
            { onConflict: 'user_id' }
          )

        if (!active) return

        if (insertError) {
          console.error('Could not initialize Academy progress:', insertError)
          loadedUserRef.current = user.id
          setSyncStatus('error')
          return
        }

        setCompleted(localProgress)
      }

      loadedUserRef.current = user.id
      setSyncStatus('synced')
    }

    loadProgress()

    return () => {
      active = false
    }
  }, [])

  // Save changes to Supabase after the initial cloud load.
  useEffect(() => {
    const user = userRef.current

    if (!user || loadedUserRef.current !== user.id) return

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current)
    }

    saveTimerRef.current = setTimeout(async () => {
      const currentUser = userRef.current

      if (
        !currentUser ||
        currentUser.id !== user.id ||
        loadedUserRef.current !== user.id
      ) {
        return
      }

      const { error } = await supabase
        .from('academy_progress')
        .upsert(
          {
            user_id: user.id,
            completed_lessons: completed,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'user_id' }
        )

      if (error) {
        console.error('Could not sync Academy progress:', error)

        if (mountedRef.current) {
          setSyncStatus('error')
        }

        return
      }

      if (mountedRef.current) {
        setSyncStatus('synced')
      }
    }, 500)

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current)
      }
    }
  }, [completed])

  const categories = [
    { id: 'all', label: t.all },
    { id: 'basics', label: t.basics },
    { id: 'technology', label: t.technology },
    { id: 'security', label: t.security },
    { id: 'analytics', label: t.analytics }
  ]

  const lessons = lessonMeta.map((meta, index) => ({
    ...meta,
    categoryLabel: t[meta.category],
    levelLabel: t[meta.level],
    durationLabel: `${meta.duration} ${t.minutes}`,
    ...t.items[index]
  }))

  const filteredLessons = category === 'all'
    ? lessons
    : lessons.filter(lesson => lesson.category === category)

  function toggleCompleted(id) {
    setCompleted(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }

  return (
    <main className="academy-page">
      <section className="academy-hero">
        <div>
          <span className="academy-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="academy-progress">
          <span>{t.progress}</span>
          <strong>{completed.length} / {lessons.length}</strong>

          <div className="academy-progress-bar">
            <span
              style={{
                width: `${completed.length / lessons.length * 100}%`
              }}
            />
          </div>

          <small>{t.completedCount}</small>
        </div>
      </section>

      <section className="academy-categories">
        {categories.map(item => (
          <button
            key={item.id}
            className={category === item.id ? 'selected' : ''}
            onClick={() => {
              setCategory(item.id)
              setSelectedLesson(null)
            }}
          >
            {item.label}
          </button>
        ))}
      </section>

      {selectedLesson ? (
        <section className="academy-lesson">
          <button
            className="academy-back"
            onClick={() => setSelectedLesson(null)}
          >
            {t.back}
          </button>

          <span className="academy-eyebrow">
            {selectedLesson.categoryLabel} · {selectedLesson.levelLabel}
          </span>

          <h2>{selectedLesson.title}</h2>

          <p className="academy-lesson-description">
            {selectedLesson.description}
          </p>

          <div className="academy-lesson-content">
            {selectedLesson.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <button
            className="academy-complete"
            onClick={() => toggleCompleted(selectedLesson.id)}
          >
            {completed.includes(selectedLesson.id)
              ? t.done
              : t.markDone}
          </button>
        </section>
      ) : (
        <section className="academy-lessons">
          <div className="academy-section-heading">
            <div>
              <h2>{t.library}</h2>
              <p>{t.choose}</p>
            </div>

            <span>{filteredLessons.length} {t.lessons}</span>
          </div>

          <div className="academy-grid">
            {filteredLessons.map(lesson => (
              <article className="academy-card" key={lesson.id}>
                <div className="academy-card-top">
                  <span>{lesson.categoryLabel}</span>

                  {completed.includes(lesson.id) && (
                    <span className="academy-done">
                      {t.completed}
                    </span>
                  )}
                </div>

                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>

                <div className="academy-card-meta">
                  <span>{lesson.levelLabel}</span>
                  <span>{lesson.durationLabel}</span>
                </div>

                <button onClick={() => setSelectedLesson(lesson)}>
                  {completed.includes(lesson.id) ? t.repeat : t.start}
                  <span> →</span>
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      <p className="academy-disclaimer">{t.disclaimer}</p>
    </main>
  )
}
