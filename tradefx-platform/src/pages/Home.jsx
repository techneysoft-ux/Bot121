import { useState, useEffect } from 'react';

const Home = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const stats = [
    { label: 'Happy Clients', value: 1802, suffix: '+' },
    { label: 'Open Orders', value: 3604, suffix: '+' },
    { label: 'Closed Orders', value: 66674, suffix: '+' },
    { label: 'Profit Made in USD', value: 5.6, suffix: 'M+', prefix: '$' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Cryptinum Digital Asset Project',
      category: 'Trading',
      description: 'Comprehensive digital asset management and trading solutions',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: '/cryptinum.png',
      link: null,
    },
    {
      id: 2,
      title: 'Advanced Trading Platform Development',
      category: 'SaaS',
      description: 'Next-generation trading platform with cutting-edge technology',
      tech: ['Vue.js', 'Python', 'PostgreSQL'],
      image: '/advanced-trading-platform.png',
      link: null,
    },
    {
      id: 3,
      title: 'AI-Powered Forex Trading Bot',
      category: 'Trading',
      description: 'Intelligent automated forex trading with machine learning',
      tech: ['Python', 'TensorFlow', 'Redis'],
      image: '/ai-forex-bot.png',
      link: null,
    },
    {
      id: 4,
      title: 'Bull Goldmines',
      category: 'Dashboard',
      description: 'Strategic gold mining operations and investment opportunities',
      tech: ['React', 'Express', 'MySQL'],
      image: '/bull-goldmines-bg.png',
      link: 'https://www.bgmines.com',
    },
    {
      id: 5,
      title: 'Blockchain-Based Crypto Card Solution',
      category: 'Mobile App',
      description: 'Revolutionary crypto payment card powered by blockchain',
      tech: ['React Native', 'Solidity', 'Web3'],
      image: '/crypto-card.png',
      link: null,
    },
    {
      id: 6,
      title: 'FX Universe',
      category: 'Trading',
      description: 'Advanced automation for cryptocurrency trading strategies',
      tech: ['Node.js', 'Docker', 'Kubernetes'],
      image: '/fx-universe-bg.png',
      link: 'https://www.fxuniverse.live',
    },
    {
      id: 7,
      title: 'Online Casino & Gaming Platform',
      category: 'Web3',
      description: 'Secure and entertaining online gaming experience',
      tech: ['Next.js', 'Blockchain', 'Smart Contracts'],
      image: '/casino.png',
      link: null,
    },
  ];

  const services = [
    {
      title: 'Forex Brokerage',
      description: 'Mediating Forex Trading & Crypto Trading with Bot121 will enable you to experience the expertise version of trading.',
    },
    {
      title: 'Merchant Account Assistance',
      description: 'Having a Forex Merchant account will help you to access Effortless Payment Processing while doing Forex trading.',
    },
    {
      title: 'Forex Liquidity',
      description: 'We maintain a complete transparency throughout the process of Liquidating Forex to make it single and directly accessible.',
    },
  ];

  const categories = ['All', 'Trading', 'SaaS', 'Dashboard', 'Mobile App', 'Web3'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const Counter = ({ end, suffix = '', prefix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      const duration = 2000;
      const steps = 60;
      const increment = end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current * 10) / 10);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [end]);

    return <span className="counter">{prefix}{count.toLocaleString()}{suffix}</span>;
  };

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-blue/5"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-accent-blue rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-glow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
          <div className="text-center animate-fade-in-up">
            <div className="inline-block mb-6">
              <span className="px-6 py-3 bg-gradient-to-r from-accent-blue/20 to-blue-500/20 border border-accent-blue/30 rounded-full text-accent-blue-light text-sm font-semibold backdrop-blur-sm animate-pulse-glow">
                AI-Powered Trading Platform
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Invest, Trade & Shine with
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-blue via-blue-400 to-accent-blue bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
                BOT 121
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-text-secondary max-w-4xl mx-auto leading-relaxed">
              Unlock financial opportunities with Bot121. We're your trusted partner in forex trading, Crypto trading, innovation, and support. Whether you're new or experienced, our mission is to empower your journey toward success. Join us with confidence today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="btn-primary text-lg px-10 py-4 animate-bounce-slow">
                Contact Us Now
              </button>
              <button className="btn-secondary flex items-center gap-3 text-lg px-10 py-4">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                Play Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="text-accent-blue text-sm font-semibold tracking-wider uppercase">WELCOME TO</span>
            </div>
            <h2 className="section-title mb-4">Bot121 TRADING COMPANY</h2>
            <p className="text-2xl md:text-3xl font-bold text-accent-blue-light mb-8">Trade With Minimal Risk!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-right">
              <p className="text-lg text-text-secondary mb-6 leading-relaxed">
                Welcome to Bot121, where we are dedicated to helping you navigate the dynamic world of trading. Our mission is to provide you with the knowledge, tools, and support you need to succeed in the global financial markets. With years of experience and a commitment to excellence, we stand out as a trusted partner in your journey toward financial prosperity.
              </p>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Bot121 is a brokerage firm that renders technical solutions in financial trading. We help our traders to make the most profitable trade without fear of losing their money.
              </p>
              <button className="btn-primary">Read More</button>
            </div>
            <div className="relative animate-scale-in">
              <div className="gradient-border p-8">
                <div className="aspect-video bg-dark-bg rounded-lg flex items-center justify-center overflow-hidden">
                  <img src="/bot-vision.png" alt="Bot121 Trading Company" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-24 bg-gradient-to-b from-dark-surface to-dark-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-blue/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-left">
              <div className="mb-6">
                <span className="text-accent-blue text-sm font-semibold tracking-wider uppercase">Our Company</span>
              </div>
              <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Vision</h3>
              <p className="text-lg text-text-secondary mb-6 leading-relaxed">
                Bot121 is committed to empowering people to invest and trade, with confidence, in an innovative and reliable environment; supported by best-in-class personal service and uncompromising integrity.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                Our vision is rooted in the belief that financial empowerment should be accessible to all. We strive to demystify forex trading, making it a realm where both novices and experienced traders can thrive. We see a future where our educational resources and cutting-edge platforms become synonymous with empowerment, enabling individuals to take control of their financial destinies.
              </p>
            </div>
            <div className="relative animate-scale-in">
              <div className="card p-8 blue-glow">
                <div className="aspect-square bg-dark-bg rounded-lg flex items-center justify-center overflow-hidden">
                  <img src="/vis.png" alt="Bot121 Vision" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative animate-scale-in order-2 lg:order-1">
              <div className="card p-8 blue-glow">
                <div className="aspect-square bg-dark-bg rounded-lg flex items-center justify-center overflow-hidden">
                  <img src="/bot-mission.png" alt="Bot Mission" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
            <div className="animate-slide-right order-1 lg:order-2">
              <div className="mb-6">
                <span className="text-accent-blue text-sm font-semibold tracking-wider uppercase">Our Company</span>
              </div>
              <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Mission</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Integrity is more than just a keyword for us. We are guided by our customer-first approach to business and we place the values of quality, integrity and transparency as the cornerstones of everything we do.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 bg-accent-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Exceptional Service:</h4>
                    <p className="text-text-secondary">We are dedicated to delivering exceptional customer service, building trust through transparency, security, and reliability. Our support team is available around the clock to assist traders at every step of their journey.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 bg-accent-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Innovative Technology:</h4>
                    <p className="text-text-secondary">We embrace cutting-edge technology to create intuitive trading platforms and tools that enhance the trading experience. By harnessing innovation, we ensure our traders have a competitive edge.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 bg-accent-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Partnership and Growth:</h4>
                    <p className="text-text-secondary">We aim to foster a thriving trading community. Our partnership and affiliate programs provide opportunities for individuals to grow alongside us, benefiting from our success in the forex market.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 bg-accent-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Ethical Conduct:</h4>
                    <p className="text-text-secondary">Integrity is the foundation of everything we do. We uphold the highest ethical standards in our interactions with clients, partners, and the wider financial community.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-24 bg-gradient-to-b from-dark-surface to-dark-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-blue/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-6">SERVICES</h2>
            <p className="text-xl text-accent-blue-light mb-6">AI Forex trading, AI Crypto trading, AI Trading in Binance and any other platforms.</p>
            <p className="text-lg text-text-secondary max-w-4xl mx-auto mb-6 leading-relaxed">
              Providing momentary services like what everyone provides is not our motive, delivering permanent solutions for the lifetime complexities of both AI Forex trading and AI Crypto trading is our motto. In an effort to avoid the long-lasting complications in both the streams we follow the below formulas:
            </p>
            <div className="max-w-3xl mx-auto text-left space-y-3 mb-8">
              <p className="text-text-secondary flex items-start gap-3">
                <span className="text-accent-blue mt-1">✓</span>
                Inventing new strategies rather than blindly following the existing ones.
              </p>
              <p className="text-text-secondary flex items-start gap-3">
                <span className="text-accent-blue mt-1">✓</span>
                Experienced team with up-to-date updates of the respective fields.
              </p>
              <p className="text-text-secondary flex items-start gap-3">
                <span className="text-accent-blue mt-1">✓</span>
                Attaining consumer reliability by piling up trust as building blocks.
              </p>
            </div>
            <button className="btn-primary">View All Services</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="card p-8 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-text-secondary leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="section-title mb-4">Our Projects</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Innovative solutions driving the future of digital finance
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-accent-blue to-blue-500 text-white shadow-lg shadow-accent-blue/30 animate-pulse-glow'
                    : 'bg-dark-bg border border-accent-blue/20 text-text-secondary hover:text-accent-blue hover:border-accent-blue/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="card project-card animate-scale-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => project.link && window.open(project.link, '_blank')}
              >
                <div className="relative h-48 overflow-hidden bg-dark-bg">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-contain project-card-image"
                    style={{ objectFit: 'contain' }}
                    onError={(e) => {
                      console.log('Image failed to load:', project.image);
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-accent-blue/20 to-blue-500/10">
                    <span className="text-text-secondary text-sm">Project Image</span>
                  </div>
                  <div className="absolute top-3 right-3 z-10">
                    <span className="px-3 py-1 bg-gradient-to-r from-accent-blue/90 to-blue-500/90 backdrop-blur-sm rounded-full text-xs text-white font-medium shadow-lg">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button 
                    className="text-accent-blue-light text-sm font-medium hover:text-accent-blue transition-colors flex items-center gap-1"
                    onClick={(e) => {
                      if (project.link) {
                        e.stopPropagation();
                        window.open(project.link, '_blank');
                      }
                    }}
                  >
                    {project.link ? 'Visit Website' : 'View Project'}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 bg-gradient-to-b from-dark-surface to-dark-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center card p-8 blue-glow animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent-blue to-blue-400 bg-clip-text text-transparent mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
