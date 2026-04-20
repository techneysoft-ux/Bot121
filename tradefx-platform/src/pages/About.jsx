const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-surface border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">About Us</h1>
            <p className="text-text-secondary">Home / About Us</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-accent-blue mb-4">
              ABOUT US
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-8">
              Who We Are?
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-slide-up">
              <h4 className="text-2xl font-bold text-text-primary mb-6">Forex Trading</h4>
              <p className="text-lg text-text-secondary mb-6 leading-relaxed">
                bot121 is not just an organization which clubs all the expert traders together, it is that concern which builds a person as an exceptional trader from an amateur.
              </p>
              <p className="text-lg text-text-secondary mb-6 leading-relaxed">
                We always work together as a team to provide our clients the best trading service and guidance. Experienced and highly knowledgeable team members of ours edify the strategies known by them to the traders and make them excel in Forex monetary trading.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                The strategists of Trading Master are not only the ones who just acquire the existing strategies of the Forex trade but they create their own strategies. Hence we stand out from the crowd and so our clients also.
              </p>
            </div>

            <div className="relative animate-scale-in">
              <div className="bg-dark-surface border border-white/5 rounded-2xl p-8 shadow-2xl">
                <div className="aspect-video bg-dark-bg rounded-lg flex items-center justify-center">
                  <svg className="w-24 h-24 text-text-secondary opacity-50" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="card p-8 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent-blue" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-text-primary mb-4">
                Adaptable Order Types
              </h4>
              <p className="text-text-secondary">
                Know the best adaptable order type which will easily help you to attain your trading goals.
              </p>
            </div>

            <div className="card p-8 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent-blue" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-text-primary mb-4">
                Boost Your Potential
              </h4>
              <p className="text-text-secondary">
                Boost your potential with forthright estimations which will suit your trading approach.
              </p>
            </div>

            <div className="card p-8 text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent-blue" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-text-primary mb-4">
                Expert Guidance
              </h4>
              <p className="text-text-secondary">
                Guidance to make your learnings and strategies in trading easier yet profitable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent-blue/10 to-accent-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-text-primary mb-6">Ready to Start Your Trading Journey?</h3>
          <p className="text-xl text-text-secondary mb-8">
            Join thousands of successful traders who trust BOT121
          </p>
          <button className="btn-primary">
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
