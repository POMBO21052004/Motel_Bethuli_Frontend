import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Send, Clock } from 'lucide-react';
import Reveal from '../../components/common/Reveal';
import PageBanner from '../../components/common/PageBanner';
import bannerImg from '../../assets/slides/slide5.png';

const Contact = () => {
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t('message_sent'));
  };

  const inputClass = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 p-3 text-slate-800 dark:text-white outline-none transition-all";

  return (
    <div className="w-full">
      <PageBanner
        image={bannerImg}
        eyebrow="À votre écoute"
        title={t('contact_us_title')}
        subtitle={t('contact_subtitle')}
        height="h-[36vh] min-h-[260px]"
      />

      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info Cards */}
          <Reveal direction="right" className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-start hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="bg-amber-50 dark:bg-amber-500/10 p-3 rounded-xl mr-4 shrink-0">
                <MapPin className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">{t('our_address')}</h3>
                <p className="text-gray-600 dark:text-slate-400 whitespace-pre-line">{t('address_value')}</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-start hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="bg-amber-50 dark:bg-amber-500/10 p-3 rounded-xl mr-4 shrink-0">
                <Phone className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">{t('phone')}</h3>
                <a href="tel:+237673445682" className="text-gray-600 dark:text-slate-400 hover:text-amber-500 transition-colors">+237 673 44 56 82</a>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-start hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="bg-amber-50 dark:bg-amber-500/10 p-3 rounded-xl mr-4 shrink-0">
                <Mail className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">{t('email')}</h3>
                <p className="text-gray-600 dark:text-slate-400">contact@motelbethuli.com<br/>reservation@motelbethuli.com</p>
              </div>
            </div>

            <div className="bg-ink-950 p-6 rounded-2xl shadow-sm flex items-start relative overflow-hidden">
              <div className="absolute inset-0 bg-grain opacity-50" />
              <div className="relative flex items-start w-full">
                <div className="bg-amber-500/15 p-3 rounded-xl mr-4 shrink-0">
                  <Clock className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Horaires d'accueil</h3>
                  <p className="text-slate-300">Réception ouverte 24h/24, 7j/7</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal direction="left" delay={0.1} className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
            <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-white mb-6">{t('send_us_message')}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">{t('full_name')}</label>
                  <input
                    type="text"
                    id="name"
                    className={inputClass}
                    placeholder={t('full_name_placeholder')}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">{t('email_address')}</label>
                  <input
                    type="email"
                    id="email"
                    className={inputClass}
                    placeholder={t('email_placeholder')}
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">{t('subject')}</label>
                <input
                  type="text"
                  id="subject"
                  className={inputClass}
                  placeholder={t('subject_placeholder')}
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">{t('message')}</label>
                <textarea
                  id="message"
                  rows={5}
                  className={inputClass}
                  placeholder={t('message_placeholder')}
                  required
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-amber-500 text-white font-semibold rounded-xl shadow-md shadow-amber-500/20 hover:bg-amber-600 hover:-translate-y-0.5 transition-all"
                >
                  <Send className="w-4 h-4" />
                  {t('send_message')}
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={0.1} className="mt-10 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 h-80">
          <iframe
            title="Localisation Motel Bethuli"
            src="https://www.google.com/maps?q=PK12+Entr%C3%A9e+Fokoua+Michel,+Douala,+Cameroun&output=embed"
            className="w-full h-full border-0 grayscale-[20%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
