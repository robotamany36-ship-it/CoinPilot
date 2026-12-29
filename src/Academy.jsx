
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

  sv: {
      "eyebrow": "COINPILOT UTBILDNINGSCENTER",
      "title": "Kryptoakademin",
      "subtitle": "Lär dig om kryptovalutor, blockkedjeteknik, säkerhet och marknadsanalys.",
      "progress": "Dina framsteg",
      "completedCount": "Slutförda lektioner",
      "all": "Alla lektioner",
      "basics": "Grunderna",
      "technology": "Teknik",
      "security": "Säkerhet",
      "analytics": "Analys",
      "back": "← Alla lektioner",
      "library": "Kunskapsbibliotek",
      "choose": "Välj en lektion och lär dig i din egen takt.",
      "lessons": "lektioner",
      "completed": "✓ Slutförd",
      "repeat": "Upprepa lektionen",
      "start": "Börja lära dig",
      "markDone": "Markera som slutförd",
      "done": "✓ Lektionen är slutförd",
      "disclaimer": "Utbildningsmaterialet är endast avsett för information och utgör inte investeringsrådgivning.",
      "beginner": "Nybörjare",
      "intermediate": "Medelnivå",
      "advanced": "Avancerad",
      "minutes": "minuter",
      "items": [
        {
          "title": "Vad är kryptovaluta?",
          "description": "Lär dig om digitala tillgångar och hur de fungerar.",
          "content": [
            "Kryptovaluta är en digital tillgång som kan överföras mellan användare via särskilda nätverk.",
            "Till skillnad från traditionella pengar fungerar många kryptovalutor utan en central utgivare.",
            "Kryptovalutapriser kan förändras kraftigt. Lär dig riskerna innan du fattar ekonomiska beslut."
          ]
        },
        {
          "title": "Så fungerar Bitcoin",
          "description": "Lär känna den första och mest kända kryptovalutan.",
          "content": [
            "Bitcoin är ett decentraliserat betalningsnätverk och en digital tillgång.",
            "Transaktioner registreras i en offentlig liggare som kallas blockkedja.",
            "Nya block skapas med hjälp av mekanismen Proof of Work."
          ]
        },
        {
          "title": "Vad är blockkedja?",
          "description": "Upptäck hur tekniken med distribuerade liggare fungerar.",
          "content": [
            "En blockkedja är en sekvens av sammanlänkade datablock.",
            "Kopior av liggaren kan lagras av många deltagare i nätverket.",
            "Kryptografiska metoder hjälper till att kontrollera posternas integritet."
          ]
        },
        {
          "title": "Kryptoplånböcker",
          "description": "Lär dig skillnaden mellan heta och kalla plånböcker.",
          "content": [
            "En kryptoplånbok hanterar nycklar som ger åtkomst till tillgångar på blockkedjan.",
            "Heta plånböcker är anslutna till internet, medan kalla plånböcker lagrar nycklar offline.",
            "Dela aldrig din återställningsfras eller dina privata nycklar med någon."
          ]
        },
        {
          "title": "Så läser du diagram",
          "description": "Lär dig om pris, volym och marknadsrörelser.",
          "content": [
            "Ett diagram visar hur en tillgångs pris förändras under en vald period.",
            "Handelsvolymen hjälper till att mäta marknadsaktiviteten.",
            "Tidigare prisrörelser garanterar inte framtida resultat."
          ]
        },
        {
          "title": "Så känner du igen bedrägerier",
          "description": "Lär dig om de vanligaste bedrägerierna inom krypto.",
          "content": [
            "Var försiktig med löften om garanterad och hög avkastning.",
            "Kontrollera webbadresser och skriv aldrig in din återställningsfras på okända webbplatser.",
            "Lita inte på främlingar som pressar dig att snabbt överföra pengar."
          ]
        },
        {
          "title": "Fundamental analys",
          "description": "Lär dig viktiga mått för att bedöma kryptoprojekt.",
          "content": [
            "Fundamental analys omfattar projektets teknik, team, användningsområden och ekonomi.",
            "Viktiga faktorer är marknadsvärde, tokenutbud, nätverksaktivitet och konkurrens.",
            "Ingen enskild indikator garanterar att ett projekt lyckas."
          ]
        },
        {
          "title": "Smarta kontrakt",
          "description": "Lär dig hur program fungerar på en blockkedja.",
          "content": [
            "Ett smart kontrakt är ett program som körs på ett blockkedjenätverk.",
            "Smarta kontrakt används inom DeFi, NFT och andra applikationer.",
            "Fel i koden för ett smart kontrakt kan leda till förlust av tillgångar."
          ]
        }
      ]
    },
  da: {
      "eyebrow": "COINPILOT LÆRINGSCENTER",
      "title": "Kryptoakademiet",
      "subtitle": "Lær om kryptovaluta, blockchain-teknologi, sikkerhed og markedsanalyse.",
      "progress": "Dine fremskridt",
      "completedCount": "Gennemførte lektioner",
      "all": "Alle lektioner",
      "basics": "Grundlæggende",
      "technology": "Teknologi",
      "security": "Sikkerhed",
      "analytics": "Analyse",
      "back": "← Alle lektioner",
      "library": "Vidensbibliotek",
      "choose": "Vælg en lektion, og lær i dit eget tempo.",
      "lessons": "lektioner",
      "completed": "✓ Gennemført",
      "repeat": "Gentag lektionen",
      "start": "Begynd at lære",
      "markDone": "Markér som gennemført",
      "done": "✓ Lektionen er gennemført",
      "disclaimer": "Undervisningsmaterialet er kun til informationsformål og udgør ikke investeringsrådgivning.",
      "beginner": "Begynder",
      "intermediate": "Mellemniveau",
      "advanced": "Avanceret",
      "minutes": "minutter",
      "items": [
        {
          "title": "Hvad er kryptovaluta?",
          "description": "Lær om digitale aktiver, og hvordan de fungerer.",
          "content": [
            "Kryptovaluta er et digitalt aktiv, der kan overføres mellem brugere via særlige netværk.",
            "I modsætning til traditionelle penge fungerer mange kryptovalutaer uden en central udsteder.",
            "Priserne på kryptovalutaer kan ændre sig kraftigt. Sæt dig ind i risikoen, før du træffer økonomiske beslutninger."
          ]
        },
        {
          "title": "Sådan fungerer Bitcoin",
          "description": "Lær den første og mest kendte kryptovaluta at kende.",
          "content": [
            "Bitcoin er et decentraliseret betalingsnetværk og et digitalt aktiv.",
            "Transaktioner registreres i en offentlig fortegnelse kaldet en blockchain.",
            "Nye blokke oprettes ved hjælp af mekanismen Proof of Work."
          ]
        },
        {
          "title": "Hvad er blockchain?",
          "description": "Find ud af, hvordan distribueret ledger-teknologi fungerer.",
          "content": [
            "En blockchain er en sekvens af sammenkædede datablokke.",
            "Kopier af fortegnelsen kan opbevares af mange deltagere i netværket.",
            "Kryptografiske mekanismer hjælper med at kontrollere posternes integritet."
          ]
        },
        {
          "title": "Kryptovaluta-wallets",
          "description": "Lær forskellen mellem hot wallets og cold wallets.",
          "content": [
            "En kryptowallet håndterer nøgler, der giver adgang til aktiver på blockchainen.",
            "Hot wallets er forbundet til internettet, mens cold wallets opbevarer nøgler offline.",
            "Del aldrig din gendannelsesfrase eller dine private nøgler med nogen."
          ]
        },
        {
          "title": "Sådan læser du diagrammer",
          "description": "Lær om pris, volumen og markedsbevægelser.",
          "content": [
            "Et diagram viser, hvordan prisen på et aktiv ændrer sig i en valgt periode.",
            "Handelsvolumen hjælper med at måle markedsaktiviteten.",
            "Tidligere prisbevægelser garanterer ikke fremtidige resultater."
          ]
        },
        {
          "title": "Sådan genkender du svindel",
          "description": "Lær om de mest almindelige svindelnumre i kryptobranchen.",
          "content": [
            "Vær forsigtig med løfter om garanteret og høj fortjeneste.",
            "Kontrollér webadresser, og indtast aldrig din gendannelsesfrase på ukendte websteder.",
            "Stol ikke på fremmede, der presser dig til hurtigt at overføre penge."
          ]
        },
        {
          "title": "Fundamental analyse",
          "description": "Lær de vigtigste indikatorer til vurdering af kryptoprojekter.",
          "content": [
            "Fundamental analyse omfatter projektets teknologi, team, anvendelser og økonomi.",
            "Nyttige faktorer er markedsværdi, tokenudbud, netværksaktivitet og konkurrence.",
            "Ingen enkelt indikator garanterer et projekts succes."
          ]
        },
        {
          "title": "Smarte kontrakter",
          "description": "Lær, hvordan programmer fungerer på en blockchain.",
          "content": [
            "En smart kontrakt er et program, der kører på et blockchain-netværk.",
            "Smarte kontrakter bruges i DeFi, NFT'er og andre applikationer.",
            "Fejl i en smart kontrakts kode kan føre til tab af aktiver."
          ]
        }
      ]
    },
  no: {
      "eyebrow": "COINPILOT LÆRINGSSENTER",
      "title": "Kryptoakademiet",
      "subtitle": "Lær om kryptovaluta, blokkjedeteknologi, sikkerhet og markedsanalyse.",
      "progress": "Din fremgang",
      "completedCount": "Fullførte leksjoner",
      "all": "Alle leksjoner",
      "basics": "Grunnleggende",
      "technology": "Teknologi",
      "security": "Sikkerhet",
      "analytics": "Analyse",
      "back": "← Alle leksjoner",
      "library": "Kunnskapsbibliotek",
      "choose": "Velg en leksjon og lær i ditt eget tempo.",
      "lessons": "leksjoner",
      "completed": "✓ Fullført",
      "repeat": "Gjenta leksjonen",
      "start": "Start læringen",
      "markDone": "Merk som fullført",
      "done": "✓ Leksjonen er fullført",
      "disclaimer": "Opplæringsmaterialet er kun ment som informasjon og er ikke investeringsrådgivning.",
      "beginner": "Nybegynner",
      "intermediate": "Middels nivå",
      "advanced": "Avansert",
      "minutes": "minutter",
      "items": [
        {
          "title": "Hva er kryptovaluta?",
          "description": "Lær om digitale aktiva og hvordan de fungerer.",
          "content": [
            "Kryptovaluta er et digitalt aktiv som kan overføres mellom brukere via spesielle nettverk.",
            "I motsetning til tradisjonelle penger fungerer mange kryptovalutaer uten en sentral utsteder.",
            "Prisene på kryptovaluta kan endre seg kraftig. Sett deg inn i risikoen før du tar økonomiske beslutninger."
          ]
        },
        {
          "title": "Slik fungerer Bitcoin",
          "description": "Bli kjent med den første og mest kjente kryptovalutaen.",
          "content": [
            "Bitcoin er et desentralisert betalingsnettverk og et digitalt aktiv.",
            "Transaksjoner registreres i et offentlig register kalt blokkjeden.",
            "Nye blokker opprettes ved hjelp av mekanismen Proof of Work."
          ]
        },
        {
          "title": "Hva er blokkjede?",
          "description": "Lær hvordan distribuert registerteknologi fungerer.",
          "content": [
            "En blokkjede er en sekvens av sammenkoblede datablokker.",
            "Kopier av registeret kan lagres av mange deltakere i nettverket.",
            "Kryptografiske mekanismer bidrar til å kontrollere integriteten til oppføringene."
          ]
        },
        {
          "title": "Kryptolommebøker",
          "description": "Lær forskjellen mellom hot wallets og cold wallets.",
          "content": [
            "En kryptolommebok håndterer nøkler som gir tilgang til aktiva på blokkjeden.",
            "Hot wallets er koblet til internett, mens cold wallets lagrer nøkler frakoblet.",
            "Del aldri gjenopprettingsfrasen eller de private nøklene dine med noen."
          ]
        },
        {
          "title": "Slik leser du diagrammer",
          "description": "Lær om pris, volum og markedsbevegelser.",
          "content": [
            "Et diagram viser hvordan prisen på et aktivum endrer seg i en valgt periode.",
            "Handelsvolum hjelper med å måle markedsaktiviteten.",
            "Tidligere prisbevegelser garanterer ikke fremtidige resultater."
          ]
        },
        {
          "title": "Slik kjenner du igjen svindel",
          "description": "Lær om de vanligste svindelmetodene i kryptobransjen.",
          "content": [
            "Vær forsiktig med løfter om garantert og høy avkastning.",
            "Kontroller nettadresser, og skriv aldri inn gjenopprettingsfrasen på ukjente nettsteder.",
            "Ikke stol på fremmede som presser deg til å overføre penger raskt."
          ]
        },
        {
          "title": "Fundamental analyse",
          "description": "Lær viktige indikatorer for å vurdere kryptoprosjekter.",
          "content": [
            "Fundamental analyse omfatter prosjektets teknologi, team, bruksområder og økonomi.",
            "Nyttige faktorer er markedsverdi, tokenutstedelse, nettverksaktivitet og konkurranse.",
            "Ingen enkeltindikator garanterer at et prosjekt lykkes."
          ]
        },
        {
          "title": "Smarta kontrakter",
          "description": "Lær hvordan programmer fungerer på en blokkjede.",
          "content": [
            "En smart kontrakt er et program som kjører på et blokkjedenettverk.",
            "Smarte kontrakter brukes i DeFi, NFT-er og andre applikasjoner.",
            "Feil i koden til en smart kontrakt kan føre til tap av aktiva."
          ]
        }
      ]
    },
  fi: {
      "eyebrow": "COINPILOT OPPIMISKESKUS",
      "title": "Kryptoakatemia",
      "subtitle": "Opi kryptovaluutoista, lohkoketjuteknologiasta, tietoturvasta ja markkina-analyysistä.",
      "progress": "Edistymisesi",
      "completedCount": "Suoritetut oppitunnit",
      "all": "Kaikki oppitunnit",
      "basics": "Perusteet",
      "technology": "Teknologia",
      "security": "Tietoturva",
      "analytics": "Analytiikka",
      "back": "← Kaikki oppitunnit",
      "library": "Tietokirjasto",
      "choose": "Valitse oppitunti ja opiskele omaan tahtiisi.",
      "lessons": "oppituntia",
      "completed": "✓ Suoritettu",
      "repeat": "Kertaa oppitunti",
      "start": "Aloita opiskelu",
      "markDone": "Merkitse suoritetuksi",
      "done": "✓ Oppitunti suoritettu",
      "disclaimer": "Oppimateriaali on tarkoitettu vain tiedoksi, eikä se ole sijoitusneuvontaa.",
      "beginner": "Aloittelija",
      "intermediate": "Keskitaso",
      "advanced": "Edistynyt",
      "minutes": "minuuttia",
      "items": [
        {
          "title": "Mitä kryptovaluutta on?",
          "description": "Tutustu digitaalisiin varoihin ja niiden toimintaperiaatteisiin.",
          "content": [
            "Kryptovaluutta on digitaalinen omaisuuserä, jota voidaan siirtää käyttäjien välillä erityisten verkkojen kautta.",
            "Toisin kuin perinteinen raha, monet kryptovaluutat toimivat ilman keskitettyä liikkeeseenlaskijaa.",
            "Kryptovaluuttojen hinnat voivat muuttua voimakkaasti. Perehdy riskeihin ennen taloudellisia päätöksiä."
          ]
        },
        {
          "title": "Näin Bitcoin toimii",
          "description": "Tutustu ensimmäiseen ja tunnetuimpaan kryptovaluuttaan.",
          "content": [
            "Bitcoin on hajautettu maksuverkko ja digitaalinen omaisuuserä.",
            "Tapahtumat tallennetaan julkiseen rekisteriin, jota kutsutaan lohkoketjuksi.",
            "Uusia lohkoja luodaan Proof of Work -mekanismin avulla."
          ]
        },
        {
          "title": "Mikä on lohkoketju?",
          "description": "Opi, miten hajautettu tilikirjateknologia toimii.",
          "content": [
            "Lohkoketju on toisiinsa linkitettyjen tietolohkojen ketju.",
            "Monet verkoston osallistujat voivat säilyttää kopioita rekisteristä.",
            "Kryptografiset menetelmät auttavat tarkistamaan tietojen eheyden."
          ]
        },
        {
          "title": "Kryptovaluuttalompakot",
          "description": "Tutustu kuumien ja kylmien lompakoiden eroihin.",
          "content": [
            "Kryptovaluuttalompakko hallitsee avaimia, joilla pääsee käsiksi lohkoketjun varoihin.",
            "Kuumat lompakot ovat yhteydessä internetiin, kun taas kylmät lompakot säilyttävät avaimet offline-tilassa.",
            "Älä koskaan jaa palautuslausettasi tai yksityisiä avaimiasi kenellekään."
          ]
        },
        {
          "title": "Näin luet kaavioita",
          "description": "Tutustu hintaan, volyymiin ja markkinoiden liikkeisiin.",
          "content": [
            "Kaavio näyttää omaisuuserän hinnan muutokset valitulla ajanjaksolla.",
            "Kaupankäyntivolyymi auttaa mittaamaan markkinoiden aktiivisuutta.",
            "Aiemmat hintamuutokset eivät takaa tulevia tuloksia."
          ]
        },
        {
          "title": "Näin tunnistat huijaukset",
          "description": "Tutustu kryptomaailman yleisimpiin huijauksiin.",
          "content": [
            "Suhtaudu varovasti lupauksiin taatuista ja suurista tuotoista.",
            "Tarkista verkko-osoitteet äläkä koskaan syötä palautuslausettasi tuntemattomille sivustoille.",
            "Älä luota tuntemattomiin, jotka painostavat siirtämään varoja kiireellisesti."
          ]
        },
        {
          "title": "Fundamenttianalyysi",
          "description": "Tutustu kryptoprojektien arvioinnin tärkeimpiin mittareihin.",
          "content": [
            "Fundamenttianalyysi huomioi projektin teknologian, tiimin, käyttötapaukset ja talouden.",
            "Hyödyllisiä tekijöitä ovat markkina-arvo, tokenien tarjonta, verkon aktiivisuus ja kilpailu.",
            "Yksikään yksittäinen mittari ei takaa projektin menestystä."
          ]
        },
        {
          "title": "Älysopimukset",
          "description": "Opi, miten ohjelmat toimivat lohkoketjussa.",
          "content": [
            "Älysopimus on lohkoketjuverkossa toimiva ohjelma.",
            "Älysopimuksia käytetään DeFi-palveluissa, NFT:issä ja muissa sovelluksissa.",
            "Älysopimuksen koodivirheet voivat johtaa varojen menetykseen."
          ]
        }
      ]
    },
  et: {
      "eyebrow": "COINPILOTI ÕPPEKESKUS",
      "title": "Krüptoakadeemia",
      "subtitle": "Õpi tundma krüptovaluutasid, plokiahela tehnoloogiat, turvalisust ja turuanalüüsi.",
      "progress": "Sinu edenemine",
      "completedCount": "Läbitud õppetunnid",
      "all": "Kõik õppetunnid",
      "basics": "Põhitõed",
      "technology": "Tehnoloogia",
      "security": "Turvalisus",
      "analytics": "Analüütika",
      "back": "← Kõik õppetunnid",
      "library": "Teadmiste kogu",
      "choose": "Vali õppetund ja õpi omas tempos.",
      "lessons": "õppetundi",
      "completed": "✓ Läbitud",
      "repeat": "Korda õppetundi",
      "start": "Alusta õppimist",
      "markDone": "Märgi läbituks",
      "done": "✓ Õppetund läbitud",
      "disclaimer": "Õppematerjal on ainult teavitava eesmärgiga ega kujuta endast investeerimisnõu.",
      "beginner": "Algaja",
      "intermediate": "Kesktase",
      "advanced": "Edasijõudnu",
      "minutes": "minutit",
      "items": [
        {
          "title": "Mis on krüptovaluuta?",
          "description": "Tutvu digitaalsete varade ja nende toimimisega.",
          "content": [
            "Krüptovaluuta on digitaalne vara, mida saab erivõrkude kaudu kasutajate vahel üle kanda.",
            "Erinevalt tavalisest rahast toimivad paljud krüptovaluutad ilma keskse väljaandjata.",
            "Krüptovaluutade hinnad võivad tugevalt kõikuda. Enne finantsotsuseid tutvu riskidega."
          ]
        },
        {
          "title": "Kuidas Bitcoin töötab",
          "description": "Tutvu esimese ja tuntuima krüptovaluutaga.",
          "content": [
            "Bitcoin on detsentraliseeritud maksevõrk ja digitaalne vara.",
            "Tehingud salvestatakse avalikku registrisse, mida nimetatakse plokiahelaks.",
            "Uued plokid luuakse Proof of Work mehhanismi abil."
          ]
        },
        {
          "title": "Mis on plokiahel?",
          "description": "Uuri, kuidas hajutatud registri tehnoloogia töötab.",
          "content": [
            "Plokiahel on omavahel ühendatud andmeplokkide jada.",
            "Registri koopiaid võivad hoida paljud võrgus osalejad.",
            "Krüptograafilised meetodid aitavad kontrollida kirjete terviklikkust."
          ]
        },
        {
          "title": "Krüptorahakotid",
          "description": "Õpi tundma kuumade ja külmade rahakottide erinevust.",
          "content": [
            "Krüptorahakott haldab võtmeid, mis annavad ligipääsu plokiahelas olevatele varadele.",
            "Kuumad rahakotid on internetiga ühendatud, külmad rahakotid hoiavad võtmeid võrguühenduseta.",
            "Ära jaga kunagi oma taastamisfraasi ega privaatvõtmeid kellegagi."
          ]
        },
        {
          "title": "Kuidas graafikuid lugeda",
          "description": "Tutvu hinna, mahu ja turuliikumistega.",
          "content": [
            "Graafik näitab vara hinna muutumist valitud ajavahemikul.",
            "Kauplemismaht aitab mõõta turu aktiivsust.",
            "Varasemad hinnaliikumised ei taga tulevasi tulemusi."
          ]
        },
        {
          "title": "Kuidas pettusi ära tunda",
          "description": "Tutvu krüptovaldkonna levinumate pettustega.",
          "content": [
            "Ole ettevaatlik garanteeritud ja suure kasumi lubadustega.",
            "Kontrolli veebiaadresse ning ära sisesta taastamisfraasi tundmatutele veebilehtedele.",
            "Ära usalda võõraid, kes survestavad sind kiiresti raha üle kandma."
          ]
        },
        {
          "title": "Fundamentaalanalüüs",
          "description": "Õpi tundma krüptoprojektide hindamise põhinäitajaid.",
          "content": [
            "Fundamentaalanalüüs käsitleb projekti tehnoloogiat, meeskonda, kasutusvõimalusi ja majandust.",
            "Kasulikud tegurid on turukapitalisatsioon, tokenite pakkumine, võrgu aktiivsus ja konkurents.",
            "Ükski näitaja ei taga projekti edu."
          ]
        },
        {
          "title": "Nutikad lepingud",
          "description": "Uuri, kuidas programmid plokiahelas töötavad.",
          "content": [
            "Nutikas leping on plokiahela võrgus töötav programm.",
            "Nutikaid lepinguid kasutatakse DeFis, NFT-des ja muudes rakendustes.",
            "Nutika lepingu koodivead võivad põhjustada varade kaotuse."
          ]
        }
      ]
    },
  lv: {
      "eyebrow": "COINPILOT IZGLĪTĪBAS CENTRS",
      "title": "Kriptoakadēmija",
      "subtitle": "Uzzini par kriptovalūtām, blokķēdes tehnoloģiju, drošību un tirgus analīzi.",
      "progress": "Tavs progress",
      "completedCount": "Pabeigtās nodarbības",
      "all": "Visas nodarbības",
      "basics": "Pamati",
      "technology": "Tehnoloģija",
      "security": "Drošība",
      "analytics": "Analītika",
      "back": "← Visas nodarbības",
      "library": "Zināšanu bibliotēka",
      "choose": "Izvēlies nodarbību un mācies savā tempā.",
      "lessons": "nodarbības",
      "completed": "✓ Pabeigta",
      "repeat": "Atkārtot nodarbību",
      "start": "Sākt mācīties",
      "markDone": "Atzīmēt kā pabeigtu",
      "done": "✓ Nodarbība pabeigta",
      "disclaimer": "Mācību materiāli paredzēti tikai informatīviem nolūkiem un nav ieguldījumu konsultācija.",
      "beginner": "Iesācējs",
      "intermediate": "Vidējs līmenis",
      "advanced": "Pieredzējis",
      "minutes": "minūtes",
      "items": [
        {
          "title": "Kas ir kriptovalūta?",
          "description": "Iepazīsti digitālos aktīvus un to darbības principus.",
          "content": [
            "Kriptovalūta ir digitāls aktīvs, ko var pārsūtīt starp lietotājiem, izmantojot īpašus tīklus.",
            "Atšķirībā no tradicionālās naudas daudzas kriptovalūtas darbojas bez viena centrāla emitenta.",
            "Kriptovalūtu cenas var būtiski svārstīties. Pirms finanšu lēmumiem iepazīsti riskus."
          ]
        },
        {
          "title": "Kā darbojas Bitcoin",
          "description": "Iepazīsti pirmo un pazīstamāko kriptovalūtu.",
          "content": [
            "Bitcoin ir decentralizēts maksājumu tīkls un digitāls aktīvs.",
            "Darījumi tiek reģistrēti publiskā reģistrā, ko sauc par blokķēdi.",
            "Jauni bloki tiek izveidoti, izmantojot Proof of Work mehānismu."
          ]
        },
        {
          "title": "Kas ir blokķēde?",
          "description": "Uzzini, kā darbojas sadalītās virsgrāmatas tehnoloģija.",
          "content": [
            "Blokķēde ir savstarpēji saistītu datu bloku virkne.",
            "Reģistra kopijas var glabāt daudzi tīkla dalībnieki.",
            "Kriptogrāfiskie mehānismi palīdz pārbaudīt ierakstu integritāti."
          ]
        },
        {
          "title": "Kriptovalūtu maki",
          "description": "Uzzini atšķirību starp karstajiem un aukstajiem makiem.",
          "content": [
            "Kriptovalūtu maks pārvalda atslēgas, kas nodrošina piekļuvi blokķēdes aktīviem.",
            "Karstie maki ir savienoti ar internetu, bet aukstie maki glabā atslēgas bezsaistē.",
            "Nekad nevienam neizpaud atkopšanas frāzi vai privātās atslēgas."
          ]
        },
        {
          "title": "Kā lasīt diagrammas",
          "description": "Iepazīsti cenu, apjomu un tirgus kustības.",
          "content": [
            "Diagramma parāda aktīva cenas izmaiņas izvēlētajā periodā.",
            "Tirdzniecības apjoms palīdz novērtēt tirgus aktivitāti.",
            "Iepriekšējās cenu izmaiņas negarantē nākotnes rezultātus."
          ]
        },
        {
          "title": "Kā atpazīt krāpšanu",
          "description": "Iepazīsti izplatītākos kriptovalūtu nozares krāpšanas veidus.",
          "content": [
            "Esi piesardzīgs pret solījumiem par garantētu un lielu peļņu.",
            "Pārbaudi vietņu adreses un nekad neievadi atkopšanas frāzi nezināmās vietnēs.",
            "Neuzticies svešiniekiem, kuri steidzina pārskaitīt līdzekļus."
          ]
        },
        {
          "title": "Fundamentālā analīze",
          "description": "Iepazīsti galvenos rādītājus kriptovalūtu projektu izvērtēšanai.",
          "content": [
            "Fundamentālā analīze ietver projekta tehnoloģiju, komandu, lietojumus un ekonomiku.",
            "Noderīgi faktori ir tirgus kapitalizācija, tokenu piedāvājums, tīkla aktivitāte un konkurence.",
            "Neviens atsevišķs rādītājs negarantē projekta panākumus."
          ]
        },
        {
          "title": "Viedie līgumi",
          "description": "Uzzini, kā programmas darbojas blokķēdē.",
          "content": [
            "Viedais līgums ir programma, kas darbojas blokķēdes tīklā.",
            "Viedos līgumus izmanto DeFi, NFT un citās lietotnēs.",
            "Kļūdas viedā līguma kodā var izraisīt aktīvu zaudēšanu."
          ]
        }
      ]
    },
  lt: {
      "eyebrow": "COINPILOT MOKYMOSI CENTRAS",
      "title": "Kripto akademija",
      "subtitle": "Sužinok apie kriptovaliutas, blokų grandinės technologiją, saugumą ir rinkos analizę.",
      "progress": "Tavo pažanga",
      "completedCount": "Baigtos pamokos",
      "all": "Visos pamokos",
      "basics": "Pagrindai",
      "technology": "Technologija",
      "security": "Saugumas",
      "analytics": "Analitika",
      "back": "← Visos pamokos",
      "library": "Žinių biblioteka",
      "choose": "Pasirink pamoką ir mokykis savo tempu.",
      "lessons": "pamokos",
      "completed": "✓ Baigta",
      "repeat": "Kartoti pamoką",
      "start": "Pradėti mokytis",
      "markDone": "Pažymėti kaip baigtą",
      "done": "✓ Pamoka baigta",
      "disclaimer": "Mokomoji medžiaga skirta tik informuoti ir nėra investavimo rekomendacija.",
      "beginner": "Pradedantysis",
      "intermediate": "Vidutinis lygis",
      "advanced": "Pažengęs",
      "minutes": "minutės",
      "items": [
        {
          "title": "Kas yra kriptovaliuta?",
          "description": "Sužinok apie skaitmeninį turtą ir jo veikimo principus.",
          "content": [
            "Kriptovaliuta yra skaitmeninis turtas, kurį galima perduoti naudotojams per specialius tinklus.",
            "Skirtingai nuo tradicinių pinigų, daugelis kriptovaliutų veikia be vieno centrinio leidėjo.",
            "Kriptovaliutų kainos gali smarkiai svyruoti. Prieš priimdamas finansinius sprendimus susipažink su rizika."
          ]
        },
        {
          "title": "Kaip veikia Bitcoin",
          "description": "Susipažink su pirmąja ir žinomiausia kriptovaliuta.",
          "content": [
            "Bitcoin yra decentralizuotas mokėjimų tinklas ir skaitmeninis turtas.",
            "Sandoriai įrašomi į viešą registrą, vadinamą blokų grandine.",
            "Nauji blokai kuriami naudojant Proof of Work mechanizmą."
          ]
        },
        {
          "title": "Kas yra blokų grandinė?",
          "description": "Sužinok, kaip veikia paskirstyto registro technologija.",
          "content": [
            "Blokų grandinė yra susietų duomenų blokų seka.",
            "Registro kopijas gali saugoti daugelis tinklo dalyvių.",
            "Kriptografiniai mechanizmai padeda tikrinti įrašų vientisumą."
          ]
        },
        {
          "title": "Kriptovaliutų piniginės",
          "description": "Sužinok apie karštųjų ir šaltųjų piniginių skirtumus.",
          "content": [
            "Kriptovaliutų piniginė valdo raktus, suteikiančius prieigą prie blokų grandinės turto.",
            "Karštosios piniginės prijungtos prie interneto, o šaltosios raktus saugo neprisijungus.",
            "Niekam neatskleisk atkūrimo frazės ar privačiųjų raktų."
          ]
        },
        {
          "title": "Kaip skaityti diagramas",
          "description": "Sužinok apie kainą, apimtį ir rinkos pokyčius.",
          "content": [
            "Diagrama rodo turto kainos pokyčius pasirinktu laikotarpiu.",
            "Prekybos apimtis padeda įvertinti rinkos aktyvumą.",
            "Ankstesni kainų pokyčiai negarantuoja būsimų rezultatų."
          ]
        },
        {
          "title": "Kaip atpažinti sukčiavimą",
          "description": "Sužinok apie dažniausias sukčiavimo schemas kriptovaliutų srityje.",
          "content": [
            "Būk atsargus dėl garantuoto ir didelio pelno pažadų.",
            "Tikrindamas svetainių adresus niekada nevesk atkūrimo frazės nežinomose svetainėse.",
            "Nepasitikėk nepažįstamaisiais, kurie spaudžia skubiai pervesti lėšas."
          ]
        },
        {
          "title": "Fundamentinė analizė",
          "description": "Sužinok pagrindinius kriptovaliutų projektų vertinimo rodiklius.",
          "content": [
            "Fundamentinė analizė apima projekto technologiją, komandą, panaudojimo atvejus ir ekonomiką.",
            "Naudingi veiksniai yra rinkos kapitalizacija, žetonų pasiūla, tinklo aktyvumas ir konkurencija.",
            "Nė vienas atskiras rodiklis negarantuoja projekto sėkmės."
          ]
        },
        {
          "title": "Išmaniosios sutartys",
          "description": "Sužinok, kaip programos veikia blokų grandinėje.",
          "content": [
            "Išmanioji sutartis yra blokų grandinės tinkle veikianti programa.",
            "Išmaniosios sutartys naudojamos DeFi, NFT ir kitose programose.",
            "Išmaniosios sutarties kodo klaidos gali lemti turto praradimą."
          ]
        }
      ]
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

  it: {
    "eyebrow": "CENTRO DI APPRENDIMENTO COINPILOT",
    "title": "Accademia Crypto",
    "subtitle": "Scopri le criptovalute, la tecnologia blockchain, la sicurezza e l'analisi di mercato.",
    "progress": "I tuoi progressi",
    "completedCount": "Lezioni completate",
    "all": "Tutte le lezioni",
    "basics": "Fondamenti",
    "technology": "Tecnologia",
    "security": "Sicurezza",
    "analytics": "Analisi",
    "back": "← Tutte le lezioni",
    "library": "Biblioteca delle conoscenze",
    "choose": "Scegli una lezione e impara al tuo ritmo.",
    "lessons": "lezioni",
    "completed": "✓ Completata",
    "repeat": "Ripassa la lezione",
    "start": "Inizia a imparare",
    "markDone": "Segna come completata",
    "done": "✓ Lezione completata",
    "disclaimer": "I materiali didattici sono solo a scopo informativo e non costituiscono consulenza finanziaria.",
    "beginner": "Principiante",
    "intermediate": "Intermedio",
    "advanced": "Avanzato",
    "minutes": "minuti",
    "items": [
      {
        "title": "Che cos'è una criptovaluta",
        "description": "Scopri gli asset digitali e come funzionano.",
        "content": [
          "Una criptovaluta è un asset digitale che può essere trasferito tra utenti tramite reti specializzate.",
          "A differenza del denaro tradizionale, molte criptovalute funzionano senza un emittente centrale.",
          "I prezzi delle criptovalute possono variare notevolmente. Comprendi i rischi prima di prendere decisioni finanziarie."
        ]
      },
      {
        "title": "Come funziona Bitcoin",
        "description": "Scopri la prima e più conosciuta criptovaluta.",
        "content": [
          "Bitcoin è una rete di pagamento decentralizzata e un asset digitale.",
          "Le transazioni vengono registrate in un registro pubblico chiamato blockchain.",
          "I nuovi blocchi vengono creati utilizzando il meccanismo Proof of Work."
        ]
      },
      {
        "title": "Che cos'è la blockchain",
        "description": "Comprendi il funzionamento della tecnologia a registro distribuito.",
        "content": [
          "Una blockchain è una sequenza di blocchi di dati collegati tra loro.",
          "Le copie del registro possono essere conservate da molti partecipanti alla rete.",
          "I meccanismi crittografici aiutano a verificare l'integrità dei dati."
        ]
      },
      {
        "title": "Portafogli crypto",
        "description": "Scopri la differenza tra portafogli caldi e freddi.",
        "content": [
          "Un portafoglio crypto gestisce le chiavi che consentono l'accesso agli asset sulla blockchain.",
          "I portafogli caldi sono connessi a Internet; quelli freddi conservano le chiavi offline.",
          "Non condividere mai la frase seed o le chiavi private con nessuno."
        ]
      },
      {
        "title": "Come leggere i grafici",
        "description": "Scopri prezzi, volumi e movimenti di mercato.",
        "content": [
          "Un grafico mostra l'andamento del prezzo di un asset in un periodo selezionato.",
          "Il volume di scambio aiuta a misurare l'attività del mercato.",
          "I movimenti passati dei prezzi non garantiscono risultati futuri."
        ]
      },
      {
        "title": "Come riconoscere le truffe",
        "description": "Scopri le truffe più comuni nel settore crypto.",
        "content": [
          "Diffida delle promesse di rendimenti elevati garantiti.",
          "Controlla gli indirizzi dei siti web e non inserire mai la frase seed in pagine sconosciute.",
          "Non fidarti degli sconosciuti che ti fanno pressione per trasferire fondi con urgenza."
        ]
      },
      {
        "title": "Analisi fondamentale",
        "description": "Esplora le metriche chiave per valutare i progetti crypto.",
        "content": [
          "L'analisi fondamentale considera tecnologia, team, casi d'uso ed economia di un progetto.",
          "Tra i fattori utili ci sono capitalizzazione di mercato, offerta di token, attività della rete e concorrenti.",
          "Nessuna singola metrica può garantire il successo di un progetto."
        ]
      },
      {
        "title": "Smart contract",
        "description": "Comprendi come vengono eseguiti i programmi sulle blockchain.",
        "content": [
          "Uno smart contract è un programma che viene eseguito su una rete blockchain.",
          "Gli smart contract vengono utilizzati in DeFi, NFT e altre applicazioni.",
          "Gli errori nel codice degli smart contract possono causare la perdita di fondi."
        ]
      }
    ]
  },
  nl: {
    "eyebrow": "COINPILOT LEERCENTRUM",
    "title": "Crypto Academy",
    "subtitle": "Leer over cryptovaluta, blockchaintechnologie, beveiliging en marktanalyse.",
    "progress": "Jouw voortgang",
    "completedCount": "Voltooide lessen",
    "all": "Alle lessen",
    "basics": "Basis",
    "technology": "Technologie",
    "security": "Beveiliging",
    "analytics": "Analyse",
    "back": "← Alle lessen",
    "library": "Kennisbibliotheek",
    "choose": "Kies een les en leer in je eigen tempo.",
    "lessons": "lessen",
    "completed": "✓ Voltooid",
    "repeat": "Les opnieuw bekijken",
    "start": "Begin met leren",
    "markDone": "Markeren als voltooid",
    "done": "✓ Les voltooid",
    "disclaimer": "Educatief materiaal is uitsluitend bedoeld ter informatie en vormt geen beleggingsadvies.",
    "beginner": "Beginner",
    "intermediate": "Gemiddeld",
    "advanced": "Gevorderd",
    "minutes": "minuten",
    "items": [
      {
        "title": "Wat is cryptocurrency",
        "description": "Ontdek digitale activa en hoe ze werken.",
        "content": [
          "Cryptocurrency is een digitaal activum dat via gespecialiseerde netwerken tussen gebruikers kan worden overgedragen.",
          "In tegenstelling tot traditioneel geld werken veel cryptovaluta zonder centrale uitgever.",
          "Cryptoprijzen kunnen sterk veranderen. Begrijp de risico's voordat je financiële beslissingen neemt."
        ]
      },
      {
        "title": "Hoe werkt Bitcoin",
        "description": "Ontdek de eerste en bekendste cryptovaluta.",
        "content": [
          "Bitcoin is een gedecentraliseerd betalingsnetwerk en digitaal activum.",
          "Transacties worden vastgelegd in een openbaar register dat de blockchain wordt genoemd.",
          "Nieuwe blokken worden aangemaakt met het Proof of Work-mechanisme."
        ]
      },
      {
        "title": "Wat is blockchain",
        "description": "Begrijp hoe gedistribueerde grootboektechnologie werkt.",
        "content": [
          "Een blockchain is een reeks gegevensblokken die met elkaar verbonden zijn.",
          "Kopieën van het register kunnen door veel netwerkdeelnemers worden bewaard.",
          "Cryptografische mechanismen helpen de integriteit van gegevens te controleren."
        ]
      },
      {
        "title": "Crypto-wallets",
        "description": "Leer het verschil tussen hot en cold wallets.",
        "content": [
          "Een crypto-wallet beheert de sleutels die toegang geven tot blockchainactiva.",
          "Hot wallets zijn verbonden met internet; cold wallets bewaren sleutels offline.",
          "Deel je seed phrase of privésleutels nooit met iemand."
        ]
      },
      {
        "title": "Grafieken lezen",
        "description": "Leer over prijzen, volumes en marktbewegingen.",
        "content": [
          "Een grafiek toont de prijsbeweging van een activum over een geselecteerde periode.",
          "Het handelsvolume helpt de marktactiviteit te meten.",
          "Prijsbewegingen uit het verleden bieden geen garantie voor toekomstige resultaten."
        ]
      },
      {
        "title": "Oplichting herkennen",
        "description": "Leer over veelvoorkomende scams in de cryptosector.",
        "content": [
          "Wees voorzichtig met beloften van gegarandeerd hoge rendementen.",
          "Controleer webadressen en voer je seed phrase nooit in op onbekende pagina's.",
          "Vertrouw geen vreemden die je onder druk zetten om snel geld over te maken."
        ]
      },
      {
        "title": "Fundamentele analyse",
        "description": "Ontdek belangrijke statistieken om cryptoprojecten te beoordelen.",
        "content": [
          "Fundamentele analyse kijkt naar de technologie, het team, de toepassingen en de economie van een project.",
          "Nuttige factoren zijn marktkapitalisatie, tokenaanbod, netwerkactiviteit en concurrenten.",
          "Geen enkele afzonderlijke statistiek kan het succes van een project garanderen."
        ]
      },
      {
        "title": "Smart contracts",
        "description": "Begrijp hoe programma's op blockchains worden uitgevoerd.",
        "content": [
          "Een smart contract is een programma dat op een blockchainnetwerk draait.",
          "Smart contracts worden gebruikt in DeFi, NFT's en andere toepassingen.",
          "Fouten in smart-contractcode kunnen leiden tot verlies van geld."
        ]
      }
    ]
  },
  el: {
    "eyebrow": "ΚΕΝΤΡΟ ΜΑΘΗΣΗΣ COINPILOT",
    "title": "Ακαδημία Crypto",
    "subtitle": "Μάθε για τα κρυπτονομίσματα, την τεχνολογία blockchain, την ασφάλεια και την ανάλυση αγοράς.",
    "progress": "Η πρόοδός σου",
    "completedCount": "Ολοκληρωμένα μαθήματα",
    "all": "Όλα τα μαθήματα",
    "basics": "Βασικά",
    "technology": "Τεχνολογία",
    "security": "Ασφάλεια",
    "analytics": "Αναλύσεις",
    "back": "← Όλα τα μαθήματα",
    "library": "Βιβλιοθήκη γνώσεων",
    "choose": "Επίλεξε ένα μάθημα και μάθε με τον δικό σου ρυθμό.",
    "lessons": "μαθήματα",
    "completed": "✓ Ολοκληρώθηκε",
    "repeat": "Επανάληψη μαθήματος",
    "start": "Ξεκίνα τη μάθηση",
    "markDone": "Σήμανση ως ολοκληρωμένο",
    "done": "✓ Το μάθημα ολοκληρώθηκε",
    "disclaimer": "Το εκπαιδευτικό υλικό παρέχεται μόνο για ενημερωτικούς σκοπούς και δεν αποτελεί επενδυτική συμβουλή.",
    "beginner": "Αρχάριος",
    "intermediate": "Μεσαίο επίπεδο",
    "advanced": "Προχωρημένο",
    "minutes": "λεπτά",
    "items": [
      {
        "title": "Τι είναι το κρυπτονόμισμα",
        "description": "Ανακάλυψε τα ψηφιακά περιουσιακά στοιχεία και πώς λειτουργούν.",
        "content": [
          "Το κρυπτονόμισμα είναι ένα ψηφιακό περιουσιακό στοιχείο που μπορεί να μεταφερθεί μεταξύ χρηστών μέσω εξειδικευμένων δικτύων.",
          "Σε αντίθεση με τα παραδοσιακά χρήματα, πολλά κρυπτονομίσματα λειτουργούν χωρίς κεντρικό εκδότη.",
          "Οι τιμές των κρυπτονομισμάτων μπορεί να μεταβάλλονται σημαντικά. Κατανόησε τους κινδύνους πριν λάβεις οικονομικές αποφάσεις."
        ]
      },
      {
        "title": "Πώς λειτουργεί το Bitcoin",
        "description": "Γνώρισε το πρώτο και πιο γνωστό κρυπτονόμισμα.",
        "content": [
          "Το Bitcoin είναι ένα αποκεντρωμένο δίκτυο πληρωμών και ψηφιακό περιουσιακό στοιχείο.",
          "Οι συναλλαγές καταγράφονται σε ένα δημόσιο αρχείο που ονομάζεται blockchain.",
          "Τα νέα μπλοκ δημιουργούνται με τον μηχανισμό Proof of Work."
        ]
      },
      {
        "title": "Τι είναι το blockchain",
        "description": "Κατανόησε πώς λειτουργεί η τεχνολογία κατανεμημένου καθολικού.",
        "content": [
          "Ένα blockchain είναι μια ακολουθία συνδεδεμένων μπλοκ δεδομένων.",
          "Αντίγραφα του καθολικού μπορούν να αποθηκεύονται από πολλούς συμμετέχοντες στο δίκτυο.",
          "Οι κρυπτογραφικοί μηχανισμοί βοηθούν στην επαλήθευση της ακεραιότητας των εγγραφών."
        ]
      },
      {
        "title": "Πορτοφόλια crypto",
        "description": "Μάθε τη διαφορά ανάμεσα σε hot και cold πορτοφόλια.",
        "content": [
          "Ένα πορτοφόλι crypto διαχειρίζεται τα κλειδιά που παρέχουν πρόσβαση σε περιουσιακά στοιχεία blockchain.",
          "Τα hot πορτοφόλια συνδέονται στο διαδίκτυο· τα cold πορτοφόλια διατηρούν τα κλειδιά εκτός σύνδεσης.",
          "Μη μοιράζεσαι ποτέ τη φράση seed ή τα ιδιωτικά κλειδιά σου."
        ]
      },
      {
        "title": "Πώς να διαβάζεις γραφήματα",
        "description": "Μάθε για τις τιμές, τον όγκο και τις κινήσεις της αγοράς.",
        "content": [
          "Ένα γράφημα δείχνει την κίνηση της τιμής ενός περιουσιακού στοιχείου σε επιλεγμένη περίοδο.",
          "Ο όγκος συναλλαγών βοηθά στη μέτρηση της δραστηριότητας της αγοράς.",
          "Οι προηγούμενες κινήσεις τιμών δεν εγγυώνται μελλοντικά αποτελέσματα."
        ]
      },
      {
        "title": "Πώς να αναγνωρίζεις απάτες",
        "description": "Μάθε για τις συνηθισμένες απάτες στον χώρο των crypto.",
        "content": [
          "Να είσαι προσεκτικός με υποσχέσεις για εγγυημένες υψηλές αποδόσεις.",
          "Έλεγχε τις διευθύνσεις ιστοτόπων και μη βάζεις ποτέ τη φράση seed σε άγνωστες σελίδες.",
          "Μην εμπιστεύεσαι αγνώστους που σε πιέζουν να μεταφέρεις χρήματα επειγόντως."
        ]
      },
      {
        "title": "Θεμελιώδης ανάλυση",
        "description": "Εξερεύνησε βασικούς δείκτες για την αξιολόγηση έργων crypto.",
        "content": [
          "Η θεμελιώδης ανάλυση εξετάζει την τεχνολογία, την ομάδα, τις χρήσεις και τα οικονομικά ενός έργου.",
          "Χρήσιμοι παράγοντες είναι η κεφαλαιοποίηση αγοράς, η προσφορά token, η δραστηριότητα δικτύου και οι ανταγωνιστές.",
          "Κανένας μεμονωμένος δείκτης δεν μπορεί να εγγυηθεί την επιτυχία ενός έργου."
        ]
      },
      {
        "title": "Έξυπνα συμβόλαια",
        "description": "Κατανόησε πώς εκτελούνται προγράμματα σε blockchain.",
        "content": [
          "Ένα έξυπνο συμβόλαιο είναι ένα πρόγραμμα που εκτελείται σε δίκτυο blockchain.",
          "Τα έξυπνα συμβόλαια χρησιμοποιούνται σε DeFi, NFT και άλλες εφαρμογές.",
          "Τα σφάλματα στον κώδικα έξυπνων συμβολαίων μπορεί να οδηγήσουν σε απώλεια χρημάτων."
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
  sk: {
    eyebrow: "VZDELÁVACIE CENTRUM COINPILOT",
    title: "Krypto akadémia",
    subtitle: "Spoznajte kryptomeny, technológiu blockchain, bezpečnosť a analýzu trhu.",
    progress: "Váš pokrok",
    completedCount: "Dokončené lekcie",
    all: "Všetky lekcie",
    basics: "Základy",
    technology: "Technológia",
    security: "Bezpečnosť",
    analytics: "Analytika",
    back: "← Všetky lekcie",
    library: "Knižnica vedomostí",
    choose: "Vyberte si lekciu a učte sa vlastným tempom.",
    lessons: "lekcií",
    completed: "✓ Dokončené",
    repeat: "Zopakovať lekciu",
    start: "Začať sa učiť",
    markDone: "Označiť ako dokončenú",
    done: "✓ Lekcia dokončená",
    disclaimer: "Vzdelávacie materiály slúžia iba na informačné účely a nepredstavujú investičné odporúčanie.",
    beginner: "Začiatočník",
    intermediate: "Mierne pokročilý",
    advanced: "Pokročilý",
    minutes: "minút",
    items: [
      {
        "title": "Čo je kryptomena",
        "description": "Spoznajte digitálne aktíva a spôsob ich fungovania.",
        "content": [
          "Kryptomena je digitálne aktívum, ktoré možno prevádzať medzi používateľmi prostredníctvom špecializovaných sietí.",
          "Na rozdiel od tradičných peňazí funguje mnoho kryptomien bez jediného centrálneho emitenta.",
          "Ceny kryptomien sa môžu výrazne meniť. Pred finančnými rozhodnutiami pochopte súvisiace riziká."
        ]
      },
      {
        "title": "Ako funguje Bitcoin",
        "description": "Spoznajte prvú a najznámejšiu kryptomenu.",
        "content": [
          "Bitcoin je decentralizovaná platobná sieť a digitálne aktívum.",
          "Transakcie sa zaznamenávajú do verejného registra nazývaného blockchain.",
          "Nové bloky vznikajú pomocou mechanizmu Proof of Work."
        ]
      },
      {
        "title": "Čo je blockchain",
        "description": "Zistite, ako funguje technológia distribuovanej účtovnej knihy.",
        "content": [
          "Blockchain je postupnosť navzájom prepojených dátových blokov.",
          "Kópie registra môžu uchovávať mnohí účastníci siete.",
          "Kryptografické mechanizmy pomáhajú overovať integritu záznamov."
        ]
      },
      {
        "title": "Kryptomenové peňaženky",
        "description": "Spoznajte rozdiel medzi hot a cold peňaženkami.",
        "content": [
          "Kryptomenová peňaženka spravuje kľúče, ktoré umožňujú prístup k aktívam na blockchaine.",
          "Hot peňaženky sú pripojené na internet, cold peňaženky uchovávajú kľúče offline.",
          "Nikdy nikomu neposkytujte obnovovaciu frázu ani súkromné kľúče."
        ]
      },
      {
        "title": "Ako čítať grafy",
        "description": "Spoznajte cenu, objem a pohyby trhu.",
        "content": [
          "Graf zobrazuje zmenu ceny aktíva vo vybranom období.",
          "Objem obchodovania pomáha merať aktivitu trhu.",
          "Minulé pohyby cien nezaručujú budúce výsledky."
        ]
      },
      {
        "title": "Ako rozpoznať podvody",
        "description": "Spoznajte bežné podvody v kryptomenovom odvetví.",
        "content": [
          "Buďte opatrní pri sľuboch zaručených vysokých výnosov.",
          "Kontrolujte adresy webových stránok a nikdy nezadávajte obnovovaciu frázu na neznámych stránkach.",
          "Nedôverujte cudzím ľuďom, ktorí vás naliehavo nútia previesť prostriedky."
        ]
      },
      {
        "title": "Fundamentálna analýza",
        "description": "Spoznajte kľúčové ukazovatele na hodnotenie kryptomenových projektov.",
        "content": [
          "Fundamentálna analýza zohľadňuje technológiu projektu, tím, využitie a ekonomiku.",
          "Medzi užitočné faktory patria trhová kapitalizácia, ponuka tokenov, aktivita siete a konkurencia.",
          "Žiadny jednotlivý ukazovateľ nedokáže zaručiť úspech projektu."
        ]
      },
      {
        "title": "Inteligentné kontrakty",
        "description": "Zistite, ako programy fungujú v blockchaine.",
        "content": [
          "Inteligentný kontrakt je program, ktorý funguje v blockchainovej sieti.",
          "Inteligentné kontrakty sa používajú v DeFi, NFT a ďalších aplikáciách.",
          "Chyby v kóde inteligentného kontraktu môžu viesť k strate prostriedkov."
        ]
      }
    ]
  },
  hu: {
    eyebrow: "COINPILOT OKTATÁSI KÖZPONT",
    title: "Kriptoakadémia",
    subtitle: "Ismerd meg a kriptovalutákat, a blokklánc-technológiát, a biztonságot és a piacelemzést.",
    progress: "Haladásod",
    completedCount: "Befejezett leckék",
    all: "Összes lecke",
    basics: "Alapok",
    technology: "Technológia",
    security: "Biztonság",
    analytics: "Elemzés",
    back: "← Összes lecke",
    library: "Tudástár",
    choose: "Válassz egy leckét, és tanulj a saját tempódban.",
    lessons: "lecke",
    completed: "✓ Befejezve",
    repeat: "Lecke ismétlése",
    start: "Tanulás megkezdése",
    markDone: "Megjelölés befejezettként",
    done: "✓ Lecke befejezve",
    disclaimer: "Az oktatási anyagok kizárólag tájékoztató jellegűek, és nem minősülnek befektetési tanácsadásnak.",
    beginner: "Kezdő",
    intermediate: "Középhaladó",
    advanced: "Haladó",
    minutes: "perc",
    items: [
      {
        "title": "Mi az a kriptovaluta?",
        "description": "Ismerd meg a digitális eszközöket és működésüket.",
        "content": [
          "A kriptovaluta digitális eszköz, amely speciális hálózatokon keresztül továbbítható a felhasználók között.",
          "A hagyományos pénzzel ellentétben sok kriptovaluta egyetlen központi kibocsátó nélkül működik.",
          "A kriptovaluták ára jelentősen változhat. Pénzügyi döntés előtt értsd meg a kockázatokat."
        ]
      },
      {
        "title": "Hogyan működik a Bitcoin?",
        "description": "Ismerd meg az első és legismertebb kriptovalutát.",
        "content": [
          "A Bitcoin decentralizált fizetési hálózat és digitális eszköz.",
          "A tranzakciókat egy blokkláncnak nevezett nyilvános főkönyv rögzíti.",
          "Az új blokkok a Proof of Work mechanizmussal jönnek létre."
        ]
      },
      {
        "title": "Mi az a blokklánc?",
        "description": "Értsd meg az elosztott főkönyvi technológia működését.",
        "content": [
          "A blokklánc egymáshoz kapcsolódó adatblokkok sorozata.",
          "A főkönyv másolatait a hálózat számos résztvevője tárolhatja.",
          "A kriptográfiai mechanizmusok segítenek ellenőrizni a rekordok sértetlenségét."
        ]
      },
      {
        "title": "Kriptotárcák",
        "description": "Ismerd meg a hot és cold tárcák közötti különbséget.",
        "content": [
          "A kriptotárca kezeli azokat a kulcsokat, amelyek hozzáférést biztosítanak a blokkláncon lévő eszközökhöz.",
          "A hot tárcák csatlakoznak az internethez, a cold tárcák offline tárolják a kulcsokat.",
          "Soha ne oszd meg senkivel a helyreállító kifejezést vagy a privát kulcsokat."
        ]
      },
      {
        "title": "Hogyan olvass grafikonokat?",
        "description": "Ismerd meg az árfolyamot, a forgalmat és a piaci mozgásokat.",
        "content": [
          "A grafikon egy eszköz árának változását mutatja a kiválasztott időszakban.",
          "A kereskedési volumen segít mérni a piaci aktivitást.",
          "A korábbi ármozgások nem garantálják a jövőbeli eredményeket."
        ]
      },
      {
        "title": "Hogyan ismerd fel a csalásokat?",
        "description": "Ismerd meg a kriptoipar gyakori csalási módszereit.",
        "content": [
          "Légy óvatos a garantált, magas hozamot ígérő ajánlatokkal.",
          "Ellenőrizd a webcímeket, és soha ne add meg a helyreállító kifejezésedet ismeretlen oldalakon.",
          "Ne bízz azokban az idegenekben, akik sürgős pénzátutalásra próbálnak rávenni."
        ]
      },
      {
        "title": "Fundamentális elemzés",
        "description": "Ismerd meg a kriptoprojektek értékelésének fő mutatóit.",
        "content": [
          "A fundamentális elemzés figyelembe veszi a projekt technológiáját, csapatát, felhasználási területeit és gazdasági modelljét.",
          "Hasznos tényező a piaci kapitalizáció, a tokenkínálat, a hálózati aktivitás és a versenytársak.",
          "Egyetlen mutató sem garantálhatja egy projekt sikerét."
        ]
      },
      {
        "title": "Okosszerződések",
        "description": "Értsd meg, hogyan futnak programok a blokkláncokon.",
        "content": [
          "Az okosszerződés egy blokklánchálózaton futó program.",
          "Az okosszerződéseket a DeFi, az NFT-k és más alkalmazások használják.",
          "Az okosszerződés kódjának hibái pénzeszközök elvesztéséhez vezethetnek."
        ]
      }
    ]
  },
  hr: {
    eyebrow: "COINPILOT CENTAR ZA UČENJE",
    title: "Kripto akademija",
    subtitle: "Upoznajte kriptovalute, blockchain tehnologiju, sigurnost i analizu tržišta.",
    progress: "Vaš napredak",
    completedCount: "Dovršene lekcije",
    all: "Sve lekcije",
    basics: "Osnove",
    technology: "Tehnologija",
    security: "Sigurnost",
    analytics: "Analitika",
    back: "← Sve lekcije",
    library: "Knjižnica znanja",
    choose: "Odaberite lekciju i učite vlastitim tempom.",
    lessons: "lekcija",
    completed: "✓ Dovršeno",
    repeat: "Ponovi lekciju",
    start: "Započni učenje",
    markDone: "Označi kao dovršeno",
    done: "✓ Lekcija dovršena",
    disclaimer: "Obrazovni materijali služe isključivo u informativne svrhe i ne predstavljaju investicijski savjet.",
    beginner: "Početnik",
    intermediate: "Srednja razina",
    advanced: "Napredni",
    minutes: "minuta",
    items: [
      {
        "title": "Što je kriptovaluta?",
        "description": "Upoznajte digitalnu imovinu i način na koji funkcionira.",
        "content": [
          "Kriptovaluta je digitalna imovina koja se može prenositi među korisnicima putem posebnih mreža.",
          "Za razliku od tradicionalnog novca, mnoge kriptovalute funkcioniraju bez jednog središnjeg izdavatelja.",
          "Cijene kriptovaluta mogu se znatno mijenjati. Prije financijskih odluka razumijte povezane rizike."
        ]
      },
      {
        "title": "Kako funkcionira Bitcoin?",
        "description": "Upoznajte prvu i najpoznatiju kriptovalutu.",
        "content": [
          "Bitcoin je decentralizirana platna mreža i digitalna imovina.",
          "Transakcije se bilježe u javnom registru koji se naziva blockchain.",
          "Novi blokovi nastaju pomoću mehanizma Proof of Work."
        ]
      },
      {
        "title": "Što je blockchain?",
        "description": "Saznajte kako funkcionira tehnologija distribuirane knjige.",
        "content": [
          "Blockchain je niz međusobno povezanih blokova podataka.",
          "Kopije registra mogu pohranjivati brojni sudionici mreže.",
          "Kriptografski mehanizmi pomažu provjeriti cjelovitost zapisa."
        ]
      },
      {
        "title": "Kripto novčanici",
        "description": "Saznajte razliku između hot i cold novčanika.",
        "content": [
          "Kripto novčanik upravlja ključevima koji omogućuju pristup imovini na blockchainu.",
          "Hot novčanici povezani su s internetom, a cold novčanici čuvaju ključeve izvan mreže.",
          "Nikada nikome ne otkrivajte frazu za oporavak ni privatne ključeve."
        ]
      },
      {
        "title": "Kako čitati grafikone",
        "description": "Upoznajte cijenu, volumen i kretanja tržišta.",
        "content": [
          "Grafikon prikazuje promjenu cijene imovine tijekom odabranog razdoblja.",
          "Opseg trgovanja pomaže mjeriti aktivnost tržišta.",
          "Povijesna kretanja cijena ne jamče buduće rezultate."
        ]
      },
      {
        "title": "Kako prepoznati prijevare",
        "description": "Upoznajte česte prijevare u kriptoindustriji.",
        "content": [
          "Budite oprezni s obećanjima zajamčene visoke zarade.",
          "Provjeravajte web-adrese i nikada ne unosite frazu za oporavak na nepoznatim stranicama.",
          "Ne vjerujte nepoznatim osobama koje vas požuruju na prijenos sredstava."
        ]
      },
      {
        "title": "Fundamentalna analiza",
        "description": "Upoznajte ključne pokazatelje za procjenu kripto projekata.",
        "content": [
          "Fundamentalna analiza uzima u obzir tehnologiju projekta, tim, primjenu i ekonomiju.",
          "Korisni čimbenici uključuju tržišnu kapitalizaciju, ponudu tokena, aktivnost mreže i konkurenciju.",
          "Nijedan pojedinačni pokazatelj ne može jamčiti uspjeh projekta."
        ]
      },
      {
        "title": "Pametni ugovori",
        "description": "Saznajte kako programi rade na blockchain mrežama.",
        "content": [
          "Pametni ugovor je program koji se izvršava na blockchain mreži.",
          "Pametni ugovori koriste se u DeFi-ju, NFT-ovima i drugim aplikacijama.",
          "Pogreške u kodu pametnog ugovora mogu dovesti do gubitka sredstava."
        ]
      }
    ]
  },
  sl: {
    eyebrow: "COINPILOT IZOBRAŽEVALNI CENTER",
    title: "Kripto akademija",
    subtitle: "Spoznajte kriptovalute, tehnologijo blockchain, varnost in analizo trga.",
    progress: "Vaš napredek",
    completedCount: "Dokončane lekcije",
    all: "Vse lekcije",
    basics: "Osnove",
    technology: "Tehnologija",
    security: "Varnost",
    analytics: "Analitika",
    back: "← Vse lekcije",
    library: "Knjižnica znanja",
    choose: "Izberite lekcijo in se učite v svojem tempu.",
    lessons: "lekcij",
    completed: "✓ Dokončano",
    repeat: "Ponovi lekcijo",
    start: "Začni učenje",
    markDone: "Označi kot dokončano",
    done: "✓ Lekcija dokončana",
    disclaimer: "Izobraževalna gradiva so namenjena izključno informiranju in ne predstavljajo naložbenega nasveta.",
    beginner: "Začetnik",
    intermediate: "Srednje napredni",
    advanced: "Napredni",
    minutes: "minut",
    items: [
      {
        "title": "Kaj je kriptovaluta?",
        "description": "Spoznajte digitalna sredstva in njihovo delovanje.",
        "content": [
          "Kriptovaluta je digitalno sredstvo, ki ga je mogoče prenašati med uporabniki prek posebnih omrežij.",
          "Za razliko od običajnega denarja številne kriptovalute delujejo brez enega osrednjega izdajatelja.",
          "Cene kriptovalut se lahko precej spreminjajo. Pred finančnimi odločitvami spoznajte povezana tveganja."
        ]
      },
      {
        "title": "Kako deluje Bitcoin?",
        "description": "Spoznajte prvo in najbolj znano kriptovaluto.",
        "content": [
          "Bitcoin je decentralizirano plačilno omrežje in digitalno sredstvo.",
          "Transakcije se zapisujejo v javno evidenco, imenovano blockchain.",
          "Novi bloki nastajajo z mehanizmom Proof of Work."
        ]
      },
      {
        "title": "Kaj je blockchain?",
        "description": "Spoznajte delovanje tehnologije porazdeljene knjige.",
        "content": [
          "Blockchain je zaporedje med seboj povezanih podatkovnih blokov.",
          "Kopije evidence lahko hranijo številni udeleženci omrežja.",
          "Kriptografski mehanizmi pomagajo preverjati celovitost zapisov."
        ]
      },
      {
        "title": "Kripto denarnice",
        "description": "Spoznajte razliko med vročimi in hladnimi denarnicami.",
        "content": [
          "Kripto denarnica upravlja ključe, ki omogočajo dostop do sredstev v blockchainu.",
          "Vroče denarnice so povezane z internetom, hladne pa hranijo ključe brez povezave.",
          "Nikoli nikomur ne razkrijte obnovitvene fraze ali zasebnih ključev."
        ]
      },
      {
        "title": "Kako brati grafe",
        "description": "Spoznajte ceno, obseg in gibanje trga.",
        "content": [
          "Graf prikazuje spremembo cene sredstva v izbranem obdobju.",
          "Obseg trgovanja pomaga meriti dejavnost trga.",
          "Pretekla gibanja cen ne zagotavljajo prihodnjih rezultatov."
        ]
      },
      {
        "title": "Kako prepoznati prevare",
        "description": "Spoznajte pogoste prevare v kriptoindustriji.",
        "content": [
          "Bodite previdni pri obljubah zagotovljenih visokih donosov.",
          "Preverjajte spletne naslove in nikoli ne vnašajte obnovitvene fraze na neznanih straneh.",
          "Ne zaupajte neznancem, ki vas silijo v nujen prenos sredstev."
        ]
      },
      {
        "title": "Fundamentalna analiza",
        "description": "Spoznajte ključne kazalnike za ocenjevanje kripto projektov.",
        "content": [
          "Fundamentalna analiza upošteva tehnologijo projekta, ekipo, primere uporabe in ekonomiko.",
          "Koristni dejavniki vključujejo tržno kapitalizacijo, ponudbo žetonov, dejavnost omrežja in konkurenco.",
          "Noben posamezen kazalnik ne more zagotoviti uspeha projekta."
        ]
      },
      {
        "title": "Pametne pogodbe",
        "description": "Spoznajte, kako programi delujejo v omrežjih blockchain.",
        "content": [
          "Pametna pogodba je program, ki deluje v omrežju blockchain.",
          "Pametne pogodbe se uporabljajo v DeFi, NFT in drugih aplikacijah.",
          "Napake v kodi pametne pogodbe lahko povzročijo izgubo sredstev."
        ]
      }
    ]
  },
  bg: {
    eyebrow: "ОБРАЗОВАТЕЛЕН ЦЕНТЪР COINPILOT",
    title: "Крипто академия",
    subtitle: "Научете за криптовалутите, блокчейн технологията, сигурността и пазарния анализ.",
    progress: "Вашият напредък",
    completedCount: "Завършени уроци",
    all: "Всички уроци",
    basics: "Основи",
    technology: "Технология",
    security: "Сигурност",
    analytics: "Анализи",
    back: "← Всички уроци",
    library: "Библиотека със знания",
    choose: "Изберете урок и учете със собствено темпо.",
    lessons: "урока",
    completed: "✓ Завършено",
    repeat: "Повторете урока",
    start: "Започнете обучението",
    markDone: "Отбележете като завършен",
    done: "✓ Урокът е завършен",
    disclaimer: "Образователните материали са само с информационна цел и не представляват инвестиционен съвет.",
    beginner: "Начинаещ",
    intermediate: "Средно напреднал",
    advanced: "Напреднал",
    minutes: "минути",
    items: [
      {
        "title": "Какво е криптовалута?",
        "description": "Запознайте се с дигиталните активи и начина им на работа.",
        "content": [
          "Криптовалутата е дигитален актив, който може да се прехвърля между потребители чрез специализирани мрежи.",
          "За разлика от традиционните пари много криптовалути работят без единен централен емитент.",
          "Цените на криптовалутите могат да се променят значително. Разберете рисковете преди финансови решения."
        ]
      },
      {
        "title": "Как работи Bitcoin?",
        "description": "Запознайте се с първата и най-известна криптовалута.",
        "content": [
          "Bitcoin е децентрализирана платежна мрежа и дигитален актив.",
          "Транзакциите се записват в публичен регистър, наречен блокчейн.",
          "Новите блокове се създават чрез механизма Proof of Work."
        ]
      },
      {
        "title": "Какво е блокчейн?",
        "description": "Разберете как работи технологията на разпределения регистър.",
        "content": [
          "Блокчейнът е последователност от свързани помежду си блокове с данни.",
          "Копия от регистъра могат да се съхраняват от много участници в мрежата.",
          "Криптографските механизми помагат да се проверява целостта на записите."
        ]
      },
      {
        "title": "Крипто портфейли",
        "description": "Научете разликата между hot и cold портфейлите.",
        "content": [
          "Крипто портфейлът управлява ключовете, които осигуряват достъп до активите в блокчейна.",
          "Hot портфейлите са свързани с интернет, а cold портфейлите съхраняват ключовете офлайн.",
          "Никога не споделяйте с никого фразата за възстановяване или частните ключове."
        ]
      },
      {
        "title": "Как да четем графики",
        "description": "Научете за цената, обема и движенията на пазара.",
        "content": [
          "Графиката показва движението на цената на даден актив за избран период.",
          "Обемът на търговията помага да се измери пазарната активност.",
          "Миналите движения на цените не гарантират бъдещи резултати."
        ]
      },
      {
        "title": "Как да разпознаваме измами",
        "description": "Научете за често срещаните измами в криптоиндустрията.",
        "content": [
          "Бъдете внимателни към обещания за гарантирана висока доходност.",
          "Проверявайте адресите на уебсайтовете и никога не въвеждайте фразата си за възстановяване в непознати страници.",
          "Не се доверявайте на непознати, които ви притискат да прехвърлите средства спешно."
        ]
      },
      {
        "title": "Фундаментален анализ",
        "description": "Научете основните показатели за оценка на криптопроекти.",
        "content": [
          "Фундаменталният анализ разглежда технологията, екипа, приложенията и икономиката на проекта.",
          "Полезни фактори са пазарната капитализация, предлагането на токени, активността на мрежата и конкуренцията.",
          "Нито един отделен показател не може да гарантира успеха на даден проект."
        ]
      },
      {
        "title": "Интелигентни договори",
        "description": "Разберете как програмите работят в блокчейн мрежите.",
        "content": [
          "Интелигентният договор е програма, която работи в блокчейн мрежа.",
          "Интелигентните договори се използват в DeFi, NFT и други приложения.",
          "Грешки в кода на интелигентен договор могат да доведат до загуба на средства."
        ]
      }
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
