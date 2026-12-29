import { useState } from 'react'
import { supabase } from './lib/supabase'
import './Settings.css'

const settingsTranslations = {
  pl: {
    label: "TWOJE KONTO",
    title: "Ustawienia konta",
    subtitle: "Zarządzaj profilem i bezpieczeństwem.",
    profile: "Profil",
    email: "E-mail konta",
    notAuthorized: "Niezalogowany",
    accountStatus: "Status konta",
    active: "Aktywny",
    guest: "Gość",
    security: "Bezpieczeństwo",
    securityDescription: "Używaj silnego hasła i nigdy nie udostępniaj go innym.",
    newPassword: "Nowe hasło",
    repeatPassword: "Powtórz nowe hasło",
    passwordPlaceholder: "Co najmniej 8 znaków",
    repeatPlaceholder: "Powtórz hasło",
    saving: "Zapisywanie...",
    changePassword: "Zmień hasło",
    loginRequired: "Zaloguj się, aby zarządzać bezpieczeństwem.",
    passwordShort: "Hasło musi mieć co najmniej 8 znaków.",
    passwordMismatch: "Hasła nie są zgodne.",
    passwordChanged: "Hasło zostało zmienione.",
    passwordError: "Nie udało się zmienić hasła.",
    dataProtection: "Ochrona danych",
    authorization: "Uwierzytelnianie",
    userData: "Dane użytkownika",
    rls: "Chronione zasadami dostępu RLS",
    note: "CoinPilot udostępnia informacje i narzędzia analityczne. Platforma nie przechowuje kryptowalut, nie przyjmuje depozytów ani nie realizuje transakcji.",
    logoutTitle: "Wylogowanie z konta",
    logoutDescription: "Zakończ bieżącą sesję na tym urządzeniu.",
    logout: "Wyloguj się"
  },
  cs: {
    label: "VÁŠ ÚČET",
    title: "Nastavení účtu",
    subtitle: "Spravujte svůj profil a zabezpečení.",
    profile: "Profil",
    email: "E-mail účtu",
    notAuthorized: "Nejste přihlášeni",
    accountStatus: "Stav účtu",
    active: "Aktivní",
    guest: "Host",
    security: "Zabezpečení",
    securityDescription: "Používejte silné heslo a nikdy ho nesdělujte ostatním.",
    newPassword: "Nové heslo",
    repeatPassword: "Zopakujte nové heslo",
    passwordPlaceholder: "Alespoň 8 znaků",
    repeatPlaceholder: "Zopakujte heslo",
    saving: "Ukládání...",
    changePassword: "Změnit heslo",
    loginRequired: "Pro správu zabezpečení se přihlaste.",
    passwordShort: "Heslo musí obsahovat alespoň 8 znaků.",
    passwordMismatch: "Hesla se neshodují.",
    passwordChanged: "Heslo bylo úspěšně změněno.",
    passwordError: "Heslo se nepodařilo změnit.",
    dataProtection: "Ochrana dat",
    authorization: "Ověření identity",
    userData: "Uživatelská data",
    rls: "Chráněno pravidly přístupu RLS",
    note: "CoinPilot poskytuje informační a analytické nástroje. Platforma neuchovává kryptoměny, nepřijímá vklady ani neprovádí obchodní transakce.",
    logoutTitle: "Odhlášení z účtu",
    logoutDescription: "Ukončete aktuální relaci na tomto zařízení.",
    logout: "Odhlásit se"
  },
  ro: {
    label: "CONTUL TĂU",
    title: "Setările contului",
    subtitle: "Gestionează-ți profilul și securitatea.",
    profile: "Profil",
    email: "E-mailul contului",
    notAuthorized: "Neautentificat",
    accountStatus: "Starea contului",
    active: "Activ",
    guest: "Oaspete",
    security: "Securitate",
    securityDescription: "Folosește o parolă puternică și nu o comunica altor persoane.",
    newPassword: "Parolă nouă",
    repeatPassword: "Repetă parola nouă",
    passwordPlaceholder: "Cel puțin 8 caractere",
    repeatPlaceholder: "Repetă parola",
    saving: "Se salvează...",
    changePassword: "Schimbă parola",
    loginRequired: "Autentifică-te pentru a gestiona securitatea.",
    passwordShort: "Parola trebuie să conțină cel puțin 8 caractere.",
    passwordMismatch: "Parolele nu coincid.",
    passwordChanged: "Parola a fost schimbată cu succes.",
    passwordError: "Parola nu a putut fi schimbată.",
    dataProtection: "Protecția datelor",
    authorization: "Autentificare",
    userData: "Datele utilizatorului",
    rls: "Protejate prin regulile de acces RLS",
    note: "CoinPilot oferă informații și instrumente de analiză. Platforma nu păstrează criptomonede, nu acceptă depozite și nu execută tranzacții.",
    logoutTitle: "Deconectarea contului",
    logoutDescription: "Încheie sesiunea curentă pe acest dispozitiv.",
    logout: "Deconectare"
  },

  ru: {
    label: 'ТВОЙ АККАУНТ',
    title: 'Настройки аккаунта',
    subtitle: 'Управляй своим профилем и безопасностью.',
    profile: 'Профиль',
    email: 'Email аккаунта',
    notAuthorized: 'Не авторизован',
    accountStatus: 'Статус аккаунта',
    active: 'Активен',
    guest: 'Гость',
    security: 'Безопасность',
    securityDescription: 'Используй надёжный пароль и не передавай его другим людям.',
    newPassword: 'Новый пароль',
    repeatPassword: 'Повтори новый пароль',
    passwordPlaceholder: 'Минимум 8 символов',
    repeatPlaceholder: 'Повтори пароль',
    saving: 'Сохраняем...',
    changePassword: 'Изменить пароль',
    loginRequired: 'Войди в аккаунт, чтобы управлять безопасностью.',
    passwordShort: 'Пароль должен содержать минимум 8 символов.',
    passwordMismatch: 'Пароли не совпадают.',
    passwordChanged: 'Пароль успешно изменён.',
    passwordError: 'Не удалось изменить пароль.',
    dataProtection: 'Защита данных',
    authorization: 'Авторизация',
    userData: 'Данные пользователя',
    rls: 'Защищены правилами доступа RLS',
    note: 'CoinPilot предоставляет информацию и инструменты аналитики. Платформа не хранит криптовалюту, не принимает депозиты и не выполняет торговые операции.',
    logoutTitle: 'Выход из аккаунта',
    logoutDescription: 'Заверши текущий сеанс на этом устройстве.',
    logout: 'Выйти'
  },
  it: {
    "label": "IL TUO ACCOUNT",
    "title": "Impostazioni account",
    "subtitle": "Gestisci il tuo profilo e la sicurezza.",
    "profile": "Profilo",
    "email": "Email dell'account",
    "notAuthorized": "Accesso non effettuato",
    "accountStatus": "Stato dell'account",
    "active": "Attivo",
    "guest": "Ospite",
    "security": "Sicurezza",
    "securityDescription": "Usa una password sicura e non condividerla mai con nessuno.",
    "newPassword": "Nuova password",
    "repeatPassword": "Ripeti la nuova password",
    "passwordPlaceholder": "Almeno 8 caratteri",
    "repeatPlaceholder": "Ripeti la password",
    "saving": "Salvataggio...",
    "changePassword": "Cambia password",
    "loginRequired": "Accedi per gestire la sicurezza.",
    "passwordShort": "La password deve contenere almeno 8 caratteri.",
    "passwordMismatch": "Le password non coincidono.",
    "passwordChanged": "Password modificata correttamente.",
    "passwordError": "Impossibile modificare la password.",
    "dataProtection": "Protezione dei dati",
    "authorization": "Autenticazione",
    "userData": "Dati utente",
    "rls": "Protetto da criteri di accesso RLS",
    "note": "CoinPilot offre strumenti informativi e analitici. La piattaforma non custodisce criptovalute, non accetta depositi e non esegue operazioni di trading.",
    "logoutTitle": "Esci",
    "logoutDescription": "Termina la sessione corrente su questo dispositivo.",
    "logout": "Esci"
  },
  nl: {
    "label": "JOUW ACCOUNT",
    "title": "Accountinstellingen",
    "subtitle": "Beheer je profiel en beveiliging.",
    "profile": "Profiel",
    "email": "Account-e-mail",
    "notAuthorized": "Niet aangemeld",
    "accountStatus": "Accountstatus",
    "active": "Actief",
    "guest": "Gast",
    "security": "Beveiliging",
    "securityDescription": "Gebruik een sterk wachtwoord en deel het nooit met anderen.",
    "newPassword": "Nieuw wachtwoord",
    "repeatPassword": "Herhaal nieuw wachtwoord",
    "passwordPlaceholder": "Minimaal 8 tekens",
    "repeatPlaceholder": "Herhaal wachtwoord",
    "saving": "Opslaan...",
    "changePassword": "Wachtwoord wijzigen",
    "loginRequired": "Meld je aan om je beveiliging te beheren.",
    "passwordShort": "Het wachtwoord moet minimaal 8 tekens bevatten.",
    "passwordMismatch": "Wachtwoorden komen niet overeen.",
    "passwordChanged": "Wachtwoord succesvol gewijzigd.",
    "passwordError": "Wachtwoord wijzigen is niet gelukt.",
    "dataProtection": "Gegevensbescherming",
    "authorization": "Authenticatie",
    "userData": "Gebruikersgegevens",
    "rls": "Beschermd door RLS-toegangsbeleid",
    "note": "CoinPilot biedt informatie- en analysetools. Het platform bewaart geen cryptovaluta, accepteert geen stortingen en voert geen transacties uit.",
    "logoutTitle": "Afmelden",
    "logoutDescription": "Beëindig je huidige sessie op dit apparaat.",
    "logout": "Afmelden"
  },
  el: {
    "label": "Ο ΛΟΓΑΡΙΑΣΜΟΣ ΣΟΥ",
    "title": "Ρυθμίσεις λογαριασμού",
    "subtitle": "Διαχειρίσου το προφίλ και την ασφάλειά σου.",
    "profile": "Προφίλ",
    "email": "Email λογαριασμού",
    "notAuthorized": "Δεν έχεις συνδεθεί",
    "accountStatus": "Κατάσταση λογαριασμού",
    "active": "Ενεργός",
    "guest": "Επισκέπτης",
    "security": "Ασφάλεια",
    "securityDescription": "Χρησιμοποίησε ισχυρό κωδικό και μην τον κοινοποιείς ποτέ.",
    "newPassword": "Νέος κωδικός",
    "repeatPassword": "Επανάληψη νέου κωδικού",
    "passwordPlaceholder": "Τουλάχιστον 8 χαρακτήρες",
    "repeatPlaceholder": "Επανάληψη κωδικού",
    "saving": "Αποθήκευση...",
    "changePassword": "Αλλαγή κωδικού",
    "loginRequired": "Συνδέσου για να διαχειριστείς την ασφάλειά σου.",
    "passwordShort": "Ο κωδικός πρέπει να περιέχει τουλάχιστον 8 χαρακτήρες.",
    "passwordMismatch": "Οι κωδικοί δεν ταιριάζουν.",
    "passwordChanged": "Ο κωδικός άλλαξε με επιτυχία.",
    "passwordError": "Δεν ήταν δυνατή η αλλαγή του κωδικού.",
    "dataProtection": "Προστασία δεδομένων",
    "authorization": "Έλεγχος ταυτότητας",
    "userData": "Δεδομένα χρήστη",
    "rls": "Προστατεύεται από πολιτικές πρόσβασης RLS",
    "note": "Το CoinPilot παρέχει ενημερωτικά και αναλυτικά εργαλεία. Η πλατφόρμα δεν φυλάσσει κρυπτονομίσματα, δεν δέχεται καταθέσεις και δεν εκτελεί συναλλαγές.",
    "logoutTitle": "Αποσύνδεση",
    "logoutDescription": "Τερμάτισε την τρέχουσα συνεδρία σε αυτήν τη συσκευή.",
    "logout": "Αποσύνδεση"
  },
  sv:     {
        label: "DITT KONTO",
        title: "Kontoinställningar",
        subtitle: "Hantera din profil och säkerhet.",
        profile: "Profil",
        email: "Kontots e-postadress",
        notAuthorized: "Inte inloggad",
        accountStatus: "Kontostatus",
        active: "Aktiv",
        guest: "Gäst",
        security: "Säkerhet",
        securityDescription: "Använd ett starkt lösenord och dela det aldrig med andra.",
        newPassword: "Nytt lösenord",
        repeatPassword: "Upprepa nytt lösenord",
        passwordPlaceholder: "Minst 8 tecken",
        repeatPlaceholder: "Upprepa lösenordet",
        saving: "Sparar...",
        changePassword: "Ändra lösenord",
        loginRequired: "Logga in för att hantera säkerheten.",
        passwordShort: "Lösenordet måste innehålla minst 8 tecken.",
        passwordMismatch: "Lösenorden stämmer inte överens.",
        passwordChanged: "Lösenordet har ändrats.",
        passwordError: "Det gick inte att ändra lösenordet.",
        dataProtection: "Dataskydd",
        authorization: "Autentisering",
        userData: "Användardata",
        rls: "Skyddad av RLS-åtkomstpolicyer",
        note: "CoinPilot tillhandahåller informations- och analysverktyg. Plattformen lagrar inte kryptovalutor, tar inte emot insättningar och genomför inga affärer.",
        logoutTitle: "Logga ut",
        logoutDescription: "Avsluta din aktuella session på den här enheten.",
        logout: "Logga ut"
    },
  da:     {
        label: "DIN KONTO",
        title: "Kontoindstillinger",
        subtitle: "Administrer din profil og sikkerhed.",
        profile: "Profil",
        email: "Konto-e-mail",
        notAuthorized: "Ikke logget ind",
        accountStatus: "Kontostatus",
        active: "Aktiv",
        guest: "Gæst",
        security: "Sikkerhed",
        securityDescription: "Brug en stærk adgangskode, og del den aldrig med andre.",
        newPassword: "Ny adgangskode",
        repeatPassword: "Gentag ny adgangskode",
        passwordPlaceholder: "Mindst 8 tegn",
        repeatPlaceholder: "Gentag adgangskoden",
        saving: "Gemmer...",
        changePassword: "Skift adgangskode",
        loginRequired: "Log ind for at administrere din sikkerhed.",
        passwordShort: "Adgangskoden skal indeholde mindst 8 tegn.",
        passwordMismatch: "Adgangskoderne stemmer ikke overens.",
        passwordChanged: "Adgangskoden er ændret.",
        passwordError: "Adgangskoden kunne ikke ændres.",
        dataProtection: "Databeskyttelse",
        authorization: "Godkendelse",
        userData: "Brugerdata",
        rls: "Beskyttet af RLS-adgangspolitikker",
        note: "CoinPilot leverer informations- og analyseværktøjer. Platformen opbevarer ikke kryptovaluta, modtager ikke indbetalinger og udfører ikke handler.",
        logoutTitle: "Log ud",
        logoutDescription: "Afslut din aktuelle session på denne enhed.",
        logout: "Log ud"
    },
  no:     {
        label: "KONTOEN DIN",
        title: "Kontoinnstillinger",
        subtitle: "Administrer profilen og sikkerheten din.",
        profile: "Profil",
        email: "E-post for kontoen",
        notAuthorized: "Ikke logget inn",
        accountStatus: "Kontostatus",
        active: "Aktiv",
        guest: "Gjest",
        security: "Sikkerhet",
        securityDescription: "Bruk et sterkt passord, og del det aldri med andre.",
        newPassword: "Nytt passord",
        repeatPassword: "Gjenta nytt passord",
        passwordPlaceholder: "Minst 8 tegn",
        repeatPlaceholder: "Gjenta passordet",
        saving: "Lagrer...",
        changePassword: "Endre passord",
        loginRequired: "Logg inn for å administrere sikkerheten.",
        passwordShort: "Passordet må inneholde minst 8 tegn.",
        passwordMismatch: "Passordene samsvarer ikke.",
        passwordChanged: "Passordet er endret.",
        passwordError: "Kunne ikke endre passordet.",
        dataProtection: "Databeskyttelse",
        authorization: "Autentisering",
        userData: "Brukerdata",
        rls: "Beskyttet av RLS-tilgangsregler",
        note: "CoinPilot tilbyr informasjons- og analyseverktøy. Plattformen lagrer ikke kryptovaluta, tar ikke imot innskudd og utfører ikke handler.",
        logoutTitle: "Logg ut",
        logoutDescription: "Avslutt den nåværende økten på denne enheten.",
        logout: "Logg ut"
    },
  fi:     {
        label: "TILISI",
        title: "Tilin asetukset",
        subtitle: "Hallitse profiiliasi ja tietoturvaa.",
        profile: "Profiili",
        email: "Tilin sähköposti",
        notAuthorized: "Et ole kirjautunut sisään",
        accountStatus: "Tilin tila",
        active: "Aktiivinen",
        guest: "Vierailija",
        security: "Tietoturva",
        securityDescription: "Käytä vahvaa salasanaa äläkä koskaan jaa sitä muiden kanssa.",
        newPassword: "Uusi salasana",
        repeatPassword: "Toista uusi salasana",
        passwordPlaceholder: "Vähintään 8 merkkiä",
        repeatPlaceholder: "Toista salasana",
        saving: "Tallennetaan...",
        changePassword: "Vaihda salasana",
        loginRequired: "Kirjaudu sisään hallitaksesi tietoturvaa.",
        passwordShort: "Salasanassa on oltava vähintään 8 merkkiä.",
        passwordMismatch: "Salasanat eivät täsmää.",
        passwordChanged: "Salasana vaihdettiin onnistuneesti.",
        passwordError: "Salasanan vaihtaminen epäonnistui.",
        dataProtection: "Tietosuoja",
        authorization: "Tunnistautuminen",
        userData: "Käyttäjätiedot",
        rls: "Suojattu RLS-käyttöoikeuskäytännöillä",
        note: "CoinPilot tarjoaa tieto- ja analyysityökaluja. Alusta ei säilytä kryptovaluuttoja, vastaanota talletuksia eikä toteuta kauppoja.",
        logoutTitle: "Kirjaudu ulos",
        logoutDescription: "Päätä nykyinen istuntosi tällä laitteella.",
        logout: "Kirjaudu ulos"
    },
  et:     {
        label: "SINU KONTO",
        title: "Konto seaded",
        subtitle: "Halda oma profiili ja turvalisust.",
        profile: "Profiil",
        email: "Konto e-post",
        notAuthorized: "Pole sisse logitud",
        accountStatus: "Konto olek",
        active: "Aktiivne",
        guest: "Külaline",
        security: "Turvalisus",
        securityDescription: "Kasuta tugevat parooli ja ära jaga seda kunagi teistega.",
        newPassword: "Uus parool",
        repeatPassword: "Korda uut parooli",
        passwordPlaceholder: "Vähemalt 8 märki",
        repeatPlaceholder: "Korda parooli",
        saving: "Salvestamine...",
        changePassword: "Muuda parooli",
        loginRequired: "Turvalisuse haldamiseks logi sisse.",
        passwordShort: "Parool peab sisaldama vähemalt 8 märki.",
        passwordMismatch: "Paroolid ei ühti.",
        passwordChanged: "Parool on edukalt muudetud.",
        passwordError: "Parooli muutmine ebaõnnestus.",
        dataProtection: "Andmekaitse",
        authorization: "Autentimine",
        userData: "Kasutajaandmed",
        rls: "Kaitstud RLS-i juurdepääsureeglitega",
        note: "CoinPilot pakub teabe- ja analüüsitööriistu. Platvorm ei hoia krüptovaluutasid, ei võta vastu hoiuseid ega teosta tehinguid.",
        logoutTitle: "Logi välja",
        logoutDescription: "Lõpeta praegune seanss selles seadmes.",
        logout: "Logi välja"
    },
  lv:     {
        label: "TAVS KONTS",
        title: "Konta iestatījumi",
        subtitle: "Pārvaldi savu profilu un drošību.",
        profile: "Profils",
        email: "Konta e-pasts",
        notAuthorized: "Nav pieteicies",
        accountStatus: "Konta statuss",
        active: "Aktīvs",
        guest: "Viesis",
        security: "Drošība",
        securityDescription: "Izmanto drošu paroli un nekad nekopīgo to ar citiem.",
        newPassword: "Jauna parole",
        repeatPassword: "Atkārtot jauno paroli",
        passwordPlaceholder: "Vismaz 8 rakstzīmes",
        repeatPlaceholder: "Atkārto paroli",
        saving: "Saglabā...",
        changePassword: "Mainīt paroli",
        loginRequired: "Piesakies, lai pārvaldītu drošību.",
        passwordShort: "Parolei jāsatur vismaz 8 rakstzīmes.",
        passwordMismatch: "Paroles nesakrīt.",
        passwordChanged: "Parole ir veiksmīgi nomainīta.",
        passwordError: "Neizdevās nomainīt paroli.",
        dataProtection: "Datu aizsardzība",
        authorization: "Autentifikācija",
        userData: "Lietotāja dati",
        rls: "Aizsargāts ar RLS piekļuves politikām",
        note: "CoinPilot nodrošina informatīvus un analītiskus rīkus. Platforma neglabā kriptovalūtas, nepieņem noguldījumus un neveic darījumus.",
        logoutTitle: "Izrakstīties",
        logoutDescription: "Beigt pašreizējo sesiju šajā ierīcē.",
        logout: "Izrakstīties"
    },
  lt:     {
        label: "TAVO PASKYRA",
        title: "Paskyros nustatymai",
        subtitle: "Tvarkyk savo profilį ir saugumą.",
        profile: "Profilis",
        email: "Paskyros el. paštas",
        notAuthorized: "Neprisijungta",
        accountStatus: "Paskyros būsena",
        active: "Aktyvi",
        guest: "Svečias",
        security: "Saugumas",
        securityDescription: "Naudok stiprų slaptažodį ir niekada nesidalyk juo su kitais.",
        newPassword: "Naujas slaptažodis",
        repeatPassword: "Pakartok naują slaptažodį",
        passwordPlaceholder: "Mažiausiai 8 simboliai",
        repeatPlaceholder: "Pakartok slaptažodį",
        saving: "Išsaugoma...",
        changePassword: "Keisti slaptažodį",
        loginRequired: "Prisijunk, kad galėtum tvarkyti saugumą.",
        passwordShort: "Slaptažodį turi sudaryti bent 8 simboliai.",
        passwordMismatch: "Slaptažodžiai nesutampa.",
        passwordChanged: "Slaptažodis sėkmingai pakeistas.",
        passwordError: "Nepavyko pakeisti slaptažodžio.",
        dataProtection: "Duomenų apsauga",
        authorization: "Autentifikavimas",
        userData: "Naudotojo duomenys",
        rls: "Apsaugota RLS prieigos taisyklėmis",
        note: "CoinPilot teikia informacinius ir analitinius įrankius. Platforma nelaiko kriptovaliutų, nepriima indėlių ir nevykdo sandorių.",
        logoutTitle: "Atsijungti",
        logoutDescription: "Užbaik dabartinę sesiją šiame įrenginyje.",
        logout: "Atsijungti"
    },
  en: {
    label: 'YOUR ACCOUNT',
    title: 'Account settings',
    subtitle: 'Manage your profile and security.',
    profile: 'Profile',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Security',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'New password',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Change password',
    loginRequired: 'Sign in to manage your security.',
    passwordShort: 'Password must contain at least 8 characters.',
    passwordMismatch: 'Passwords do not match.',
    passwordChanged: 'Password changed successfully.',
    passwordError: 'Could not change password.',
    dataProtection: 'Data protection',
    authorization: 'Authentication',
    userData: 'User data',
    rls: 'Protected by RLS access policies',
    note: 'CoinPilot provides information and analytics tools. The platform does not store cryptocurrency, accept deposits or execute trades.',
    logoutTitle: 'Sign out',
    logoutDescription: 'End your current session on this device.',
    logout: 'Sign out'
  },
  sk: {
    label: 'VÁŠ ÚČET',
    title: 'Nastavenia účtu',
    subtitle: "Spravujte svoj profil a zabezpečenie.",
    profile: 'Profil',
    email: "E-mail účtu",
    notAuthorized: "Nie ste prihlásený",
    accountStatus: "Stav účtu",
    active: "Aktívny",
    guest: "Hosť",
    security: 'Zabezpečenie',
    securityDescription: "Používajte silné heslo a nikdy ho nikomu neposkytujte.",
    newPassword: 'Nové heslo',
    repeatPassword: "Zopakujte nové heslo",
    passwordPlaceholder: "Aspoň 8 znakov",
    repeatPlaceholder: "Zopakujte heslo",
    saving: "Ukladá sa...",
    changePassword: 'Zmeniť heslo',
    loginRequired: "Prihláste sa, aby ste mohli spravovať zabezpečenie.",
    passwordShort: "Heslo musí obsahovať aspoň 8 znakov.",
    passwordMismatch: "Heslá sa nezhodujú.",
    passwordChanged: "Heslo bolo úspešne zmenené.",
    passwordError: "Heslo sa nepodarilo zmeniť.",
    dataProtection: "Ochrana údajov",
    authorization: "Overenie totožnosti",
    userData: "Údaje používateľa",
    rls: "Chránené pravidlami prístupu RLS",
    note: "CoinPilot poskytuje informačné a analytické nástroje. Platforma neuchováva kryptomeny, neprijíma vklady ani nevykonáva obchody.",
    logoutTitle: 'Odhlásiť sa',
    logoutDescription: "Ukončite aktuálnu reláciu na tomto zariadení.",
    logout: 'Odhlásiť sa'
  },
  hu: {
    label: 'FIÓKOD',
    title: 'Fiókbeállítások',
    subtitle: "Kezeld a profilodat és a biztonsági beállításaidat.",
    profile: 'Profil',
    email: "Fiók e-mail-címe",
    notAuthorized: "Nincs bejelentkezve",
    accountStatus: "Fiók állapota",
    active: "Aktív",
    guest: "Vendég",
    security: 'Biztonság',
    securityDescription: "Használj erős jelszót, és soha ne oszd meg másokkal.",
    newPassword: 'Új jelszó',
    repeatPassword: "Új jelszó ismétlése",
    passwordPlaceholder: "Legalább 8 karakter",
    repeatPlaceholder: "Jelszó ismétlése",
    saving: "Mentés...",
    changePassword: 'Jelszó módosítása',
    loginRequired: "A biztonsági beállítások kezeléséhez jelentkezz be.",
    passwordShort: "A jelszónak legalább 8 karakterből kell állnia.",
    passwordMismatch: "A jelszavak nem egyeznek.",
    passwordChanged: "A jelszó sikeresen megváltozott.",
    passwordError: "A jelszót nem sikerült megváltoztatni.",
    dataProtection: "Adatvédelem",
    authorization: "Hitelesítés",
    userData: "Felhasználói adatok",
    rls: "RLS hozzáférési szabályokkal védve",
    note: "A CoinPilot tájékoztató és elemző eszközöket kínál. A platform nem tárol kriptovalutát, nem fogad betéteket és nem hajt végre kereskedéseket.",
    logoutTitle: 'Kijelentkezés',
    logoutDescription: "Zárd le az aktuális munkamenetet ezen az eszközön.",
    logout: 'Kijelentkezés'
  },
  hr: {
    label: 'VAŠ RAČUN',
    title: 'Postavke računa',
    subtitle: "Upravljajte svojim profilom i sigurnošću.",
    profile: 'Profil',
    email: "E-adresa računa",
    notAuthorized: "Niste prijavljeni",
    accountStatus: "Status računa",
    active: "Aktivan",
    guest: "Gost",
    security: 'Sigurnost',
    securityDescription: "Koristite snažnu lozinku i nikada je ne dijelite s drugima.",
    newPassword: 'Nova lozinka',
    repeatPassword: "Ponovite novu lozinku",
    passwordPlaceholder: "Najmanje 8 znakova",
    repeatPlaceholder: "Ponovite lozinku",
    saving: "Spremanje...",
    changePassword: 'Promijeni lozinku',
    loginRequired: "Prijavite se kako biste upravljali sigurnošću.",
    passwordShort: "Lozinka mora sadržavati najmanje 8 znakova.",
    passwordMismatch: "Lozinke se ne podudaraju.",
    passwordChanged: "Lozinka je uspješno promijenjena.",
    passwordError: "Lozinku nije bilo moguće promijeniti.",
    dataProtection: "Zaštita podataka",
    authorization: "Autentifikacija",
    userData: "Korisnički podaci",
    rls: "Zaštićeno pravilima pristupa RLS",
    note: "CoinPilot pruža informativne i analitičke alate. Platforma ne pohranjuje kriptovalute, ne prima depozite niti izvršava trgovanje.",
    logoutTitle: 'Odjava',
    logoutDescription: "Završite trenutačnu sesiju na ovom uređaju.",
    logout: 'Odjava'
  },
  sl: {
    label: 'VAŠ RAČUN',
    title: 'Nastavitve računa',
    subtitle: "Upravljajte svojim profilom in varnostjo.",
    profile: 'Profil',
    email: "E-pošta računa",
    notAuthorized: "Niste prijavljeni",
    accountStatus: "Stanje računa",
    active: "Aktiven",
    guest: "Gost",
    security: 'Varnost',
    securityDescription: "Uporabljajte močno geslo in ga nikoli ne delite z drugimi.",
    newPassword: 'Novo geslo',
    repeatPassword: "Ponovite novo geslo",
    passwordPlaceholder: "Najmanj 8 znakov",
    repeatPlaceholder: "Ponovite geslo",
    saving: "Shranjevanje...",
    changePassword: 'Spremeni geslo',
    loginRequired: "Za upravljanje varnosti se prijavite.",
    passwordShort: "Geslo mora vsebovati najmanj 8 znakov.",
    passwordMismatch: "Gesli se ne ujemata.",
    passwordChanged: "Geslo je bilo uspešno spremenjeno.",
    passwordError: "Gesla ni bilo mogoče spremeniti.",
    dataProtection: "Varstvo podatkov",
    authorization: "Preverjanje pristnosti",
    userData: "Uporabniški podatki",
    rls: "Zaščiteno s pravili dostopa RLS",
    note: "CoinPilot zagotavlja informacijska in analitična orodja. Platforma ne hrani kriptovalut, ne sprejema depozitov in ne izvaja trgovanja.",
    logoutTitle: 'Odjava',
    logoutDescription: "Končajte trenutno sejo v tej napravi.",
    logout: 'Odjava'
  },
  bg: {
    label: 'ВАШИЯТ АКАУНТ',
    title: 'Настройки на акаунта',
    subtitle: "Управлявайте профила и сигурността си.",
    profile: 'Профил',
    email: "Имейл на акаунта",
    notAuthorized: "Не сте влезли в профила си",
    accountStatus: "Състояние на акаунта",
    active: "Активен",
    guest: "Гост",
    security: 'Сигурност',
    securityDescription: "Използвайте силна парола и никога не я споделяйте с други хора.",
    newPassword: 'Нова парола',
    repeatPassword: "Повторете новата парола",
    passwordPlaceholder: "Поне 8 символа",
    repeatPlaceholder: "Повторете паролата",
    saving: "Запазване...",
    changePassword: 'Промяна на паролата',
    loginRequired: "Влезте в профила си, за да управлявате сигурността.",
    passwordShort: "Паролата трябва да съдържа поне 8 символа.",
    passwordMismatch: "Паролите не съвпадат.",
    passwordChanged: "Паролата е променена успешно.",
    passwordError: "Паролата не можа да бъде променена.",
    dataProtection: "Защита на данните",
    authorization: "Удостоверяване",
    userData: "Потребителски данни",
    rls: "Защитено с правила за достъп RLS",
    note: "CoinPilot предоставя информационни и аналитични инструменти. Платформата не съхранява криптовалути, не приема депозити и не извършва сделки.",
    logoutTitle: 'Изход',
    logoutDescription: "Приключете текущата си сесия на това устройство.",
    logout: 'Изход'
  },

  de: {
    label: 'DEIN KONTO',
    title: 'Kontoeinstellungen',
    subtitle: 'Verwalte dein Profil und deine Sicherheit.',
    profile: 'Profil',
    email: 'Konto-E-Mail',
    notAuthorized: 'Nicht angemeldet',
    accountStatus: 'Kontostatus',
    active: 'Aktiv',
    guest: 'Gast',
    security: 'Sicherheit',
    securityDescription: 'Verwende ein sicheres Passwort und gib es niemals weiter.',
    newPassword: 'Neues Passwort',
    repeatPassword: 'Neues Passwort wiederholen',
    passwordPlaceholder: 'Mindestens 8 Zeichen',
    repeatPlaceholder: 'Passwort wiederholen',
    saving: 'Wird gespeichert...',
    changePassword: 'Passwort ändern',
    loginRequired: 'Melde dich an, um deine Sicherheit zu verwalten.',
    passwordShort: 'Das Passwort muss mindestens 8 Zeichen enthalten.',
    passwordMismatch: 'Die Passwörter stimmen nicht überein.',
    passwordChanged: 'Passwort erfolgreich geändert.',
    passwordError: 'Das Passwort konnte nicht geändert werden.',
    dataProtection: 'Datensicherheit',
    authorization: 'Authentifizierung',
    userData: 'Benutzerdaten',
    rls: 'Durch RLS-Zugriffsregeln geschützt',
    note: 'CoinPilot bietet Informationen und Analysewerkzeuge. Die Plattform verwahrt keine Kryptowährungen, nimmt keine Einzahlungen an und führt keine Handelsgeschäfte aus.',
    logoutTitle: 'Vom Konto abmelden',
    logoutDescription: 'Beende deine aktuelle Sitzung auf diesem Gerät.',
    logout: 'Abmelden'
  },
  uk: {
    label: 'ТВІЙ ОБЛІКОВИЙ ЗАПИС',
    title: 'Налаштування облікового запису',
    subtitle: 'Керуй своїм профілем і безпекою.',
    profile: 'Профіль',
    email: 'Email облікового запису',
    notAuthorized: 'Не авторизований',
    accountStatus: 'Статус облікового запису',
    active: 'Активний',
    guest: 'Гість',
    security: 'Безпека',
    securityDescription: 'Використовуй надійний пароль і не передавай його іншим.',
    newPassword: 'Новий пароль',
    repeatPassword: 'Повтори новий пароль',
    passwordPlaceholder: 'Мінімум 8 символів',
    repeatPlaceholder: 'Повтори пароль',
    saving: 'Збереження...',
    changePassword: 'Змінити пароль',
    loginRequired: 'Увійди в обліковий запис, щоб керувати безпекою.',
    passwordShort: 'Пароль повинен містити щонайменше 8 символів.',
    passwordMismatch: 'Паролі не збігаються.',
    passwordChanged: 'Пароль успішно змінено.',
    passwordError: 'Не вдалося змінити пароль.',
    dataProtection: 'Захист даних',
    authorization: 'Авторизація',
    userData: 'Дані користувача',
    rls: 'Захищені правилами доступу RLS',
    note: 'CoinPilot надає інформацію та інструменти аналітики. Платформа не зберігає криптовалюту, не приймає депозити та не виконує торгові операції.',
    logoutTitle: 'Вихід з облікового запису',
    logoutDescription: 'Заверши поточний сеанс на цьому пристрої.',
    logout: 'Вийти'
  },
  es: {
    label: 'TU CUENTA',
    title: 'Configuración de la cuenta',
    subtitle: 'Gestiona tu perfil y tu seguridad.',
    profile: 'Perfil',
    email: 'Correo electrónico',
    notAuthorized: 'No has iniciado sesión',
    accountStatus: 'Estado de la cuenta',
    active: 'Activa',
    guest: 'Invitado',
    security: 'Seguridad',
    securityDescription: 'Utiliza una contraseña segura y no la compartas.',
    newPassword: 'Nueva contraseña',
    repeatPassword: 'Repite la nueva contraseña',
    passwordPlaceholder: 'Mínimo 8 caracteres',
    repeatPlaceholder: 'Repite la contraseña',
    saving: 'Guardando...',
    changePassword: 'Cambiar contraseña',
    loginRequired: 'Inicia sesión para gestionar tu seguridad.',
    passwordShort: 'La contraseña debe tener al menos 8 caracteres.',
    passwordMismatch: 'Las contraseñas no coinciden.',
    passwordChanged: 'Contraseña cambiada correctamente.',
    passwordError: 'No se pudo cambiar la contraseña.',
    dataProtection: 'Protección de datos',
    authorization: 'Autenticación',
    userData: 'Datos del usuario',
    rls: 'Protegidos por políticas de acceso RLS',
    note: 'CoinPilot ofrece información y herramientas de análisis. La plataforma no almacena criptomonedas, no acepta depósitos ni ejecuta operaciones comerciales.',
    logoutTitle: 'Cerrar sesión',
    logoutDescription: 'Finaliza tu sesión actual en este dispositivo.',
    logout: 'Salir'
  },
  fr: {
    label: 'TON COMPTE',
    title: 'Paramètres du compte',
    subtitle: 'Gère ton profil et ta sécurité.',
    profile: 'Profil',
    email: 'Adresse e-mail',
    notAuthorized: 'Non connecté',
    accountStatus: 'État du compte',
    active: 'Actif',
    guest: 'Invité',
    security: 'Sécurité',
    securityDescription: 'Utilise un mot de passe sécurisé et ne le partage jamais.',
    newPassword: 'Nouveau mot de passe',
    repeatPassword: 'Répéter le nouveau mot de passe',
    passwordPlaceholder: '8 caractères minimum',
    repeatPlaceholder: 'Répète le mot de passe',
    saving: 'Enregistrement...',
    changePassword: 'Modifier le mot de passe',
    loginRequired: 'Connecte-toi pour gérer ta sécurité.',
    passwordShort: 'Le mot de passe doit contenir au moins 8 caractères.',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    passwordChanged: 'Mot de passe modifié avec succès.',
    passwordError: 'Impossible de modifier le mot de passe.',
    dataProtection: 'Protection des données',
    authorization: 'Authentification',
    userData: 'Données utilisateur',
    rls: 'Protégées par les règles d’accès RLS',
    note: 'CoinPilot fournit des informations et des outils d’analyse. La plateforme ne stocke pas de cryptomonnaies, n’accepte pas de dépôts et n’effectue aucune transaction.',
    logoutTitle: 'Déconnexion',
    logoutDescription: 'Termine ta session sur cet appareil.',
    logout: 'Se déconnecter'
  },
  pt: {
    label: 'A TUA CONTA',
    title: 'Definições da conta',
    subtitle: 'Gere o teu perfil e a tua segurança.',
    profile: 'Perfil',
    email: 'Email da conta',
    notAuthorized: 'Não autenticado',
    accountStatus: 'Estado da conta',
    active: 'Ativa',
    guest: 'Convidado',
    security: 'Segurança',
    securityDescription: 'Utiliza uma palavra-passe segura e não a partilhes.',
    newPassword: 'Nova palavra-passe',
    repeatPassword: 'Repetir nova palavra-passe',
    passwordPlaceholder: 'Mínimo de 8 caracteres',
    repeatPlaceholder: 'Repete a palavra-passe',
    saving: 'A guardar...',
    changePassword: 'Alterar palavra-passe',
    loginRequired: 'Inicia sessão para gerir a tua segurança.',
    passwordShort: 'A palavra-passe deve ter pelo menos 8 caracteres.',
    passwordMismatch: 'As palavras-passe não coincidem.',
    passwordChanged: 'Palavra-passe alterada com sucesso.',
    passwordError: 'Não foi possível alterar a palavra-passe.',
    dataProtection: 'Proteção de dados',
    authorization: 'Autenticação',
    userData: 'Dados do utilizador',
    rls: 'Protegidos pelas políticas de acesso RLS',
    note: 'A CoinPilot fornece informações e ferramentas de análise. A plataforma não armazena criptomoedas, não aceita depósitos nem executa operações de negociação.',
    logoutTitle: 'Terminar sessão',
    logoutDescription: 'Termina a tua sessão atual neste dispositivo.',
    logout: 'Sair'
  },
  tr: {
    label: 'HESABIN',
    title: 'Hesap Ayarları',
    subtitle: 'Profilini ve güvenliğini yönet.',
    profile: 'Profil',
    email: 'Hesap e-postası',
    notAuthorized: 'Giriş yapılmadı',
    accountStatus: 'Hesap durumu',
    active: 'Aktif',
    guest: 'Misafir',
    security: 'Güvenlik',
    securityDescription: 'Güçlü bir parola kullan ve kimseyle paylaşma.',
    newPassword: 'Yeni parola',
    repeatPassword: 'Yeni parolayı tekrarla',
    passwordPlaceholder: 'En az 8 karakter',
    repeatPlaceholder: 'Parolayı tekrarla',
    saving: 'Kaydediliyor...',
    changePassword: 'Parolayı değiştir',
    loginRequired: 'Güvenlik ayarlarını yönetmek için giriş yap.',
    passwordShort: 'Parola en az 8 karakter içermelidir.',
    passwordMismatch: 'Parolalar eşleşmiyor.',
    passwordChanged: 'Parola başarıyla değiştirildi.',
    passwordError: 'Parola değiştirilemedi.',
    dataProtection: 'Veri koruması',
    authorization: 'Kimlik doğrulama',
    userData: 'Kullanıcı verileri',
    rls: 'RLS erişim politikalarıyla korunur',
    note: 'CoinPilot bilgi ve analiz araçları sunar. Platform kripto para saklamaz, para yatırma kabul etmez ve alım satım işlemi gerçekleştirmez.',
    logoutTitle: 'Oturumu kapat',
    logoutDescription: 'Bu cihazdaki mevcut oturumunu sonlandır.',
    logout: 'Çıkış yap'
  }
}

export default function Settings({
  user,
  onLogout,
  language = 'ru'
}) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const t = settingsTranslations[language] || settingsTranslations.en

  async function changePassword(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    if (password.length < 8) {
      setError(t.passwordShort)
      return
    }

    if (password !== confirmPassword) {
      setError(t.passwordMismatch)
      return
    }

    setSaving(true)

    try {
      const { error } = await supabase.auth.updateUser({
        password
      })

      if (error) throw error

      setMessage(t.passwordChanged)
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message || t.passwordError)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="settings-page">
      <div className="settings-heading">
        <p className="settings-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <section className="settings-card">
        <h2>{t.profile}</h2>

        <div className="settings-info">
          <span>{t.email}</span>
          <strong>{user?.email || t.notAuthorized}</strong>
        </div>

        <div className="settings-info">
          <span>{t.accountStatus}</span>
          <strong className="settings-status">
            {user ? t.active : t.guest}
          </strong>
        </div>
      </section>

      <section className="settings-card">
        <h2>{t.security}</h2>
        <p className="settings-description">
          {t.securityDescription}
        </p>

        {user ? (
          <form onSubmit={changePassword} className="settings-form">
            <label htmlFor="new-password">{t.newPassword}</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
            />

            <label htmlFor="confirm-password">
              {t.repeatPassword}
            </label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              placeholder={t.repeatPlaceholder}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={8}
            />

            {error && <p className="settings-error">{error}</p>}
            {message && <p className="settings-success">{message}</p>}

            <button type="submit" disabled={saving}>
              {saving ? t.saving : t.changePassword}
            </button>
          </form>
        ) : (
          <p className="settings-description">
            {t.loginRequired}
          </p>
        )}
      </section>

      <section className="settings-card">
        <h2>{t.dataProtection}</h2>

        <div className="settings-security-item">
          <span>{t.authorization}</span>
          <strong>Supabase Auth</strong>
        </div>

        <div className="settings-security-item">
          <span>{t.userData}</span>
          <strong>{t.rls}</strong>
        </div>

        <p className="settings-note">
          {t.note}
        </p>
      </section>

      {user && (
        <section className="settings-card settings-logout">
          <div>
            <h2>{t.logoutTitle}</h2>
            <p className="settings-description">
              {t.logoutDescription}
            </p>
          </div>

          <button type="button" onClick={onLogout}>
            {t.logout}
          </button>
        </section>
      )}
    </main>
  )
}
