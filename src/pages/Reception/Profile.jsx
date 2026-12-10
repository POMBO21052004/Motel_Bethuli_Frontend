import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, Calendar, ShieldCheck, Lock, Edit2, Loader2 } from 'lucide-react';
import profileService from '../../services/reception/profileService';
import { getImageUrl } from '../../utils/getImageUrl';
import PasswordModal from '../Client/PasswordModal';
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

export default function ReceptionProfile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const res = await profileService.get();
                setProfile(res.data.data);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-amber-500" /></div>;
    }

    const fullName = `${profile?.prenom || ''} ${profile?.nom || ''}`.trim() || 'Mon Profil';
    const initials = fullName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    const memberSince = profile?.created_at
        ? new Date(profile.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
        : '—';

    return (
        <div className="space-y-6 pb-10 max-w-5xl mx-auto">
            <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Réception</span>
                <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">Mon profil</h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Vos informations personnelles et votre sécurité.</p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <Reveal delay={0.05} className="lg:col-span-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center text-center gap-4">
                        <div className="relative">
                            {profile?.profil ? (
                                <img src={getImageUrl(profile.profil)} alt="Profil" className="w-24 h-24 rounded-full object-cover border-4 border-amber-100 dark:border-amber-500/20" />
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-amber-500 text-white font-black text-2xl flex items-center justify-center">{initials}</div>
                            )}
                            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 bg-amber-500 shadow-md">
                                <ShieldCheck className="w-3.5 h-3.5 text-white" />
                            </div>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-800 dark:text-white">{fullName}</h2>
                            <span className="inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400">Réceptionniste</span>
                        </div>
                        <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                            {profile?.email && (
                                <div className="flex items-center gap-2 justify-center text-slate-600 dark:text-slate-300">
                                    <Mail className="w-4 h-4 shrink-0 text-amber-500" /><span className="truncate text-sm">{profile.email}</span>
                                </div>
                            )}
                            {profile?.phone && (
                                <div className="flex items-center gap-2 justify-center text-slate-600 dark:text-slate-300">
                                    <Phone className="w-4 h-4 shrink-0 text-amber-500" /><span className="text-sm">{`${profile.code_phone || ''} ${profile.phone}`.trim()}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2 justify-center text-slate-400">
                                <Calendar className="w-4 h-4 shrink-0" /><span className="text-xs">Membre depuis {memberSince}</span>
                            </div>
                        </div>
                        <Link to="/reception/profile/edit" className="w-full mt-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2">
                            <Edit2 className="w-4 h-4" /> Modifier mon profil
                        </Link>
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-8 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                        <div className="flex items-start justify-between mb-5">
                            <div>
                                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-1">Informations personnelles</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Vos données de compte</p>
                            </div>
                            <Link to="/reception/profile/edit" className="px-4 py-2 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5">
                                <Edit2 className="w-3.5 h-3.5" /> Modifier
                            </Link>
                        </div>
                        <InfoRow icon={User} label="Prénom" value={profile?.prenom} />
                        <InfoRow icon={User} label="Nom" value={profile?.nom} />
                        <InfoRow icon={User} label="Sexe" value={profile?.sexe} />
                        <InfoRow icon={Calendar} label="Date de naissance" value={profile?.date_naissance ? new Date(profile.date_naissance).toLocaleDateString('fr-FR') : null} />
                        <InfoRow icon={Mail} label="Adresse email" value={profile?.email} />
                        <InfoRow icon={Phone} label="Téléphone" value={profile?.phone ? `${profile?.code_phone || ''} ${profile?.phone}`.trim() : 'Non renseigné'} />
                        <InfoRow icon={Calendar} label="Membre depuis" value={memberSince} />
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                        <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-1">Sécurité</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Gestion du mot de passe</p>
                        <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
                                    <Lock className="w-4 h-4 text-amber-500" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mot de passe</p>
                                    <p className="text-sm font-mono tracking-widest font-bold text-slate-900 dark:text-white">••••••••</p>
                                </div>
                            </div>
                            <button onClick={() => setIsPasswordModalOpen(true)} className="px-5 py-2.5 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-xl font-bold text-sm transition-all flex items-center gap-2">
                                <Edit2 className="w-3.5 h-3.5" /> Modifier
                            </button>
                        </div>
                        <div className="flex items-center gap-3 mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20">
                            <ShieldCheck className="w-5 h-5 shrink-0 text-amber-500" />
                            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Votre compte est sécurisé et actif.</p>
                        </div>
                    </div>
                </Reveal>
            </div>

            <PasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
        </div>
    );
}
