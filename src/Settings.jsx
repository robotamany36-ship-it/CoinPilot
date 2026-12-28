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
    subtitle: 'Manage your profile and security.',
    profile: 'Profil',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Zabezpečenie',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'Nové heslo',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Zmeniť heslo',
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
    logoutTitle: 'Odhlásiť sa',
    logoutDescription: 'End your current session on this device.',
    logout: 'Odhlásiť sa'
  },
  hu: {
    label: 'FIÓKOD',
    title: 'Fiókbeállítások',
    subtitle: 'Manage your profile and security.',
    profile: 'Profil',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Biztonság',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'Új jelszó',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Jelszó módosítása',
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
    logoutTitle: 'Kijelentkezés',
    logoutDescription: 'End your current session on this device.',
    logout: 'Kijelentkezés'
  },
  hr: {
    label: 'VAŠ RAČUN',
    title: 'Postavke računa',
    subtitle: 'Manage your profile and security.',
    profile: 'Profil',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Sigurnost',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'Nova lozinka',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Promijeni lozinku',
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
    logoutTitle: 'Odjava',
    logoutDescription: 'End your current session on this device.',
    logout: 'Odjava'
  },
  sl: {
    label: 'VAŠ RAČUN',
    title: 'Nastavitve računa',
    subtitle: 'Manage your profile and security.',
    profile: 'Profil',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Varnost',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'Novo geslo',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Spremeni geslo',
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
    logoutTitle: 'Odjava',
    logoutDescription: 'End your current session on this device.',
    logout: 'Odjava'
  },
  bg: {
    label: 'ВАШИЯТ АКАУНТ',
    title: 'Настройки на акаунта',
    subtitle: 'Manage your profile and security.',
    profile: 'Профил',
    email: 'Account email',
    notAuthorized: 'Not signed in',
    accountStatus: 'Account status',
    active: 'Active',
    guest: 'Guest',
    security: 'Сигурност',
    securityDescription: 'Use a strong password and never share it with others.',
    newPassword: 'Нова парола',
    repeatPassword: 'Repeat new password',
    passwordPlaceholder: 'At least 8 characters',
    repeatPlaceholder: 'Repeat password',
    saving: 'Saving...',
    changePassword: 'Промяна на паролата',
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
    logoutTitle: 'Изход',
    logoutDescription: 'End your current session on this device.',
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
