import { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register:', formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="card p-8 animate-scale-in">
          {/* Logo/Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-accent-blue mb-2">BOT121</h2>
            <h3 className="text-2xl font-bold text-text-primary mb-2">Create Account</h3>
            <p className="text-text-secondary">Join thousands of successful traders</p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-text-primary mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-text-primary mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-text-primary mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-text-primary mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-text-primary mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Confirm your password"
              />
            </div>

            <div className="flex items-start">
              <input
                id="agreeTerms"
                name="agreeTerms"
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={handleChange}
                required
                className="h-4 w-4 mt-1 text-accent-blue focus:ring-accent-blue border-white/10 rounded bg-dark-bg"
              />
              <label htmlFor="agreeTerms" className="ml-2 block text-sm text-text-secondary">
                I agree to the{' '}
                <a href="#" className="text-accent-blue hover:text-accent-blue-light font-medium">
                  Terms and Conditions
                </a>{' '}
                and{' '}
                <a href="#" className="text-accent-blue hover:text-accent-blue-light font-medium">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full">
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-text-secondary">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-accent-blue hover:text-accent-blue-light transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-text-secondary hover:text-text-primary transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
