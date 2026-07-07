import React, { useState } from 'react';
import '../assets/style/Home.css';

const Home = () => {
  // Define the fixed structural cycle sequence
  const cardOrder = ['paypal', 'wise', 'stripe'];
  const [activeCard, setActiveCard] = useState('paypal');
  const [isBalanceRevealed, setIsBalanceRevealed] = useState(false);

  // Added distinct balances for each platform (sum matches the $38,920.00 total)
  const cardsData = [
    { id: 'stripe', name: 'Stripe Business', number: '4819 3302 7731 9012', client: 'RamCharan', expiry: '12/29', className: 'stripe', balance: '$12,450.00' },
    { id: 'wise', name: 'Wise Passport', number: '7740 8801 5523 4410', client: 'RamCharan', expiry: '05/31', className: 'wise', balance: '$8,180.00' },
    { id: 'paypal', name: 'PayPal Platinum', number: '0251 9904 3387 1156', client: 'RamCharan', expiry: '08/30', className: 'paypal', balance: '$18,290.00' },
  ];

  // Dynamically extract information for the currently active selected card
  const currentActiveCardData = cardsData.find((card) => card.id === activeCard);

  // Dynamically calculate loop positions so the other 2 cards always stack upward behind the active card
  const getCardStyle = (cardId) => {
    const activeIndex = cardOrder.indexOf(activeCard);
    const cardIndex = cardOrder.indexOf(cardId);
    
    // Calculate relative loop position (0 = active, 1 = middle back, 2 = top back)
    const relativePosition = (cardIndex - activeIndex + cardOrder.length) % cardOrder.length;

    let bottomOffset = '245px';
    let zIndexValue = 10;

    if (relativePosition === 0) {
      bottomOffset = '245px'; // Front active card
      zIndexValue = 10;
    } else if (relativePosition === 1) {
      bottomOffset = '285px'; // First background card (stacked above active)
      zIndexValue = 9;
    } else if (relativePosition === 2) {
      bottomOffset = '325px'; // Second background card (stacked highest)
      zIndexValue = 8;
    }

    return {
      bottom: bottomOffset,
      zIndex: zIndexValue,
    };
  };

  return (
    <div className="wallet-page-container">
      <div className="wallet-wrapper">
        
        {/* Dynamic Card Stacking Track */}
        <div className="cards-stack">
          {cardsData.map((card) => (
            <div
              key={card.id}
              className={`credit-card ${card.className} ${activeCard === card.id ? 'active' : ''}`}
              style={getCardStyle(card.id)}
              onClick={() => setActiveCard(card.id)}
            >
              {/* Premium Gloss Sheen */}
              <div className="card-sheen"></div>
              
              {/* Card Header */}
              <div className="card-top">
                <span className="card-logo-text">{card.name}</span>
                <div className="contactless-wave">
                  <span></span><span></span><span></span>
                </div>
              </div>

              {/* Realistic Gold SIM Chip */}
              <div className="card-chip-container">
                <div className="card-chip">
                  <div className="chip-line"></div>
                  <div className="chip-line"></div>
                </div>
              </div>

              {/* Embossed Card Numbers */}
              <div className="card-number">{card.number}</div>
              
              {/* Card Footer Details */}
              <div className="card-bottom">
                <div className="card-holder">
                  <label>CARDHOLDER</label>
                  <div className="holder-name">{card.client}</div>
                </div>
                <div className="card-expiry">
                  <label>EXPIRES</label>
                  <div className="expiry-date">{card.expiry}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Solid Leather Wallet Shell */}
        <div className="wallet-shell">
          <div className="wallet-slot-line"></div>
          
          <div className="balance-section">
            
            {/* Dynamic Individual Card Account Balance Row */}
            {currentActiveCardData && (
              <div className="account-specific-balance">
                <span className="account-label">
                  {currentActiveCardData.name.split(' ')[0]} Balance:
                </span>
                <span className={`account-amount ${!isBalanceRevealed ? 'obscured' : ''}`}>
                  {currentActiveCardData.balance}
                </span>
              </div>
            )}

            {/* Total Collective Balance Row */}
            <div className="balance-container">
              <span className={`balance ${!isBalanceRevealed ? 'obscured' : ''}`}>
                $38,920.00
              </span>
            </div>
            <p className="meta-label">TOTAL BALANCE</p>
            
            <div
              className="reveal-trigger"
              onMouseEnter={() => setIsBalanceRevealed(true)}
              onMouseLeave={() => setIsBalanceRevealed(false)}
            >
              <span className="eye-icon">👁️</span> Hover to reveal balance
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;