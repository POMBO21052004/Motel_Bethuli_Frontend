import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative bg-noir text-slate-300 pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-grain" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand & About */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Motel <span className="text-amber-400">Bethuli</span>
            </h3>
            <p className="text-slate-400 mb-5 leading-relaxed">
              {t('about_us_desc')}
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/people/Bethuli-Cameroun/100066837856915/#" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-slate-400 hover:text-amber-400 hover:border-amber-400/50 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-slate-400 hover:text-amber-400 hover:border-amber-400/50 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-slate-400 hover:text-amber-400 hover:border-amber-400/50 transition-colors">
                <span className="sr-only">Twitter / X</span>
                <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-5">{t('quick_links')}</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-slate-400 hover:text-white hover:pl-1 transition-all inline-block">{t('home')}</Link></li>
              <li><Link to="/rooms" className="text-slate-400 hover:text-white hover:pl-1 transition-all inline-block">{t('rooms')}</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-white hover:pl-1 transition-all inline-block">{t('about')}</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white hover:pl-1 transition-all inline-block">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-5">{t('contact_info')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 text-amber-400 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400">{t('address_value')}</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 text-amber-400 mr-3 flex-shrink-0" />
                <a href="tel:+237673445682" className="text-slate-400 hover:text-white transition-colors">+237 673 445 682</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 text-amber-400 mr-3 flex-shrink-0" />
                <a href="mailto:motelbethulipk12@gmail.com" className="text-slate-400 hover:text-white transition-colors">motelbethulipk12@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Motel Bethuli. {t('copyright')}
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <a href="#" className="hover:text-amber-400 transition-colors">{t('legal_notice')}</a>
            <a href="#" className="hover:text-amber-400 transition-colors">{t('privacy_policy')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
