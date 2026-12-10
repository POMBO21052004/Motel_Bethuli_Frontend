import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X, UserCircle, UserPlus, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const isFr = i18n.language.startsWith('fr');
  const isHome = location.pathname === '/';
  // Sur l'accueil, le header démarre transparent sur le héros puis se "solidifie" au scroll.
  const transparentMode = isHome && !scrolled && !isMenuOpen;

  const toggleLanguage = () => {
    const newLang = isFr ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Determine the dashboard route based on role
  const getDashboardPath = () => {
    switch (user?.role) {
      case 'admin': return '/admin/dashboard';
      case 'receptionniste': return '/reception/dashboard';
      default: return '/client/dashboard';
    }
  };

  const getDashboardLabel = () => {
    switch (user?.role) {
      case 'admin': return isFr ? 'Espace Admin' : 'Admin Space';
      case 'receptionniste': return isFr ? 'Espace Réception' : 'Reception Space';
      default: return isFr ? 'Mon Espace' : 'My Space';
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/rooms', label: t('rooms') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ];

  const textTone = transparentMode ? 'text-white' : 'text-slate-600 dark:text-slate-300';
  const iconTone = transparentMode ? 'text-white/80 hover:text-amber-300' : 'text-slate-500 hover:text-amber-500';

  // ---- Auth buttons (Desktop) ----
  const AuthButtons = ({ isMobile = false }) => {
    const base = isMobile ? 'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors' : 'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all';

    if (isAuthenticated && user) {
      return (
        <div className={isMobile ? 'space-y-3' : 'flex items-center gap-3'}>
          {!isMobile && (
            <span className={`text-sm font-medium ${textTone}`}>
              {isFr ? 'Bonjour,' : 'Hello,'} <span className="text-amber-500 font-semibold">{user.prenom}</span>
            </span>
          )}
          <Link
            to={getDashboardPath()}
            className={`${base} bg-amber-500 text-white hover:bg-amber-600 shadow-md shadow-amber-500/20`}
          >
            <LayoutDashboard className="h-4 w-4" />
            {getDashboardLabel()}
          </Link>
          <button
            onClick={handleLogout}
            className={`${base} border ${transparentMode ? 'border-white/30 text-white hover:bg-white/10' : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-red-500 hover:border-red-300'}`}
          >
            <LogOut className="h-4 w-4" />
            {isFr ? 'Déconnexion' : 'Logout'}
          </button>
        </div>
      );
    }

    return (
      <div className={isMobile ? 'space-y-3' : 'flex items-center gap-3'}>
        <Link
          to="/login"
          className={`${base} border ${transparentMode ? 'border-white/40 text-white hover:bg-white/10' : 'border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10'}`}
        >
          <UserCircle className="h-4 w-4" />
          {isFr ? 'Se connecter' : 'Login'}
        </Link>
        <Link
          to="/register"
          className={`${base} bg-amber-500 text-white hover:bg-amber-600 shadow-md shadow-amber-500/20`}
        >
          <UserPlus className="h-4 w-4" />
          {isFr ? "S'inscrire" : 'Register'}
        </Link>
      </div>
    );
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          transparentMode
            ? 'bg-gradient-to-b from-black/55 via-black/20 to-transparent'
            : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-amber-500/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                <span className={`text-2xl font-serif font-bold tracking-tight transition-colors ${transparentMode ? 'text-white' : 'text-slate-800 dark:text-white'}`}>
                  Motel <span className="text-amber-500 group-hover:text-amber-400 transition-colors">Bethuli</span>
                </span>
              </Link>
              {/* Desktop Nav Links */}
              <div className="hidden sm:ml-10 sm:flex sm:items-center sm:space-x-8">
                {navLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={`link-underline py-1 text-sm font-semibold uppercase tracking-wide transition-colors ${
                      location.pathname === to
                        ? `is-active text-amber-500`
                        : `${textTone} hover:text-amber-500`
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Right Actions */}
            <div className="hidden sm:flex sm:items-center gap-3">
              <button
                  onClick={toggleTheme}
                  className={`flex items-center space-x-1 transition-colors px-2 py-1 rounded-md ${iconTone}`}
                  title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
              >
                  {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={toggleLanguage}
                className={`flex items-center space-x-1 transition-colors px-2 py-1 rounded-md ${iconTone}`}
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase text-xs font-semibold">{i18n.language.substring(0, 2)}</span>
              </button>
              <AuthButtons />
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                type="button"
                onClick={toggleMenu}
                className={`inline-flex items-center justify-center p-2 rounded-md transition-colors focus:outline-none ${transparentMode ? 'text-white' : 'text-slate-500 dark:text-slate-300'} hover:text-amber-500`}
              >
                <span className="sr-only">Open main menu</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink-950/60 backdrop-blur-sm z-50 sm:hidden"
            onClick={toggleMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar — slides from the RIGHT */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-white dark:bg-slate-900 shadow-xl transform transition-transform duration-300 ease-in-out sm:hidden flex flex-col ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-gray-100 dark:border-slate-700">
          <span className="text-xl font-serif font-bold text-slate-800 dark:text-white">
            Motel <span className="text-amber-500">Bethuli</span>
          </span>
          <button
            type="button"
            onClick={toggleMenu}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 focus:outline-none"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Sidebar greeting if logged in */}
        {isAuthenticated && user && (
          <div className="px-4 pt-4 pb-2">
            <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 rounded-lg px-3 py-2.5">
              <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                {isFr ? 'Connecté en tant que' : 'Logged in as'}
              </p>
              <p className="text-sm font-bold text-amber-900 dark:text-amber-200">{user.prenom} {user.nom}</p>
              <p className="text-[10px] text-amber-600 dark:text-amber-400 capitalize">{user.role}</p>
            </div>
          </div>
        )}

        {/* Sidebar Links */}
        <div className="px-4 pt-4 pb-6 space-y-1 flex-grow overflow-y-auto">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                location.pathname === to
                  ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  : 'text-slate-800 dark:text-slate-200 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-slate-700 space-y-3">
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 hover:text-amber-500 transition-colors w-full px-3 py-2.5 rounded-md hover:bg-amber-50 dark:hover:bg-amber-500/10 font-medium"
          >
            {isDark ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5" />}
            <span>{isDark ? 'Mode clair' : 'Mode sombre'}</span>
          </button>
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 hover:text-amber-500 transition-colors w-full px-3 py-2.5 rounded-md hover:bg-amber-50 dark:hover:bg-amber-500/10 font-medium"
          >
            <Globe className="h-5 w-5" />
            <span>Langue ({i18n.language.substring(0, 2).toUpperCase()})</span>
          </button>
          <AuthButtons isMobile={true} />
        </div>
      </div>
    </>
  );
};

export default Navbar;
