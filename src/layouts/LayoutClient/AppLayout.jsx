import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import BottomNav from './BottomNav';
import RightSidebar from './RightSidebar';

export default function LayoutClient() {
    const [showNotifications, setShowNotifications] = useState(false);
    const location = useLocation();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex flex-col">
            <Header
                onToggleNotifications={() => setShowNotifications(v => !v)}
                showNotifications={showNotifications}
            />

            {/* Content: pad-bottom only on mobile for BottomNav */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-8 transition-all duration-300">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Mobile bottom navigation */}
            <BottomNav />

            {/* Notification panel */}
            <div className={`fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 transition-transform duration-300 ease-in-out z-50 ${showNotifications ? 'translate-x-0' : 'translate-x-full'}`}
                style={{ boxShadow: showNotifications ? '-8px 0 30px -8px rgba(0,0,0,0.12)' : 'none' }}
            >
                <RightSidebar onClose={() => setShowNotifications(false)} />
            </div>

            {showNotifications && (
                <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-40" onClick={() => setShowNotifications(false)} />
            )}
        </div>
    );
}
