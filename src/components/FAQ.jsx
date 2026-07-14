import React, { useState } from 'react';
import { BiChevronDown } from 'react-icons/bi';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'Where can I find my tracking (AWB) number?',
      answer: 'Your tracking (AWB) number is listed on the shipping receipt given to you during booking, or sent to your registered email and mobile number via SMS immediately after order confirmation.'
    },
    {
      question: 'Why is my shipment delayed?',
      answer: 'Shipments can be delayed due to severe weather, customs clearances, transport line-haul congestion, or local holiday restrictions. Real-time delay reasons are updated on the tracking timeline.'
    },
    {
      question: 'What should I do if my shipment status hasn\'t updated?',
      answer: 'If there is no update for more than 24-48 hours, it usually means the package is in transit between major sorting hubs. If it exceeds the estimated delivery date, please contact our support desk.'
    },
    {
      question: 'Can I change my delivery address after dispatch?',
      answer: 'Address modifications are only allowed before the package leaves the origin warehouse. Once it is in transit or out for delivery, we cannot redirect the shipment due to security protocols.'
    },
    {
      question: 'How do I raise a complaint or report an issue?',
      answer: 'You can raise a complaint by clicking "Raise a Dispute" in our support section, filling out the ticket form with your AWB number and issue details, or by calling our toll-free support line.'
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <h2 className="faq-heading-main">FAQs</h2>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-question-btn"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <span className="faq-chevron-wrapper">
                    <BiChevronDown className="faq-chevron" />
                  </span>
                </button>
                <div className="faq-answer-container">
                  <div className="faq-answer-content">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
