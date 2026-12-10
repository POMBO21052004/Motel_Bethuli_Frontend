import React from 'react';
import { motion } from 'framer-motion';

/**
 * Bandeau d'en-tête immersif, réutilisé en haut des pages publiques
 * (Chambres, À Propos, Contact) pour une identité cohérente avec le héros
 * de l'accueil.
 */
const PageBanner = ({ image, eyebrow, title, subtitle, height = 'h-[42vh] min-h-[320px]' }) => {
  return (
    <div className={`relative ${height} flex items-end overflow-hidden bg-ink-950`}>
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover ken-burns" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
      <div className="absolute inset-0 bg-grain opacity-50" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {eyebrow && (
            <span className="motif-divider text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              {eyebrow}
            </span>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight drop-shadow-xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-slate-200/90 max-w-2xl font-light">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PageBanner;
