import { useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CardNav from '../components/CardNav';
import HeroSection from '../components/HeroSection';
import logo from '../assets/logo.svg';

/**
 * LandingPage - Main landing page with hero section and navigation
 */
const LandingPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect to dashboard if user is already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const navItems = [
    {
      label: 'Features',
      bgColor: '#1e293b',
      textColor: '#ffffff',
      links: [
        { label: 'Real-time Updates', href: '#features', ariaLabel: 'View real-time weather updates' },
        { label: 'Interactive Maps', href: '#maps', ariaLabel: 'Explore weather maps' },
      ]
    },
    {
      label: 'Locations',
      bgColor: '#0f172a',
      textColor: '#ffffff',
      links: [
        { label: 'Worldwide Coverage', href: '#locations', ariaLabel: 'View worldwide coverage' },
        { label: 'Save Favorites', href: '#favorites', ariaLabel: 'Save your favorite locations' },
      ]
    },
    {
      label: 'Resources',
      bgColor: '#1e3a8a',
      textColor: '#ffffff',
      links: [
        { label: 'API Documentation', href: '#docs', ariaLabel: 'Read API documentation' },
        { label: 'Support', href: '#support', ariaLabel: 'Get support' },
      ]
    }
  ];

  // Don't show landing page if user is logged in
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-900 to-gray-800 text-white relative">
      <CardNav
        logo={logo}
        logoAlt="WeatherApp Logo"
        items={navItems}
        ease="power3.out"
        baseColor="#0f172a"
        menuColor="#60a5fa"
        buttonBgColor="#3b82f6"
        buttonTextColor="#ffffff"
      />

      <HeroSection />

      {/* Additional sections can be added here */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            Why Choose <span className="text-blue-500">WeatherApp</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Accurate Data',
                description: 'Get precise weather information powered by advanced meteorological APIs',
                icon: '🎯'
              },
              {
                title: 'Global Coverage',
                description: 'Access weather data for any location worldwide, from major cities to remote areas',
                icon: '🌍'
              },
              {
                title: 'User Friendly',
                description: 'Beautiful, intuitive interface designed for the best user experience',
                icon: '✨'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:bg-gray-800/70 transition-colors">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 WeatherApp. All rights reserved.</p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link>
            <Link to="/register" className="hover:text-blue-400 transition-colors">Register</Link>
            <a href="#support" className="hover:text-blue-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
