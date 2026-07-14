import React from 'react';
import './SupportCards.css';

const SupportCards = () => {
  const cards = [
    {
      text: 'Raise a Dispute',
      link: '#dispute',
      className: 'card-dispute'
    },
    {
      text: 'Chat with Support',
      link: '#chat',
      className: 'card-chat'
    },
    {
      text: 'Request a Callback',
      link: '#callback',
      className: 'card-callback'
    },
    {
      text: 'Find an ON Express Store Near You',
      link: '#stores',
      className: 'card-stores'
    }
  ];

  return (
    <section className="support-section" id="support">
      <div className="support-container">
        <h2 className="support-heading-main">
          See If Your Order Is On the Right Track
        </h2>

        <div className="support-cards-row">
          {cards.map((card, index) => (
            <a href={card.link} className={`action-block-card ${card.className}`} key={index}>
              <span className="action-block-text">{card.text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportCards;
