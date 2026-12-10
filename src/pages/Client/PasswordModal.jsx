import React, { useState } from 'react';
import { X, Eye, EyeOff, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import profileService from '../../services/client/profileService';

export default function PasswordModal({ isOpen, onClose }) {
    const [form, setForm] = useState({
        current_password: '',
        password: '',
        password_confirmation: '',
    });
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        if (form.password !== form.password_confirmation) {
            setErrors({ password_confirmation: 'Les mots de passe ne correspondent pas.' });
            return;
        }
        if (form.password.length < 8) {
            setErrors({ password: 'Le mot de passe doit contenir au moins 8 caractères.' });
            return;
        }

        setLoading(true);
        try {
            await profileService.updatePassword({
                current_password: form.current_password,
                password: form.password,
                password_confirmation: form.password_confirmation,
            });
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                setForm({ current_password: '', password: '', password_confirmation: '' });
                onClose();
            }, 2000);
        } catch (error) {
            const serverErrors = error.response?.data?.errors || {};
            if (serverErrors.current_password) {
                setErrors({ current_password: serverErrors.current_password[0] });
            } else {
                setErrors({ general: error.response?.data?.message || 'Erreur lors de la mise à jour.' });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setForm({ current_password: '', password: '', password_confirmation: '' });
        setErrors({});
        setSuccess(false);
        onClose();
    };

    if (!isOpen) return null;

    const inputClass = (field) => `w-full px-4 py-3 pr-12 rounded-xl border text-sm outline-none transition-all ${
        errors[field]
            ? 'border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-500/20'
            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-500/20'
    }`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={handleClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-md">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-amber-200">
                            <Lock className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-serif text-lg font-black text-slate-900 dark:text-white">Changer le mot de passe</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Minimum 8 caractères requis</p>
                        </div>
                    </div>
                    <button onClick={handleClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors text-slate-400">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {success ? (
                    <div className="p-10 flex flex-col items-center justify-center text-center">
                        <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
                        <h4 className="font-serif text-xl font-black text-slate-900 dark:text-white mb-2">Mot de passe modifié !</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Votre mot de passe a été mis à jour avec succès.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {errors.general && (
                            <div className="p-3 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold border border-red-100 dark:border-red-500/20">
                                {errors.general}
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Mot de passe actuel</label>
                            <div className="relative">
                                <input type={showCurrent ? 'text' : 'password'} name="current_password" value={form.current_password} onChange={handleChange} required placeholder="••••••••" className={inputClass('current_password')} />
                                <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.current_password && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.current_password}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Nouveau mot de passe</label>
                            <div className="relative">
                                <input type={showNew ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" className={inputClass('password')} />
                                <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {form.password.length > 0 && (
                                <div className="mt-2 flex gap-1">
                                    {[1,2,3,4].map(i => (
                                        <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${
                                            form.password.length >= i * 3 ? (i <= 2 ? 'bg-amber-400' : 'bg-emerald-500') : 'bg-slate-200 dark:bg-slate-700'
                                        }`} />
                                    ))}
                                </div>
                            )}
                            {errors.password && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.password}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Confirmer le nouveau mot de passe</label>
                            <div className="relative">
                                <input type={showConfirm ? 'text' : 'password'} name="password_confirmation" value={form.password_confirmation} onChange={handleChange} required placeholder="••••••••" className={`${inputClass('password_confirmation')} ${form.password_confirmation && form.password === form.password_confirmation ? 'border-emerald-300 dark:border-emerald-500/40 bg-white dark:bg-slate-900' : ''}`} />
                                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.password_confirmation && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.password_confirmation}</p>}
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button type="button" onClick={handleClose} className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm">
                                Annuler
                            </button>
                            <button type="submit" disabled={loading} className="flex-1 py-3 bg-amber-500 text-white rounded-xl font-black hover:bg-amber-600 transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-amber-200">
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                                {loading ? 'Mise à jour...' : 'Modifier'}
                            </button>
                        </div>
                    </form>
                )}
            </motion.div>
        </div>
    );
}
