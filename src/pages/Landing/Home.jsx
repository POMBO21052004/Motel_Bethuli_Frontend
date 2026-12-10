import React, { useEffect, useState } from 'react';
import HeroSection from '../../components/layout/HeroSection';
import TestimonialSlider from '../../components/ui/TestimonialSlider';
import Reveal from '../../components/common/Reveal';
import CountUp from '../../components/common/CountUp';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Map, Clock, Sparkles, BedDouble, ChevronRight, Loader2, Users, Star, Hotel } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import roomService from '../../services/roomService';
import { getImageUrl } from '../../utils/getImageUrl';
import RoomCard from '../../components/admin/room/RoomCard';
import slide1 from '../../assets/slides/slide1.png';

const STATS = [
  { icon: BedDouble, value: 15, suffix: '+', label: 'Chambres confortables' },
  { icon: Users, value: 500, suffix: '+', label: 'Clients satisfaits' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Accueil & assistance' },
  { icon: Star, value: 4.8, suffix: '/5', label: 'Note moyenne clients', decimals: 1 },
];

const Home = () => {
  const { t } = useTranslation();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedRooms = async () => {
      try {
        const response = await roomService.publicIndex({ limit: 3 });
        setRooms(response.data.data || []);
      } catch (err) {
        console.error('Erreur chargement chambres:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedRooms();
  }, []);

  const whyItems = [
    { icon: Sparkles, title: t('comfort'), desc: t('comfort_desc') },
    { icon: Map, title: t('location'), desc: t('location_desc') },
    { icon: Clock, title: t('support'), desc: t('support_desc') },
    { icon: ShieldCheck, title: 'Sécurité Optimale', desc: "Surveillance 24/7 et accès sécurisé pour votre tranquillité d'esprit." },
  ];

  return (
    <>
      <HeroSection />

      {/* Stats strip */}
      <div className="relative bg-ink-950 -mt-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={idx * 0.1} className="text-center">
                  <div className="flex items-center justify-center gap-2 text-amber-400 mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-white">
                    <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
                  </div>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-400 mt-1.5 font-semibold">
                    {stat.label}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Featured Rooms */}
      <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <span className="motif-divider text-amber-500 text-xs font-bold uppercase tracking-[0.25em] justify-center mb-3">
            Sélection
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-4xl">
            {t('featured_rooms')}
          </h2>
          <p className="mt-4 text-base text-gray-500 dark:text-slate-400 max-w-xl mx-auto">
            {t('featured_rooms_subtitle')}
          </p>
        </Reveal>

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            <BedDouble className="w-12 h-12 mx-auto text-amber-400 mb-4" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">{t('no_rooms')}</p>
            <p className="text-sm text-slate-400 mt-1">{t('no_rooms_subtitle')}</p>
          </div>
        ) : (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, idx) => (
              <Reveal key={room.id} delay={idx * 0.1}>
                <RoomCard room={room} isAdmin={false} />
              </Reveal>
            ))}
          </div>
        )}

        {/* View all rooms */}
        {rooms.length > 0 && (
          <Reveal className="text-center mt-12">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 px-7 py-3 border-2 border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white rounded-xl font-bold text-sm transition-all"
            >
              {t('view_all_rooms')}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </Reveal>
        )}
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-slate-50 dark:bg-slate-900/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="motif-divider text-amber-500 text-xs font-bold uppercase tracking-[0.25em] justify-center mb-3">
              L'expérience Bethuli
            </span>
            <h2 className="font-serif text-3xl font-bold text-slate-800 dark:text-white sm:text-4xl">
              {t('why_choose_us')}
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t('why_desc')}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700 text-center h-full overflow-hidden group"
                  >
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-0 group-hover:w-2/3 bg-amber-500 transition-all duration-500 rounded-full" />
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-amber-50 dark:bg-amber-500/10 mb-6 group-hover:shadow-gold transition-shadow">
                      <Icon className="h-8 w-8 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{item.title}</h3>
                    <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Call to Action (CTA) */}
      <div className="relative bg-ink-950 py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={slide1}
            alt="Motel Bethuli ambiance"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/80 to-ink-950" />
          <div className="absolute inset-0 bg-grain" />
        </div>
        <Reveal className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Hotel className="w-10 h-10 text-amber-400 mx-auto mb-5 float-soft" />
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl mb-4">
            {t('cta_title')}
          </h2>
          <p className="text-lg text-slate-300 mb-9 max-w-xl mx-auto">
            {t('cta_desc')}
          </p>
          <Link
            to="/rooms"
            className="glow-pulse inline-flex items-center justify-center gap-2 px-9 py-4 text-base font-bold rounded-full text-ink-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-xl"
          >
            {t('book_now')}
            <ChevronRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>

      {/* Testimonials Section */}
      <TestimonialSlider />
    </>
  );
};

export default Home;
