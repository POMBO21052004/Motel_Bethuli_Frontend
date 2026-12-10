import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Users, BedDouble, MapPin, CalendarDays,
    ChevronLeft, ChevronRight, Loader2,
    Star, CheckCircle, AlertTriangle, ShieldCheck, Clock, BadgeCheck, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import roomService from '../../services/roomService';
import { RoomModel } from '../../models/RoomModel';
import { getImageUrl } from '../../utils/getImageUrl';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import Reveal from '../../components/common/Reveal';

const TRUST_BADGES = [
    { icon: ShieldCheck, label: 'Paiement sécurisé' },
    { icon: Clock, label: 'Accueil 24h/24' },
    { icon: BadgeCheck, label: 'Chambre vérifiée' },
];

const RoomDetail = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    // Booking form
    const today = new Date().toISOString().split('T')[0];
    const getNextDay = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        d.setDate(d.getDate() + 1);
        return d.toISOString().split('T')[0];
    };
    const tomorrow = getNextDay(today);
    const [form, setForm] = useState({ reservation_date: today, end_date: tomorrow });
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);
    const [availMsg, setAvailMsg] = useState(null);

    // Debounced availability check (public, no auth needed)
    useEffect(() => {
        if (!form.reservation_date || !form.end_date) { setAvailMsg(null); return; }
        if (form.end_date < form.reservation_date) { setAvailMsg(null); return; }

        setAvailMsg({ type: 'checking', text: t('checking_availability') });
        let cancelled = false;

        const timer = setTimeout(async () => {
            try {
                const res = await roomService.publicCheckAvailability({
                    room_id: id,
                    reservation_date: form.reservation_date,
                    end_date: form.end_date,
                });
                if (cancelled) return;
                const data = res.data;
                if (data.available) {
                    setAvailMsg({ type: 'success', text: data.message, price: data.price, days: data.days });
                } else {
                    const dateInfo = data.from ? ` (du ${new Date(data.from).toLocaleDateString('fr-FR')} au ${new Date(data.until).toLocaleDateString('fr-FR')})` : '';
                    setAvailMsg({ type: 'error', text: data.message + dateInfo });
                }
            } catch {
                if (!cancelled) setAvailMsg(null);
            }
        }, 500);

        return () => { cancelled = true; clearTimeout(timer); };
    }, [id, form.reservation_date, form.end_date, t]);

    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const response = await roomService.publicShow(id);
                setRoom(response.data.data);
            } catch (err) {
                console.error(err);
                navigate('/rooms');
            } finally {
                setLoading(false);
            }
        };
        fetchRoom();
    }, [id, navigate]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-amber-500 mb-4" />
                <p className="text-sm font-medium text-slate-400">{t('loading_room')}</p>
            </div>
        );
    }

    if (!room) return null;

    // ── Images ──
    const images = room.images && room.images.length > 0
        ? room.images.map(img => getImageUrl(img.image_path))
        : [];

    const floorLabel = Number(room.floor) === 0 ? t('ground_floor') : `${t('floor')} ${room.floor}`;

    const handleBook = (e) => {
        e.preventDefault();
        if (!user) {
            setShowLoginPrompt(true);
        } else {
            navigate(`/client/rooms/${room.id}`);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8 rise">
            {/* Login Prompt Modal */}
            <AnimatePresence>
                {showLoginPrompt && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-sm"
                        onClick={() => setShowLoginPrompt(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 12 }}
                            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
                        >
                            <button
                                onClick={() => setShowLoginPrompt(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                aria-label="Fermer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <div className="mx-auto mb-5 flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-500/10">
                                <Users className="w-8 h-8 text-amber-500" />
                            </div>
                            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">{t('login_required')}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                                {t('login_prompt')}
                            </p>
                            <div className="space-y-3">
                                <button onClick={() => navigate('/login')} className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-md shadow-amber-500/20 transition-colors">
                                    {t('login')}
                                </button>
                                <button onClick={() => navigate('/register')} className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-colors">
                                    {t('create_account')}
                                </button>
                                <button onClick={() => setShowLoginPrompt(false)} className="w-full py-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium text-sm transition-colors mt-1">
                                    {t('cancel')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Back button */}
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors mb-6 group"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t('back_to_rooms')}
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                {/* ── Left : Gallery + Description ── */}
                <div className="lg:col-span-3 space-y-6">

                    {/* Gallery */}
                    <Reveal direction="right" className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700">
                        {/* Main image */}
                        <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-900">
                            <AnimatePresence mode="wait">
                                {images.length > 0 ? (
                                    <motion.img
                                        key={activeImage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.35 }}
                                        src={images[activeImage]}
                                        alt={room.name}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <BedDouble className="w-16 h-16 text-slate-300 dark:text-slate-600" />
                                    </div>
                                )}
                            </AnimatePresence>
                            {/* Status badge */}
                            <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm backdrop-blur-md ${RoomModel.getStatusColor(room.status)}`}>
                                {RoomModel.getStatusLabel(room.status)}
                            </div>
                            {/* Nav arrows */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={() => setActiveImage(i => (i - 1 + images.length) % images.length)}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-amber-500/80 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setActiveImage(i => (i + 1) % images.length)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-amber-500/80 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                    {/* Dots */}
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                                        {images.map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setActiveImage(i)}
                                                className={`h-2 rounded-full transition-all ${i === activeImage ? 'bg-amber-400 w-5' : 'bg-white/60 hover:bg-white w-2'}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-2 p-3 overflow-x-auto">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImage ? 'border-amber-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-90'}`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </Reveal>

                    {/* Trust badges */}
                    <Reveal direction="right" delay={0.05} className="grid grid-cols-3 gap-3">
                        {TRUST_BADGES.map(({ icon: Icon, label }) => (
                            <div key={label} className="flex flex-col items-center text-center gap-1.5 bg-white dark:bg-slate-800 rounded-xl py-4 px-2 border border-slate-100 dark:border-slate-700 shadow-sm">
                                <Icon className="w-5 h-5 text-amber-500" />
                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 leading-tight">{label}</span>
                            </div>
                        ))}
                    </Reveal>

                    {/* Description */}
                    <Reveal direction="right" delay={0.1} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                        <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
                            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                            {t('description')}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                            {room.description_fr || t('no_description')}
                        </p>
                    </Reveal>

                    {/* Inclus */}
                    <Reveal direction="right" delay={0.15} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                        <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-4">{t('included')}</h2>
                        {room.features && room.features.length > 0 ? (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
                                {room.features.map(item => (
                                    <li key={item} className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-slate-500 dark:text-slate-400 italic">{t('no_features')}</p>
                        )}
                    </Reveal>
                </div>

                {/* ── Right : Info card ── */}
                <div className="lg:col-span-2 space-y-5">
                    {/* Sticky card */}
                    <Reveal direction="left" className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden sticky top-6">
                        {/* Header */}
                        <div className="relative bg-ink-950 p-6 text-white overflow-hidden">
                            <div className="absolute inset-0 bg-grain opacity-60" />
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/25 via-transparent to-transparent" />
                            <h1 className="relative font-serif text-2xl font-bold mb-1.5 leading-tight">{room.name}</h1>
                            <div className="relative flex items-center gap-1.5 text-amber-300/90 text-sm">
                                <MapPin className="w-4 h-4" />
                                {floorLabel} — Motel Bethuli
                            </div>
                        </div>

                        {/* Price */}
                        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700">
                            <div className="flex items-baseline gap-1">
                                <span className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
                                    {Number(room.price_per_day).toLocaleString('fr-FR')}
                                </span>
                                <span className="text-amber-600 dark:text-amber-400 text-sm font-bold">FCFA</span>
                                <span className="text-slate-400 dark:text-slate-500 text-sm font-medium">{t('per_night')}</span>
                            </div>
                            {room.price_per_hour && (
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                                    {t('per_hour')} {Number(room.price_per_hour).toLocaleString('fr-FR')} {t('per_hour_suffix')}
                                </p>
                            )}
                        </div>

                        {/* Details */}
                        <div className="px-6 py-5 space-y-3 border-b border-slate-100 dark:border-slate-700">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                    <BedDouble className="w-4 h-4 text-amber-400" />
                                    {t('type')}
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{t('type_standard')}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-amber-400" />
                                    {t('capacity')}
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    {room.capacity} {room.capacity > 1 ? t('persons') : t('person')}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-amber-400" />
                                    {t('floor')}
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{floorLabel}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                    <CalendarDays className="w-4 h-4 text-amber-400" />
                                    {t('availability')}
                                </span>
                                <span className={`font-semibold ${room.status === 'available' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                                    {RoomModel.getStatusLabel(room.status)}
                                </span>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="px-6 py-5 space-y-3">
                            {room.status === 'available' ? (
                                <form onSubmit={handleBook} className="space-y-3">
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{t('arrival')}</label>
                                            <input
                                                type="date"
                                                min={today}
                                                value={form.reservation_date}
                                                onChange={e => {
                                                    const newStart = e.target.value;
                                                    const minEnd = getNextDay(newStart);
                                                    setForm(f => ({
                                                        ...f,
                                                        reservation_date: newStart,
                                                        end_date: f.end_date <= newStart ? minEnd : f.end_date
                                                    }));
                                                }}
                                                required
                                                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{t('departure')}</label>
                                            <input
                                                type="date"
                                                min={getNextDay(form.reservation_date)}
                                                value={form.end_date}
                                                onChange={e => setForm(f => ({ ...f, end_date: e.target.value }))}
                                                required
                                                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 transition-colors"
                                            />
                                        </div>
                                    </div>

                                    {/* Availability feedback */}
                                    <AnimatePresence mode="wait">
                                        {availMsg && (
                                            <motion.div
                                                key={availMsg.type + (availMsg.text || '')}
                                                initial={{ opacity: 0, y: -6, height: 0 }}
                                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className={`flex items-start gap-2 p-3 rounded-xl text-xs font-semibold border overflow-hidden ${
                                                    availMsg.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30' :
                                                    availMsg.type === 'error'   ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/30' :
                                                    'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/30'
                                                }`}
                                            >
                                                {availMsg.type === 'checking' && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 mt-0.5" />}
                                                {availMsg.type === 'success'  && <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                                                {availMsg.type === 'error'    && <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                                                <div>
                                                    <p>{availMsg.text}</p>
                                                    {availMsg.type === 'success' && availMsg.price && (
                                                        <p className="mt-0.5 font-black text-emerald-800 dark:text-emerald-300">
                                                            {availMsg.days} {availMsg.days > 1 ? t('nuit_pluriel') : t('nuit_singulier')} · {Number(availMsg.price).toLocaleString('fr-FR')} FCFA
                                                        </p>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <motion.button
                                        type="submit"
                                        whileHover={availMsg?.type !== 'error' && availMsg?.type !== 'checking' ? { scale: 1.015 } : {}}
                                        whileTap={availMsg?.type !== 'error' && availMsg?.type !== 'checking' ? { scale: 0.985 } : {}}
                                        disabled={availMsg?.type === 'error' || availMsg?.type === 'checking'}
                                        className="flex items-center justify-center gap-2 w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-black text-sm shadow-lg shadow-amber-500/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
                                    >
                                        <BedDouble className="w-5 h-5" /> {t('check_book')}
                                    </motion.button>
                                </form>
                            ) : (
                                <div className="flex items-center gap-2 p-4 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl text-sm font-medium border border-rose-100 dark:border-rose-500/30">
                                    <AlertTriangle className="w-4 h-4 shrink-0" />
                                    {t('room_not_available')}
                                </div>
                            )}

                            <Link
                                to="/rooms"
                                className="flex items-center justify-center gap-2 w-full py-3 border-2 border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 rounded-xl font-semibold text-sm transition-all"
                            >
                                {t('see_other_rooms')}
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </div>
        </div>
    );
};

export default RoomDetail;
