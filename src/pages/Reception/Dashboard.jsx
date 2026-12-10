import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, CalendarDays, Loader2, Users, CheckCircle2, Wrench, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useReceptionDashboard } from '../../hooks/useReceptionDashboard';
import { ReservationModel } from '../../models/ReservationModel';
import Reveal from '../../components/common/Reveal';

function StatCard({ icon: Icon, label, value, color = 'amber', delay = 0 }) {
    const colors = {
        amber:   'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-500/20',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20',
        rose:    'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-500/20',
        indigo:  'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/20',
    };
    return (
        <Reveal delay={delay}>
            <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
            >
                <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl border ${colors[color]}`}>
                    <Icon className="h-5 w-5" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p>
                <p className="font-serif mt-1 text-2xl font-black text-slate-900 dark:text-white">{value || 0}</p>
            </motion.div>
        </Reveal>
    );
}

export default function ReceptionDashboard() {
    const { data, loading, error } = useReceptionDashboard();

    if (loading) {
        return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-amber-500" /></div>;
    }
    if (error) {
        return <div className="rounded-xl bg-red-50 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-400">{error}</div>;
    }

    const stats = data?.stats || {};

    const cards = [
        { key: 'available_rooms', label: 'Chambres libres', Icon: BedDouble, color: 'emerald' },
        { key: 'occupied_rooms', label: 'Chambres occupées', Icon: Users, color: 'indigo' },
        { key: 'maintenance_rooms', label: 'En maintenance', Icon: Wrench, color: 'rose' },
        { key: 'pending_reservations', label: 'En attente', Icon: CalendarDays, color: 'amber' },
        { key: 'today_reservations', label: "Aujourd'hui", Icon: CalendarDays, color: 'amber' },
        { key: 'clients', label: 'Clients', Icon: Users, color: 'indigo' },
    ];

    return (
        <div className="space-y-8">
            <Reveal>
                <span className="motif-divider text-amber-500 text-xs font-bold uppercase tracking-[0.25em] mb-3">
                    Espace réception
                </span>
                <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">Tableau de bord</h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Les opérations essentielles de l'accueil, en un coup d'œil.</p>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
                {cards.map((card, idx) => (
                    <StatCard key={card.key} icon={card.Icon} label={card.label} value={stats[card.key]} color={card.color} delay={Math.min(idx * 0.05, 0.2)} />
                ))}
            </div>

            <Reveal delay={0.15} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <CalendarDays className="w-5 h-5 text-amber-500" /> Activité récente
                    </h2>
                    <Link to="/reception/reservations" className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 transition-colors">
                        Tout voir <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {(data?.recent_reservations || []).map((item) => (
                        <Link
                            key={item.id}
                            to={`/reception/reservations/${item.id}`}
                            className="flex items-center justify-between py-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 -mx-2 px-2 rounded-lg transition-colors"
                        >
                            <div>
                                <p className="font-semibold text-slate-800 dark:text-slate-200">{item.client?.prenom} {item.client?.nom}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{item.room?.name} · {new Date(item.reservation_date).toLocaleDateString('fr-FR')}</p>
                            </div>
                            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${ReservationModel.getStatusColor(item.status?.value ?? item.status)}`}>
                                {ReservationModel.getStatusLabel(item.status?.value ?? item.status)}
                            </span>
                        </Link>
                    ))}
                    {!data?.recent_reservations?.length && (
                        <p className="py-6 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-slate-300" /> Aucune activité récente.
                        </p>
                    )}
                </div>
            </Reveal>
        </div>
    );
}
