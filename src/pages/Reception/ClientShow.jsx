import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, User, Mail, Phone, Loader2, Pencil, X, Save, ShieldCheck,
    ShieldAlert, CalendarDays, BedDouble, AlertTriangle,
} from 'lucide-react';
import clientService from '../../services/reception/clientService';
import { ReservationModel } from '../../models/ReservationModel';
import { getImageUrl } from '../../utils/getImageUrl.jsx';
import Reveal from '../../components/common/Reveal';

function InfoRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-center gap-4 py-3.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-amber-50 dark:bg-amber-500/10">
                <Icon className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{value || '—'}</p>
            </div>
        </div>
    );
}

export default function ReceptionClientShow() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [client, setClient] = useState(null);
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [toggling, setToggling] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState(null);

    const fetchClient = async () => {
        try {
            const res = await clientService.show(id);
            setClient(res.data.data);
            setReservations(res.data.reservations || []);
        } catch {
            navigate('/reception/clients');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchClient(); }, [id]);

    const startEdit = () => {
        setForm({
            nom: client.nom || '',
            prenom: client.prenom || '',
            email: client.email || '',
            phone: client.phone || '',
        });
        setError('');
        setEditing(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true); setError('');
        try {
            const res = await clientService.update(id, form);
            setClient(res.data.data);
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Impossible de mettre à jour le client.');
        } finally {
            setSaving(false);
        }
    };

    const toggleCni = async () => {
        setToggling(true); setError('');
        try {
            const res = await clientService.toggleCniVerified(id);
            setClient((prev) => ({ ...prev, customer_profile: res.data.data }));
        } catch (err) {
            setError(err.response?.data?.message || 'Impossible de vérifier la CNI.');
        } finally {
            setToggling(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-amber-500 mb-4" />
                <p className="text-sm font-medium text-slate-400">Chargement du client...</p>
            </div>
        );
    }
    if (!client) return null;

    const profile = client.customer_profile;
    const hasBothCni = profile?.cni_recto_path && profile?.cni_verso_path;

    return (
        <div className="space-y-6 pb-12">
            <button onClick={() => navigate('/reception/clients')} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Clients
            </button>

            {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-sm text-red-600 dark:text-red-400">
                    <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <Reveal className="lg:col-span-3 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <User className="w-5 h-5 text-amber-500" /> Coordonnées
                            </h2>
                            {!editing && (
                                <button onClick={startEdit} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors">
                                    <Pencil className="w-3.5 h-3.5" /> Modifier
                                </button>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleSave} className="space-y-4 pt-2">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Prénom</label>
                                        <input required value={form.prenom} onChange={(e) => setForm(f => ({ ...f, prenom: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Nom</label>
                                        <input required value={form.nom} onChange={(e) => setForm(f => ({ ...f, nom: e.target.value }))}
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Email</label>
                                    <input required type="email" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Téléphone</label>
                                    <input value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-100" />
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
                            <div className="pt-2">
                                <InfoRow icon={Mail} label="Email" value={client.email} />
                                <InfoRow icon={Phone} label="Téléphone" value={client.phone} />
                            </div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-amber-500" /> Historique des réservations
                        </h2>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {reservations.map((r) => (
                                <div key={r.id} className="flex items-center justify-between py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0">
                                            <BedDouble className="w-4 h-4 text-slate-400" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-slate-200">{r.room_name}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                {new Date(r.reservation_date).toLocaleDateString('fr-FR')} → {new Date(r.end_date).toLocaleDateString('fr-FR')}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${ReservationModel.getStatusColor(r.status)}`}>
                                        {r.status_label}
                                    </span>
                                </div>
                            ))}
                            {!reservations.length && (
                                <p className="py-6 text-sm text-slate-500 dark:text-slate-400">Aucune réservation enregistrée.</p>
                            )}
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-2">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-24">
                        <div className="relative bg-ink-950 p-6 text-white overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-transparent to-transparent" />
                            <div className="relative flex items-center gap-3">
                                {client.profil ? (
                                    <img src={getImageUrl(client.profil)} alt="" className="w-14 h-14 rounded-2xl object-cover border-2 border-white/20" />
                                ) : (
                                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center font-black text-lg">
                                        {client.prenom?.[0]}{client.nom?.[0]}
                                    </div>
                                )}
                                <div>
                                    <h2 className="font-serif text-xl font-black">{client.prenom} {client.nom}</h2>
                                    <p className="text-amber-200/80 text-xs">Client</p>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Vérification CNI</p>
                                {profile?.cni_verified ? (
                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                        <ShieldCheck className="w-3.5 h-3.5" /> Vérifiée
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400">
                                        <ShieldAlert className="w-3.5 h-3.5" /> Non vérifiée
                                    </span>
                                )}
                            </div>

                            {profile?.cni_number && (
                                <p className="text-sm text-slate-600 dark:text-slate-300">N° {profile.cni_number}</p>
                            )}

                            {(profile?.cni_recto_path || profile?.cni_verso_path) ? (
                                <div className="grid grid-cols-2 gap-2">
                                    {profile?.cni_recto_path && (
                                        <img src={getImageUrl(profile.cni_recto_path)} alt="CNI recto" className="w-full h-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
                                    )}
                                    {profile?.cni_verso_path && (
                                        <img src={getImageUrl(profile.cni_verso_path)} alt="CNI verso" className="w-full h-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
                                    )}
                                </div>
                            ) : (
                                <p className="text-xs text-slate-400">Aucun document CNI transmis par le client.</p>
                            )}

                            <button
                                onClick={toggleCni}
                                disabled={!hasBothCni || toggling}
                                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold text-sm transition-colors disabled:opacity-40 ${
                                    profile?.cni_verified
                                        ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20'
                                        : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
                                }`}
                                title={!hasBothCni ? 'Le recto et le verso doivent être transmis par le client' : undefined}
                            >
                                {toggling ? <Loader2 className="w-4 h-4 animate-spin" /> : profile?.cni_verified ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                                {profile?.cni_verified ? 'Annuler la vérification' : 'Vérifier la CNI'}
                            </button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    );
}
