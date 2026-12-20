
import { useState } from 'react'
import './Subscription.css'

const translations = {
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
    note2: 'Оплата Premium пока не подключена. Реальную подписку и обработку платежей настроим отдельно.',
    login: 'Для выбора тарифа сначала войдите в аккаунт CoinPilot.',
    premiumAlert: 'Оплата Premium будет подключена на следующем этапе.',
    freeAlert: 'Вы выбрали бесплатный тариф CoinPilot.'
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
    note2: 'Premium payments are not yet enabled. Real subscriptions and payment processing will be configured separately.',
    login: 'Please sign in to your CoinPilot account before choosing a plan.',
    premiumAlert: 'Premium payments will be connected at a later stage.',
    freeAlert: 'You selected the free CoinPilot plan.'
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
    note2: 'Die Premium-Zahlung ist noch nicht aktiviert. Echte Abonnements und die Zahlungsabwicklung werden separat eingerichtet.',
    login: 'Bitte melde dich zuerst bei deinem CoinPilot-Konto an.',
    premiumAlert: 'Die Premium-Zahlung wird zu einem späteren Zeitpunkt eingerichtet.',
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
    note2: 'Оплату Premium ще не підключено. Реальну підписку та обробку платежів налаштуємо окремо.',
    login: 'Спочатку увійди до свого облікового запису CoinPilot.',
    premiumAlert: 'Оплату Premium буде підключено на наступному етапі.',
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
    note2: 'Los pagos Premium aún no están habilitados. Las suscripciones reales y el procesamiento de pagos se configurarán por separado.',
    login: 'Inicia sesión en tu cuenta de CoinPilot antes de elegir un plan.',
    premiumAlert: 'Los pagos Premium se habilitarán en una etapa posterior.',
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
    note2: 'Les paiements Premium ne sont pas encore activés. Les abonnements réels et le traitement des paiements seront configurés séparément.',
    login: 'Connectez-vous à votre compte CoinPilot avant de choisir une offre.',
    premiumAlert: 'Les paiements Premium seront activés ultérieurement.',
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
    note2: 'Os pagamentos Premium ainda não estão ativados. As assinaturas reais e o processamento de pagamentos serão configurados separadamente.',
    login: 'Entre na sua conta CoinPilot antes de escolher um plano.',
    premiumAlert: 'Os pagamentos Premium serão ativados numa fase posterior.',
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
    note2: 'Premium ödemeleri henüz etkinleştirilmedi. Gerçek abonelikler ve ödeme işlemleri ayrı olarak yapılandırılacaktır.',
    login: 'Bir plan seçmeden önce CoinPilot hesabınıza giriş yapın.',
    premiumAlert: 'Premium ödemeleri sonraki aşamada etkinleştirilecektir.',
    freeAlert: 'Ücretsiz CoinPilot planını seçtiniz.'
  }
}

export default function Subscription({
  user,
  onLoginClick,
  language = 'ru'
}) {
  const [selectedPlan, setSelectedPlan] = useState('free')

  const t = translations[language] || translations.en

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

  function choosePlan(planId) {
    setSelectedPlan(planId)

    if (!user) {
      alert(t.login)
      onLoginClick?.()
      return
    }

    if (planId === 'premium') {
      alert(t.premiumAlert)
    } else {
      alert(t.freeAlert)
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
            >
              {plan.id === 'premium'
                ? t.premiumButton
                : t.freeButton}
            </button>

            <div className="plan-features">
              <h3>{t.included}</h3>

              {plan.features.map((feature, index) => (
                <div className="plan-feature" key={`${plan.id}-feature-${index}`}>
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

