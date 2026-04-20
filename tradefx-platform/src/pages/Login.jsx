import { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    memberId: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="card p-8 animate-scale-in">
          {/* Logo/Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-accent-blue mb-2">BOT121</h2>
            <h3 className="text-2xl font-bold text-text-primary mb-2">Welcome Back</h3>
            <p className="text-text-secondary">Sign in to your BOT121 account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="memberId" className="block text-sm font-semibold text-text-primary mb-2">
                Member ID
              </label>
              <input
                type="text"
                id="memberId"
                name="memberId"
                value={formData.memberId}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-bg border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all text-text-primary"
                placeholder="Enter your Member ID"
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
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  className="h-4 w-4 text-accent-blue focus:ring-accent-blue border-white/10 rounded bg-dark-bg"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-text-secondary">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-accent-blue hover:text-accent-blue-light transition-colors">
                  Forgot Password?
                </a>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-accent-blue hover:text-accent-blue-light transition-colors">
                Create one here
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

export default Login;
