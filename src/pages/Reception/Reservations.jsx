import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Loader2, Plus, X, BedDouble, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useReceptionClients } from '../../hooks/useReceptionClients';
import { useReceptionReservations } from '../../hooks/useReceptionReservations';
import { useReceptionRooms } from '../../hooks/useReceptionRooms';
import reservationService from '../../services/reception/reservationService';
import { ReservationModel, ReservationStatus } from '../../models/ReservationModel';
import { getImageUrl } from '../../utils/getImageUrl';
import Reveal from '../../components/common/Reveal';

const statuses = ['all', ReservationStatus.PENDING, ReservationStatus.CONFIRMED, ReservationStatus.CANCELLED];
const today = new Date().toISOString().slice(0, 10);
const emptyForm = { client_id: '', room_id: '', reservation_date: today, end_date: today, start_time: '12:00', end_time: '12:00', total_price: '', notes: '' };

export default function ReceptionReservations() {
    const [status, setStatus] = useState('all');
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [checking, setChecking] = useState(false);
    const [availability, setAvailability] = useState(null);
    const [message, setMessage] = useState('');

    const { reservations, loading, error, createReservation, updateStatus } = useReceptionReservations(status);
    const { clients } = useReceptionClients();
    const { rooms } = useReceptionRooms({ per_page: 100, status: 'available' });

    const checkAvailability = async (nextForm) => {
        if (!nextForm.room_id || !nextForm.reservation_date || !nextForm.end_date || !nextForm.start_time || !nextForm.end_time) {
            setAvailability(null);
            return;
        }
        setChecking(true);
        try {
            const res = await reservationService.checkAvailability(nextForm);
            setAvailability(res.data);
        } catch {
            setAvailability(null);
        } finally {
            setChecking(false);
        }
    };

    const updateForm = (patch) => {
        const next = { ...form, ...patch };
        setForm(next);
        checkAvailability(next);
    };

    const submit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            await createReservation(form);
            setForm(emptyForm);
            setAvailability(null);
            setShowForm(false);
            setMessage('Réservation créée avec succès.');
        } catch (requestError) {
            setMessage(requestError.response?.data?.message || 'La création a échoué.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Opérations</span>
                    <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">Réservations</h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Créez, confirmez et suivez les séjours.</p>
                </div>
                <button
                    onClick={() => setShowForm((value) => !value)}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-sm font-bold text-white transition-colors shadow-sm"
                >
                    {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {showForm ? 'Fermer' : 'Nouvelle réservation'}
                </button>
            </Reveal>

            {showForm && (
                <Reveal>
                    <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/10 p-5 md:grid-cols-2">
                        <select
                            required
                            value={form.client_id}
                            onChange={(event) => updateForm({ client_id: event.target.value })}
                            className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                        >
                            <option value="">Choisir un client</option>
                            {clients.map((client) => (
                                <option key={client.id} value={client.id}>
                                    {client.prenom} {client.nom}
                                </option>
                            ))}
                        </select>

                        <select
                            required
                            value={form.room_id}
                            onChange={(event) => updateForm({ room_id: event.target.value })}
                            className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                        >
                            <option value="">Choisir une chambre libre</option>
                            {rooms.map((room) => (
                                <option key={room.id} value={room.id}>
                                    {room.name}
                                </option>
                            ))}
                        </select>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                required
                                type="date"
                                min={today}
                                value={form.reservation_date}
                                onChange={(event) => updateForm({ reservation_date: event.target.value })}
                                className="flex-1 rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                            />
                            <input
                                required
                                type="time"
                                value={form.start_time}
                                onChange={(event) => updateForm({ start_time: event.target.value })}
                                className="flex-1 rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                required
                                type="date"
                                min={form.reservation_date}
                                value={form.end_date}
                                onChange={(event) => updateForm({ end_date: event.target.value })}
                                className="flex-1 rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                            />
                            <input
                                required
                                type="time"
                                value={form.end_time}
                                onChange={(event) => updateForm({ end_time: event.target.value })}
                                className="flex-1 rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm"
                            />
                        </div>

                        <input
                            type="number"
                            min="0"
                            placeholder="Montant total (laisser vide pour le tarif de la chambre)"
                            value={form.total_price}
                            onChange={(event) => setForm({ ...form, total_price: event.target.value })}
                            className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm md:col-span-2"
                        />

                        <textarea
                            placeholder="Notes"
                            value={form.notes}
                            onChange={(event) => setForm({ ...form, notes: event.target.value })}
                            className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm md:col-span-2"
                        />

                        {checking && (
                            <p className="md:col-span-2 text-xs text-slate-500 dark:text-slate-400">Vérification de la disponibilité...</p>
                        )}
                        {availability && !checking && (
                            <div className={`md:col-span-2 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${availability.available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                {availability.available ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                                {availability.message}
                            </div>
                        )}

                        <button
                            disabled={saving || (availability && !availability.available)}
                            className="rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-slate-800 dark:hover:bg-amber-500 px-4 py-2.5 text-sm font-bold text-white md:col-span-2 transition-colors disabled:opacity-50"
                        >
                            {saving ? 'Création...' : 'Créer la réservation'}
                        </button>
                    </form>
                </Reveal>
            )}

            {message && <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4 text-emerald-700 dark:text-emerald-400">{message}</div>}
            {error && <div className="rounded-xl bg-red-50 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-400">{error}</div>}

            <div className="flex justify-end">
                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="rounded-xl bg-white dark:bg-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-sm shadow-sm"
                >
                    {statuses.map((value) => (
                        <option key={value} value={value}>
                            {value === 'all' ? 'Tous les statuts' : ReservationModel.getStatusLabel(value)}
                        </option>
                    ))}
                </select>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                </div>
            ) : (
                <Reveal delay={0.1} className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500 dark:text-slate-400">
                            <tr>
                                <th className="px-5 py-4 font-bold tracking-wider">Client</th>
                                <th className="px-5 py-4 font-bold tracking-wider">Chambre</th>
                                <th className="px-5 py-4 font-bold tracking-wider">Période</th>
                                <th className="px-5 py-4 font-bold tracking-wider">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {reservations.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-5 py-4">
                                        <Link to={`/reception/reservations/${item.id}`} className="flex items-center gap-3">
                                            {item.client?.profil ? (
                                                <img src={getImageUrl(item.client.profil)} alt="Avatar" className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0" />
                                            ) : (
                                                <div className="w-9 h-9 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-100 dark:border-amber-500/20 shrink-0 font-bold text-xs">
                                                    {item.client?.prenom?.[0]}{item.client?.nom?.[0]}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors">{item.client?.prenom} {item.client?.nom}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{item.client?.email}</p>
                                            </div>
                                        </Link>
                                    </td>
                                    <td className="px-5 py-4">
                                        <Link to={`/reception/reservations/${item.id}`} className="flex items-center gap-3">
                                            {item.room?.primary_image?.image_path ? (
                                                <img src={getImageUrl(item.room.primary_image.image_path)} alt="Chambre" className="w-12 h-8 rounded-lg object-cover shrink-0" />
                                            ) : (
                                                <div className="w-12 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                                                    <BedDouble className="w-4 h-4 text-slate-400" />
                                                </div>
                                            )}
                                            <div className="max-w-[200px]">
                                                <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.room?.name}</p>
                                                {item.room?.description_fr && (
                                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate" title={item.room.description_fr}>
                                                        {item.room.description_fr}
                                                    </p>
                                                )}
                                            </div>
                                        </Link>
                                    </td>
                                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                                        <div className="flex flex-col gap-0.5">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                                                Du {new Date(item.reservation_date).toLocaleDateString('fr-FR')} à {item.start_time?.slice(0, 5)}
                                            </p>
                                            <p className="text-[11px]">
                                                Au {new Date(item.end_date || item.reservation_date).toLocaleDateString('fr-FR')} à {item.end_time?.slice(0, 5)}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <select
                                            value={item.status}
                                            onClick={(event) => event.stopPropagation()}
                                            onChange={(event) => updateStatus(item.id, event.target.value)}
                                            className={`rounded-lg border-0 px-2.5 py-1.5 text-xs font-bold outline-none cursor-pointer ${ReservationModel.getStatusColor(item.status)}`}
                                        >
                                            {statuses.slice(1).map((value) => (
                                                <option key={value} value={value}>
                                                    {ReservationModel.getStatusLabel(value)}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                            {!reservations.length && (
                                <tr>
                                    <td colSpan="4" className="px-5 py-12 text-center text-slate-500 dark:text-slate-400">
                                        <CalendarDays className="mx-auto mb-2 h-8 w-8 opacity-30" />
                                        Aucune réservation.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </Reveal>
            )}
        </div>
    );
}
