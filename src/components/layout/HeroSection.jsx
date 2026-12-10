import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Search, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import slide1 from '../../assets/slides/slide1.png';
import slide2 from '../../assets/slides/slide2.png';
import slide3 from '../../assets/slides/slide3.png';
import slide4 from '../../assets/slides/slide4.png';
import slide5 from '../../assets/slides/slide5.png';

const SLIDE_DURATION = 6500;

const HeroSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const slides = [
    { image: slide1, title: t('slide1_title'), titleHighlight: t('slide1_highlight'), subtitle: t('slide1_subtitle') },
    { image: slide2, title: t('slide2_title'), titleHighlight: t('slide2_highlight'), subtitle: t('slide2_subtitle') },
    { image: slide3, title: t('slide3_title'), titleHighlight: t('slide3_highlight'), subtitle: t('slide3_subtitle') },
    { image: slide4, title: t('slide4_title'), titleHighlight: t('slide4_highlight'), subtitle: t('slide4_subtitle') },
    { image: slide5, title: t('slide5_title'), titleHighlight: t('slide5_highlight'), subtitle: t('slide5_subtitle') },
  ];
  const [current, setCurrent] = useState(0);
  const [searchParams, setSearchParams] = useState({
    startDate: '',
    endDate: ''
  });

  const goToSlide = (idx) => setCurrent(idx);
  const prevSlide = () => goToSlide(current === 0 ? slides.length - 1 : current - 1);
  const nextSlide = () => goToSlide(current === slides.length - 1 ? 0 : current + 1);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/rooms?start_date=${searchParams.startDate}&end_date=${searchParams.endDate}`);
  };

  return (
    <div className="relative h-[94vh] min-h-[640px] flex items-center justify-center overflow-hidden bg-ink-950">

      {/* Background Slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
          <div className="absolute inset-0 bg-grain opacity-40" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 z-30 p-2.5 rounded-full bg-white/10 hover:bg-amber-500/80 border border-white/20 text-white transition-all backdrop-blur-sm"
        aria-label="Slide précédent"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 z-30 p-2.5 rounded-full bg-white/10 hover:bg-amber-500/80 border border-white/20 text-white transition-all backdrop-blur-sm"
        aria-label="Slide suivant"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <span className="motif-divider text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-5 rise">
          Motel Bethuli
        </span>

        {/* Animated Title */}
        <div className="mb-10 min-h-[120px] sm:min-h-[160px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${current}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight drop-shadow-2xl"
            >
              {slides[current].title}{' '}
              <span className="text-gold-gradient italic">{slides[current].titleHighlight}</span>
            </motion.h1>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${current}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-5 text-lg sm:text-xl text-slate-200/90 max-w-2xl font-light"
            >
              {slides[current].subtitle}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="w-full max-w-4xl bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl ring-1 ring-black/5 p-2.5 flex flex-col md:flex-row items-stretch gap-2"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl transition-colors">
            <Calendar className="h-5 w-5 text-amber-500 flex-shrink-0" />
            <div className="flex flex-col w-full text-left">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">{t('arrival')}</span>
              <input
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                className="bg-transparent border-none focus:outline-none text-slate-800 dark:text-white font-semibold text-sm w-full p-0 [color-scheme:light] dark:[color-scheme:dark]"
                value={searchParams.startDate}
                onChange={(e) => setSearchParams({...searchParams, startDate: e.target.value})}
              />
            </div>
          </div>
          <div className="flex-1 flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl transition-colors">
            <Calendar className="h-5 w-5 text-amber-500 flex-shrink-0" />
            <div className="flex flex-col w-full text-left">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">{t('departure')}</span>
              <input
                type="date"
                required
                min={searchParams.startDate || new Date().toISOString().split('T')[0]}
                className="bg-transparent border-none focus:outline-none text-slate-800 dark:text-white font-semibold text-sm w-full p-0 [color-scheme:light] dark:[color-scheme:dark]"
                value={searchParams.endDate}
                onChange={(e) => setSearchParams({...searchParams, endDate: e.target.value})}
              />
            </div>
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl transition-colors shadow-lg shadow-amber-500/30 whitespace-nowrap"
          >
            <Search className="h-5 w-5" />
            {t('search')}
          </motion.button>
        </form>

        {/* Slide Indicators — barres de progression */}
        <div className="flex gap-2 mt-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className="relative h-[3px] w-10 rounded-full bg-white/25 overflow-hidden"
            >
              {idx === current && (
                <motion.span
                  key={current}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                  className="absolute inset-y-0 left-0 bg-amber-400"
                />
              )}
              {idx < current && <span className="absolute inset-0 bg-amber-400/70" />}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/60"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </div>
  );
};

export default HeroSection;
