import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How do I Register myself with bot121?',
      answer: 'You can register yourself with bot121 by clicking the "Sign Up" option in the website.',
    },
    {
      question: 'I forgot my Username, How can I retrieve them?',
      answer: 'Please contact our support team at support@bot121.com with your registered email address, and we will help you retrieve your username.',
    },
    {
      question: 'I forgot my Password, How can I retrieve them?',
      answer: 'Click on the "Forgot Password" link on the login page. Enter your registered email address, and we will send you instructions to reset your password.',
    },
    {
      question: 'How do I know if my account has been opened?',
      answer: 'You will receive a confirmation email once your account has been successfully opened. You can also log in to your account to verify.',
    },
    {
      question: 'How do I change my password? (Live accounts only)',
      answer: 'Log in to your account, go to Account Settings, and select "Change Password". Follow the instructions to update your password securely.',
    },
    {
      question: 'I received a password reset email that I didn\'t request. What should I do?',
      answer: 'If you did not request a password reset, please ignore the email and contact our support team immediately at support@bot121.com to ensure your account security.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-surface border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">FAQ</h1>
            <p className="text-text-secondary">Home / FAQ</p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="section-title mb-4">FAQ</h2>
            <p className="section-subtitle">Your Queries Are Answered</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="card animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-semibold text-text-primary pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-6 h-6 text-accent-blue flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-text-secondary leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent-blue/10 to-accent-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-text-primary mb-6">Still Have Questions?</h3>
          <p className="text-xl text-text-secondary mb-8">
            Our support team is here to help you 24/7
          </p>
          <button className="btn-primary">
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
