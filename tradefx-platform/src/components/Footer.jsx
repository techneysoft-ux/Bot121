import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-dark-surface border-t border-accent-blue/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/5 to-transparent"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4 h-12 w-40">
              <img 
                src="/bot121-logo.png" 
                alt="BOT121" 
                className="h-full w-full object-contain filter brightness-110"
              />
            </div>
            <p className="text-text-secondary mb-4 leading-relaxed">
              Your trusted partner in forex and crypto trading. Empowering traders with innovative solutions and expert guidance.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-4 text-accent-blue-light">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-4 text-accent-blue-light">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-accent-blue transition-colors text-sm">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-blue/20 mt-8 pt-8 text-center">
          <p className="text-text-secondary text-sm">
            Copyright &copy; 2025 Bot121. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
