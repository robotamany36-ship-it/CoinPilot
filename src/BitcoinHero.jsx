
const heroTranslations = {
  ru: {
    title: 'Покоряй крипторынок.',
    description: 'Изучай криптовалютный рынок, следи за Bitcoin и открывай новые возможности.',
    price: 'ЦЕНА BITCOIN',
    change: 'ИЗМЕНЕНИЕ ЗА 24 ЧАСА',
    bitcoin: 'БИТКОИН',
    live: 'КРИПТОРЫНОК В РЕАЛЬНОМ ВРЕМЕНИ',
    powered: 'ТЕХНОЛОГИЯ COINPILOT'
  },
  uk: {
    title: 'Підкорюй крипторинок.',
    description: 'Вивчай криптовалютний ринок, стеж за Bitcoin та відкривай нові можливості.',
    price: 'ЦІНА BITCOIN',
    change: 'ЗМІНА ЗА 24 ГОДИНИ',
    bitcoin: 'БІТКОЇН',
    live: 'КРИПТОРИНОК У РЕАЛЬНОМУ ЧАСІ',
    powered: 'ТЕХНОЛОГІЯ COINPILOT'
  },
  de: {
    title: 'Meistere den Kryptomarkt.',
    description: 'Entdecke den Kryptomarkt, verfolge Bitcoin und finde neue Chancen.',
    price: 'BITCOIN-KURS',
    change: 'ÄNDERUNG IN 24 STD.',
    bitcoin: 'BITCOIN',
    live: 'KRYPTOMARKT IN ECHTZEIT',
    powered: 'POWERED BY COINPILOT'
  },
  en: {
    title: 'Master the Crypto Market.',
    description: 'Explore the cryptocurrency market, track Bitcoin and discover new opportunities.',
    price: 'BITCOIN PRICE',
    change: '24H CHANGE',
    bitcoin: 'BITCOIN',
    live: 'LIVE CRYPTO MARKET',
    powered: 'POWERED BY COINPILOT'
  },
  es: {
    title: 'Domina el mercado cripto.',
    description: 'Explora el mercado de criptomonedas, sigue Bitcoin y descubre nuevas oportunidades.',
    price: 'PRECIO DE BITCOIN',
    change: 'CAMBIO EN 24 H',
    bitcoin: 'BITCOIN',
    live: 'MERCADO CRIPTO EN VIVO',
    powered: 'CON TECNOLOGÍA DE COINPILOT'
  },
  fr: {
    title: 'Maîtrisez le marché crypto.',
    description: 'Explorez le marché des cryptomonnaies, suivez Bitcoin et découvrez de nouvelles opportunités.',
    price: 'PRIX DU BITCOIN',
    change: 'VARIATION SUR 24 H',
    bitcoin: 'BITCOIN',
    live: 'MARCHÉ CRYPTO EN DIRECT',
    powered: 'PROPULSÉ PAR COINPILOT'
  },
  pt: {
    title: 'Domina o mercado cripto.',
    description: 'Explora o mercado das criptomoedas, acompanha Bitcoin e descobre novas oportunidades.',
    price: 'PREÇO DO BITCOIN',
    change: 'VARIAÇÃO EM 24 H',
    bitcoin: 'BITCOIN',
    live: 'MERCADO CRIPTO EM DIRETO',
    powered: 'DESENVOLVIDO PELA COINPILOT'
  },
  tr: {
    title: 'Kripto piyasasına hâkim ol.',
    description: 'Kripto para piyasasını keşfet, Bitcoin’i takip et ve yeni fırsatlar bul.',
    price: 'BITCOIN FİYATI',
    change: '24 SAATLİK DEĞİŞİM',
    bitcoin: 'BITCOIN',
    live: 'CANLI KRİPTO PİYASASI',
    powered: 'COINPILOT TARAFINDAN SUNULUR'
  }
}

function BitcoinHero({ bitcoin, money, locale = 'en' }) {
  const t = heroTranslations[locale.split('-')[0]] || heroTranslations.en

  return (
    <section className="bitcoin-hero">
      <style>{`
        .bitcoin-hero {
          position: relative;
          width: 100%;
          min-height: 390px;
          margin: 24px 0;
          padding: 34px 42px 20px;
          overflow: hidden;
          box-sizing: border-box;
          border: 1px solid rgba(57,255,130,.2);
          border-radius: 22px;
          color: #f5fff7;
          background:
            radial-gradient(ellipse at 76% 48%, rgba(24,160,73,.24), transparent 43%),
            radial-gradient(ellipse at 18% 100%, rgba(15,90,44,.2), transparent 48%),
            linear-gradient(120deg, #080d0a 0%, #101a13 55%, #07100b 100%);
          box-shadow: inset 0 0 45px rgba(37,255,117,.045), 0 18px 55px rgba(0,0,0,.24);
        }

        .bitcoin-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .16;
          background-image:
            linear-gradient(rgba(99,255,151,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,255,151,.12) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: linear-gradient(90deg, transparent, black 45%, black);
        }

        .bitcoin-hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 300px;
        }

        .bitcoin-hero-copy {
          max-width: 470px;
          z-index: 2;
        }

        .bitcoin-eyebrow {
          display: inline-block;
          margin-bottom: 18px;
          color: #64f994;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .bitcoin-hero-copy h2 {
          margin: 0;
          color: #f5fff7;
          font-size: clamp(32px, 4vw, 52px);
          line-height: 1.08;
          letter-spacing: -1.8px;
        }

        .bitcoin-hero-copy h2 span {
          display: block;
          color: #62f58e;
          text-shadow: 0 0 24px rgba(67,255,128,.22);
        }

        .bitcoin-hero-copy p {
          max-width: 390px;
          margin: 18px 0 25px;
          color: #a8b8ad;
          font-size: 14px;
          line-height: 1.7;
        }

        .bitcoin-hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
        }

        .bitcoin-hero-stats div {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .bitcoin-hero-stats div > span {
          color: #82978a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .bitcoin-hero-stats strong {
          color: #f3fff6;
          font-size: 20px;
        }

        .bitcoin-hero-stats .positive {
          color: #5df18a;
        }

        .bitcoin-hero-stats .negative {
          color: #ff7373;
        }

        .bitcoin-hero-art {
          position: relative;
          display: grid;
          place-items: center;
          flex: 0 1 430px;
          height: 310px;
          min-width: 260px;
          isolation: isolate;
          perspective: 900px;
        }

        .bitcoin-glow {
          position: absolute;
          width: 230px;
          height: 230px;
          border-radius: 50%;
          background: #27ed70;
          filter: blur(85px);
          opacity: .22;
        }

        .bitcoin-orbit {
          position: absolute;
          width: 330px;
          height: 125px;
          border: 1px solid rgba(77,255,137,.7);
          border-radius: 50%;
          box-shadow:
            0 0 15px rgba(52,255,123,.2),
            inset 0 0 12px rgba(52,255,123,.1);
        }

        .orbit-one {
          transform: rotate(-24deg);
        }

        .orbit-two {
          transform: rotate(38deg) scale(.92);
          border-color: rgba(99,255,154,.42);
        }

        .orbit-three {
          transform: rotate(82deg) scale(.83);
          border-color: rgba(99,255,154,.3);
        }

        .bitcoin-coin {
          position: relative;
          display: grid;
          place-items: center;
          width: 184px;
          height: 184px;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            #fff0a5 0%,
            #d89a25 22%,
            #fff0a0 39%,
            #a9660c 61%,
            #f5c34e 78%,
            #8e5109 100%
          );
          box-shadow:
            0 0 24px rgba(255,190,57,.48),
            0 0 75px rgba(255,176,32,.2),
            inset 0 0 0 7px rgba(110,64,5,.3),
            inset 0 0 0 11px rgba(255,231,143,.55);
          z-index: 2;
          transform-style: preserve-3d;
          backface-visibility: visible;
          will-change: transform;
          animation: coinpilot-bitcoin-spin 8s linear infinite;
        }

        .bitcoin-coin::before {
          content: "";
          position: absolute;
          inset: 17px;
          border: 2px solid rgba(119,72,8,.55);
          border-radius: 50%;
          box-shadow: inset 0 0 0 3px rgba(255,238,167,.42);
          transform: translateZ(2px);
        }

        .bitcoin-coin-inner {
          color: #9a5c08;
          font-family: Arial, sans-serif;
          font-size: 112px;
          font-weight: 900;
          line-height: 1;
          text-shadow:
            2px 3px 0 rgba(255,237,157,.75),
            -2px -2px 0 rgba(116,66,5,.45);
          transform: translateZ(5px);
        }

        @keyframes coinpilot-bitcoin-spin {
          from {
            transform: rotateY(0deg) rotateZ(-12deg);
          }
          to {
            transform: rotateY(360deg) rotateZ(-12deg);
          }
        }

        .bitcoin-floating-label {
          position: absolute;
          right: 0;
          bottom: 18px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 12px 17px;
          border: 1px solid rgba(92,255,145,.24);
          border-radius: 12px;
          background: rgba(8,19,12,.82);
          box-shadow: 0 8px 30px rgba(0,0,0,.25);
        }

        .bitcoin-floating-label span {
          color: #61f28c;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .bitcoin-floating-label strong {
          color: #f1fff5;
          font-size: 13px;
          letter-spacing: 1px;
        }

        .bitcoin-hero-bottom {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(112,255,157,.12);
          color: #82978a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .bitcoin-hero-bottom span:first-child {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .bitcoin-hero-bottom i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #5df18a;
          box-shadow: 0 0 10px #5df18a;
        }

        @media (max-width: 760px) {
          .bitcoin-hero {
            padding: 26px 22px 18px;
          }

          .bitcoin-hero-content {
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .bitcoin-hero-copy {
            max-width: none;
          }

          .bitcoin-hero-art {
            align-self: center;
            width: 100%;
            height: 260px;
            min-width: 0;
          }

          .bitcoin-coin {
            width: 150px;
            height: 150px;
          }

          .bitcoin-coin-inner {
            font-size: 92px;
          }

          .bitcoin-orbit {
            width: 280px;
            height: 105px;
          }

          .bitcoin-floating-label {
            right: 2px;
            bottom: 4px;
          }
        }
      `}</style>

      <div className="bitcoin-hero-content">
        <div className="bitcoin-hero-copy">
          <span className="bitcoin-eyebrow">
            COINPILOT INTELLIGENCE
          </span>

          <h2>{t.title}</h2>

          <p>{t.description}</p>

          <div className="bitcoin-hero-stats">
            <div>
              <span>{t.price}</span>
              <strong>
                {bitcoin ? money(bitcoin.current_price) : '—'}
              </strong>
            </div>

            <div>
              <span>{t.change}</span>
              <strong
                className={
                  (bitcoin?.price_change_percentage_24h ?? 0) >= 0
                    ? 'positive'
                    : 'negative'
                }
              >
                {bitcoin?.price_change_percentage_24h == null
                  ? '—'
                  : `${bitcoin.price_change_percentage_24h.toFixed(2)}%`}
              </strong>
            </div>
          </div>
        </div>

        <div className="bitcoin-hero-art" aria-label="Bitcoin illustration">
          <div className="bitcoin-glow" />
          <div className="bitcoin-orbit orbit-one" />
          <div className="bitcoin-orbit orbit-two" />
          <div className="bitcoin-orbit orbit-three" />

          <div className="bitcoin-coin">
            <div className="bitcoin-coin-inner">₿</div>
          </div>

          <div className="bitcoin-floating-label">
            <span>BTC</span>
            <strong>{t.bitcoin}</strong>
          </div>
        </div>
      </div>

      <div className="bitcoin-hero-bottom">
        <span><i /> {t.live}</span>
        <span>{t.powered}</span>
      </div>
    </section>
  )
}

export default BitcoinHero






