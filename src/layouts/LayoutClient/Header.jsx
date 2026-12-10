import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Bell, LogOut, Sun, Moon, ChevronDown, User } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getImageUrl } from '../../utils/getImageUrl.jsx';
import logo from '../../assets/logo.png';

export default function Header({ onToggleNotifications, showNotifications }) {
    const { user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const { unreadCount } = useNotification();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = async () => {
        setDropdownOpen(false);
        await logout();
        navigate('/login', { replace: true });
    };

    const fullName = `${user?.prenom || ''} ${user?.nom || ''}`.trim() || 'Client';
    const initials = fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const navLinks = [
        { path: '/client/dashboard', label: 'Accueil' },
        { path: '/client/rooms', label: 'Chambres' },
        { path: '/client/reservations', label: 'Mes Réservations' },
        // { path: '/client/ratings', label: 'Mes Avis' },
    ];

    return (
        <header className="w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-amber-500/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link to="/client/dashboard" className="flex-shrink-0 flex items-center gap-2 group">
                    <img src={logo} alt="Motel Bethuli" className="h-12 w-auto object-contain" />
                    <span className="font-serif font-bold text-2xl text-slate-800 dark:text-white tracking-tight hidden sm:block">
                        Motel <span className="text-amber-500 group-hover:text-amber-400 transition-colors">Bethuli</span>
                    </span>
                </Link>

                {/* Nav links — centered */}
                <nav className="hidden md:flex items-center h-full gap-1">
                    {navLinks.map(({ path, label }) => (
                        <NavLink
                            key={path}
                            to={path}
                            className={({ isActive }) =>
                                `inline-flex items-center h-full px-4 text-sm font-semibold uppercase tracking-wide border-b-2 transition-colors duration-150 ` +
                                (isActive
                                    ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-500')
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Right actions */}
                <div className="flex items-center gap-2 flex-shrink-0">

                    {/* Theme toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors"
                        title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {/* Bell */}
                    <button
                        onClick={onToggleNotifications}
                        className={`relative p-2 rounded-lg transition-colors ${
                            showNotifications
                                ? 'text-amber-500 bg-amber-50 dark:bg-amber-500/10'
                                : 'text-slate-500 dark:text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10'
                        }`}
                        title="Notifications"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-white text-[10px] font-bold leading-none">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </button>

                    {/* Profile dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setDropdownOpen(prev => !prev)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors"
                        >
                            {/* Avatar */}
                            {user?.photo ? (
                                <img
                                    src={getImageUrl(user.photo)}
                                    alt={fullName}
                                    className="h-7 w-7 rounded-lg object-cover ring-1 ring-amber-500/30"
                                />
                            ) : (
                                <span className="h-7 w-7 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center">
                                    {initials}
                                </span>
                            )}
                            <span className="hidden sm:block text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[120px] truncate">
                                {fullName}
                            </span>
                            <ChevronDown
                                size={14}
                                className={`text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {/* Dropdown menu */}
                        <AnimatePresence>
                            {dropdownOpen && (
                                <>
                                    {/* Backdrop */}
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setDropdownOpen(false)}
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 py-1.5 z-20 overflow-hidden"
                                    >
                                        <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-700">
                                            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Mon compte</p>
                                            <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{fullName}</p>
                                            {user?.email && (
                                                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{user.email}</p>
                                            )}
                                        </div>
                                        <Link
                                            to="/client/profile"
                                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                                            onClick={() => setDropdownOpen(false)}
                                        >
                                            <User size={15} />
                                            Mon Profil
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                                        >
                                            <LogOut size={15} />
                                            Se déconnecter
                                        </button>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </header>
    );
}
