import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Plus, Search, Users, X, ChevronRight } from 'lucide-react';
import { useReceptionClients } from '../../hooks/useReceptionClients';
import { ClientModel } from '../../models/ClientModel';
import { getImageUrl } from '../../utils/getImageUrl';
import Reveal from '../../components/common/Reveal';

const emptyForm = { nom: '', prenom: '', email: '', phone: '', password: '' };

export default function ReceptionClients() {
    const [search, setSearch] = useState('');
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    const { clients, loading, error, createClient } = useReceptionClients(search);

    const submit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            await createClient(form);
            setForm(emptyForm);
            setShowForm(false);
            setMessage('Client créé avec succès.');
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
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Clients</span>
                    <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">Liste des clients</h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Retrouvez ou créez un client pour une réservation sur place.</p>
                </div>
                <button
                    onClick={() => setShowForm((value) => !value)}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-sm font-bold text-white transition-colors shadow-sm"
                >
                    {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {showForm ? 'Fermer' : 'Nouveau client'}
                </button>
            </Reveal>

            {showForm && (
                <Reveal>
                    <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/10 p-5 sm:grid-cols-2">
                        <input required placeholder="Prénom" value={form.prenom} onChange={(event) => setForm({ ...form, prenom: event.target.value })} className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm" />
                        <input required placeholder="Nom" value={form.nom} onChange={(event) => setForm({ ...form, nom: event.target.value })} className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm" />
                        <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm" />
                        <input placeholder="Téléphone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm" />
                        <input required minLength="8" type="password" placeholder="Mot de passe temporaire" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="rounded-xl border-0 bg-white dark:bg-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm sm:col-span-2" />
                        <button disabled={saving} className="rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-slate-800 dark:hover:bg-amber-500 px-4 py-2.5 text-sm font-bold text-white sm:col-span-2 transition-colors disabled:opacity-50">
                            {saving ? 'Création...' : 'Créer le client'}
                        </button>
                    </form>
                </Reveal>
            )}

            {message && <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4 text-emerald-700 dark:text-emerald-400">{message}</div>}
            {error && <div className="rounded-xl bg-red-50 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-400">{error}</div>}

            <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher un client"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-slate-100 py-3 pl-9 text-sm shadow-sm"
                />
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {clients.map((client, idx) => (
                        <Reveal key={client.id} delay={Math.min(idx * 0.04, 0.3)}>
                            <Link
                                to={`/reception/clients/${client.id}`}
                                className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-amber-300 dark:hover:border-amber-500/40 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    {client.profil ? (
                                        <img src={getImageUrl(client.profil)} alt="" className="h-11 w-11 rounded-full object-cover border border-slate-200 dark:border-slate-700" />
                                    ) : (
                                        <div className="h-11 w-11 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                            <Users className="h-5 w-5" />
                                        </div>
                                    )}
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white">{ClientModel.getFullName(client)}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{client.email}</p>
                                        <p className="text-xs text-slate-400 dark:text-slate-500">{client.phone || 'Téléphone non renseigné'}</p>
                                    </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                            </Link>
                        </Reveal>
                    ))}
                    {!clients.length && <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400 md:col-span-2">Aucun client trouvé.</p>}
                </div>
            )}
        </div>
    );
}
