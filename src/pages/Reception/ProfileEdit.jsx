import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Phone, Loader2, Save, ArrowLeft, AlertTriangle, CheckCircle2, Calendar, Camera } from 'lucide-react';
import profileService from '../../services/reception/profileService';
import { getImageUrl } from '../../utils/getImageUrl';
import Reveal from '../../components/common/Reveal';

export default function ReceptionProfileEdit() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        nom: '', prenom: '', code_phone: '', phone: '', sexe: '', date_naissance: '',
    });
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await profileService.get();
                const data = res.data.data;
                setFormData({
                    nom: data.nom || '',
                    prenom: data.prenom || '',
                    code_phone: data.code_phone || '',
                    phone: data.phone || '',
                    sexe: data.sexe || '',
                    date_naissance: data.date_naissance || '',
                });
                if (data.profil) setAvatarPreview(getImageUrl(data.profil));
            } catch {
                setError('Impossible de charger les informations du profil.');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError(null);
        setSuccess(false);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true); setError(null); setSuccess(false);
        try {
            const payload = new FormData();
            Object.entries(formData).forEach(([key, value]) => payload.append(key, value ?? ''));
            if (avatarFile) payload.append('profil', avatarFile);
            await profileService.update(payload);
            setSuccess(true);
            setTimeout(() => navigate('/reception/profile'), 900);
        } catch (err) {
            setError(err.response?.data?.message || 'Impossible de mettre à jour le profil.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-amber-500" /></div>;
    }

    const initials = `${formData.prenom?.[0] || ''}${formData.nom?.[0] || ''}`.toUpperCase();

    return (
        <div className="space-y-6 pb-10 max-w-3xl mx-auto">
            <Link to="/reception/profile" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Mon profil
            </Link>

            <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Réception</span>
                <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">Modifier mon profil</h1>
            </Reveal>

            <Reveal delay={0.05}>
                <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Avatar" className="w-20 h-20 rounded-full object-cover border-4 border-amber-100 dark:border-amber-500/20" />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-amber-500 text-white font-black text-xl flex items-center justify-center">{initials || <User className="w-8 h-8" />}</div>
                            )}
                            <button type="button" onClick={() => fileInputRef.current?.click()}
                                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-slate-900 dark:bg-amber-600 text-white flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-md">
                                <Camera className="w-3.5 h-3.5" />
                            </button>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 dark:text-white">Photo de profil</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">PNG ou JPG, 2 Mo maximum.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Prénom</label>
                            <input name="prenom" required value={formData.prenom} onChange={handleChange}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Nom</label>
                            <input name="nom" required value={formData.nom} onChange={handleChange}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Indicatif</label>
                            <input name="code_phone" value={formData.code_phone} onChange={handleChange} placeholder="+237"
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Téléphone</label>
                            <input name="phone" value={formData.phone} onChange={handleChange}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Sexe</label>
                            <select name="sexe" value={formData.sexe} onChange={handleChange}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100">
                                <option value="">—</option>
                                <option value="M">Masculin</option>
                                <option value="F">Féminin</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Date de naissance</label>
                            <input type="date" name="date_naissance" value={formData.date_naissance} onChange={handleChange}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100" />
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-sm text-red-600 dark:text-red-400">
                            <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
                        </div>
                    )}
                    {success && (
                        <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl text-sm text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4 shrink-0" /> Profil mis à jour avec succès.
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <Link to="/reception/profile" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            Annuler
                        </Link>
                        <button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-colors disabled:opacity-50">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Enregistrer
                        </button>
                    </div>
                </form>
            </Reveal>
        </div>
    );
}
