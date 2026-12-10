import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Shirt, Scissors, CheckCircle, ChevronRight } from 'lucide-react';
import Reveal from '../../components/common/Reveal';
import PageBanner from '../../components/common/PageBanner';
import aboutImg from '../../assets/about.png';
import bannerImg from '../../assets/slides/slide4.png';

const About = () => {
  const { t } = useTranslation();

  const features = [
    t('feature_ac'),
    t('feature_events'),
    t('feature_catering'),
    t('feature_parking'),
  ];

  return (
    <div className="w-full">
      <PageBanner
        image={bannerImg}
        eyebrow="Notre histoire"
        title={t('about_us_title')}
        subtitle="Une adresse pensée pour le repos, l'élégance discrète et l'hospitalité sincère."
        height="h-[36vh] min-h-[260px]"
      />

      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Intro Section */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
        <Reveal direction="right">
          <p className="text-lg text-gray-600 dark:text-slate-400 mb-6 leading-relaxed">{t('about_intro1')}</p>
          <p className="text-lg text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">{t('about_intro2')}</p>

          <ul className="space-y-4">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center text-gray-700 dark:text-slate-300">
                <CheckCircle className="h-5 w-5 text-amber-500 mr-3 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal direction="left" delay={0.15} className="mt-12 lg:mt-0">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <img
              src={aboutImg}
              alt="Motel Bethuli — Chambre de luxe"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/50 to-transparent"></div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
          </div>
        </Reveal>
      </div>

      {/* Values Section */}
      <Reveal className="mt-24 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-8 md:p-12 border border-gray-100 dark:border-slate-700">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-slate-800 dark:text-white">{t('our_values')}</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100 dark:border-slate-700">
              <span className="text-2xl">🌟</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{t('value_excellence')}</h3>
            <p className="text-gray-600 dark:text-slate-400">{t('value_excellence_desc')}</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100 dark:border-slate-700">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{t('value_hospitality')}</h3>
            <p className="text-gray-600 dark:text-slate-400">{t('value_hospitality_desc')}</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100 dark:border-slate-700">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{t('value_integrity')}</h3>
            <p className="text-gray-600 dark:text-slate-400">{t('value_integrity_desc')}</p>
          </div>
        </div>
      </Reveal>

      {/* Services Section */}
      <div className="mt-24">
        <Reveal className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-slate-800 dark:text-white">{t('services')}</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">{t('services_subtitle')}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Laundry */}
          <Reveal direction="right" className="flex flex-col md:flex-row bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:w-1/3 bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center p-8">
              <Shirt className="h-16 w-16 text-amber-500" />
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">{t('laundry')}</h3>
              <p className="text-gray-600 dark:text-slate-400">{t('laundry_detail')}</p>
            </div>
          </Reveal>

          {/* Hair Salon */}
          <Reveal direction="left" className="flex flex-col md:flex-row bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:w-1/3 bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center p-8">
              <Scissors className="h-16 w-16 text-amber-500" />
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">{t('salon')}</h3>
              <p className="text-gray-600 dark:text-slate-400">{t('salon_detail')}</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Closing CTA */}
      <Reveal className="relative mt-24 rounded-2xl overflow-hidden bg-ink-950 px-8 py-14 text-center">
        <div className="absolute inset-0 bg-grain opacity-50" />
        <div className="relative">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
            Envie de découvrir le Motel Bethuli par vous-même ?
          </h2>
          <p className="text-slate-300 mb-7 max-w-xl mx-auto">
            Consultez nos chambres disponibles et réservez votre séjour en quelques instants.
          </p>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-ink-950 font-bold rounded-full shadow-lg transition-colors"
          >
            Voir nos chambres <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>
      </div>
    </div>
  );
};

export default About;
