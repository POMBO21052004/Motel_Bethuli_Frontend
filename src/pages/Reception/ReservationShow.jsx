import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeft, BedDouble, CalendarDays, Loader2, User, Phone, Mail,
    Pencil, X, Save, AlertTriangle, CheckCircle2, Ban, Clock3,
} from 'lucide-react';
import reservationService from '../../services/reception/reservationService';
import { ReservationModel, ReservationStatus } from '../../models/ReservationModel';
import { getImageUrl } from '../../utils/getImageUrl.jsx';
import Reveal from '../../components/common/Reveal';

const formatDateShort = (d) =>
    d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

function StatusBadge({ status }) {
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${ReservationModel.getStatusColor(status)}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
            {ReservationModel.getStatusLabel(status)}
        </span>
    );
}

export default function ReceptionReservationShow() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [reservation, setReservation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState(null);

    const fetchReservation = async () => {
        try {
            const res = await reservationService.show(id);
            setReservation(res.data.data);
        } catch {
            navigate('/reception/reservations');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchReservation(); }, [id]);

    const startEdit = () => {
        setForm({
            reservation_date: reservation.reservation_date?.slice(0, 10),
            end_date: reservation.end_date?.slice(0, 10),
            start_time: reservation.start_time?.slice(0, 5),
            end_time: reservation.end_time?.slice(0, 5),
            total_price: reservation.total_price,
            notes: reservation.notes || '',
        });
        setError('');
        setEditing(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true); setError('');
        try {
            const res = await reservationService.update(id, form);
            setReservation(res.data.data);
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Impossible de mettre à jour la réservation.');
        } finally {
            setSaving(false);
        }
    };

    const changeStatus = async (status) => {
        try {
            const res = await reservationService.updateStatus(id, status);
            setReservation(res.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Impossible de changer le statut.');
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-amber-500 mb-4" />
                <p className="text-sm font-medium text-slate-400">Chargement de la réservation...</p>
            </div>
        );
    }
    if (!reservation) return null;

    const room = reservation.room;
    const client = reservation.client;
    const image = room?.images?.[0]?.image_path ? getImageUrl(room.images[0].image_path) : null;
    const nights = reservation.reservation_date && reservation.end_date
        ? Math.max(1, Math.round((new Date(reservation.end_date) - new Date(reservation.reservation_date)) / 86400000))
        : 1;

    return (
        <div className="space-y-6 pb-12">
            <button
                onClick={() => navigate('/reception/reservations')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors group"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Réservations
            </button>

            {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-sm text-red-600 dark:text-red-400">
                    <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <Reveal className="lg:col-span-3 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="relative aspect-[16/7] overflow-hidden bg-slate-100 dark:bg-slate-800">
                            {image ? (
                                <img src={image} alt={room?.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center"><BedDouble className="w-10 h-10 text-slate-300" /></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                            <div className="absolute bottom-4 left-5 text-white">
                                <h1 className="font-serif text-2xl font-black">{room?.name || 'Chambre'}</h1>
                                <p className="text-sm text-white/80">Étage {room?.floor ?? '—'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <CalendarDays className="w-5 h-5 text-amber-500" /> Détails du séjour
                            </h2>
                            {!editing && (
                                <button onClick={startEdit} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors">
                                    <Pencil className="w-3.5 h-3.5" /> Modifier
                                </button>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleSave} className="space-y-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Date d'arrivée</label>
                                        <input type="date" required value={form.reservation_date} onChange={(e) => setForm(f => ({ ...f, reservation_date: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Date de départ</label>
                                        <input type="date" required value={form.end_date} onChange={(e) => setForm(f => ({ ...f, end_date: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Heure d'arrivée</label>
                                        <input type="time" required value={form.start_time} onChange={(e) => setForm(f => ({ ...f, start_time: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Heure de départ</label>
                                        <input type="time" required value={form.end_time} onChange={(e) => setForm(f => ({ ...f, end_time: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Prix total (FCFA)</label>
                                    <input type="number" min="0" step="1" value={form.total_price} onChange={(e) => setForm(f => ({ ...f, total_price: e.target.value }))}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Notes</label>
                                    <textarea rows={3} value={form.notes} onChange={(e) => setForm(f => ({ ...f, notes: e.target.value }))}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100 resize-none" />
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setEditing(false)} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                        <X className="w-4 h-4" /> Annuler
                                    </button>
                                    <button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-colors disabled:opacity-50">
                                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Enregistrer
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                                        <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Arrivée</p>
                                        <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{formatDateShort(reservation.reservation_date)}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">à {reservation.start_time?.slice(0, 5)}</p>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                                        <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Départ</p>
                                        <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{formatDateShort(reservation.end_date)}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">à {reservation.end_time?.slice(0, 5)}</p>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <Clock3 className="w-4 h-4 text-amber-400" />
                                    <span className="font-semibold">{nights} nuit{nights > 1 ? 's' : ''}</span>
                                </div>
                                {reservation.notes && (
                                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Notes</p>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{reservation.notes}</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-2">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-24">
                        <div className="relative bg-ink-950 p-6 text-white overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-transparent to-transparent" />
                            <p className="relative text-[10px] font-black uppercase tracking-widest text-amber-300/80 mb-1">Client</p>
                            <h2 className="relative font-serif text-xl font-black">{client?.prenom} {client?.nom}</h2>
                        </div>

                        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 space-y-2">
                            {client?.phone && (
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <Phone className="w-3.5 h-3.5 text-amber-400" /> {client.phone}
                                </div>
                            )}
                            {client?.email && (
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <Mail className="w-3.5 h-3.5 text-amber-400" /> {client.email}
                                </div>
                            )}
                            <Link to={`/reception/clients/${client?.id}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 mt-1">
                                <User className="w-3.5 h-3.5" /> Voir la fiche client
                            </Link>
                        </div>

                        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <span className="text-sm text-slate-500 dark:text-slate-400">Statut</span>
                            <StatusBadge status={reservation.status?.value ?? reservation.status} />
                        </div>

                        <div className="px-6 py-5 space-y-3 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between font-black text-base">
                                <span className="text-slate-800 dark:text-white">Total</span>
                                <span className="text-amber-500">{Number(reservation.total_price).toLocaleString('fr-FR')} FCFA</span>
                            </div>
                        </div>

                        <div className="px-6 py-5 space-y-2">
                            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Changer le statut</p>
                            <div className="grid grid-cols-1 gap-2">
                                <button onClick={() => changeStatus(ReservationStatus.CONFIRMED)} disabled={reservation.status?.value === ReservationStatus.CONFIRMED || reservation.status === ReservationStatus.CONFIRMED}
                                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors disabled:opacity-40">
                                    <CheckCircle2 className="w-4 h-4" /> Confirmer
                                </button>
                                <button onClick={() => changeStatus(ReservationStatus.PENDING)} disabled={reservation.status?.value === ReservationStatus.PENDING || reservation.status === ReservationStatus.PENDING}
                                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-sm hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors disabled:opacity-40">
                                    <Clock3 className="w-4 h-4" /> Mettre en attente
                                </button>
                                <button onClick={() => changeStatus(ReservationStatus.CANCELLED)} disabled={reservation.status?.value === ReservationStatus.CANCELLED || reservation.status === ReservationStatus.CANCELLED}
                                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 font-bold text-sm hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors disabled:opacity-40">
                                    <Ban className="w-4 h-4" /> Annuler
                                </button>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    );
}
