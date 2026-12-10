import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, BedDouble, Users, Loader2, Wrench, CheckCircle2, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import roomService from '../../services/reception/roomService';
import { RoomModel, RoomStatus } from '../../models/RoomModel';
import { getImageUrl } from '../../utils/getImageUrl.jsx';
import Reveal from '../../components/common/Reveal';

export default function ReceptionRoomShow() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [updating, setUpdating] = useState(false);

    const fetchRoom = async () => {
        try {
            const res = await roomService.show(id);
            setRoom(res.data.data);
        } catch {
            navigate('/reception/rooms');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchRoom(); }, [id]);

    const toggleStatus = async () => {
        setUpdating(true);
        try {
            const next = room.status === RoomStatus.AVAILABLE ? RoomStatus.MAINTENANCE : RoomStatus.AVAILABLE;
            const res = await roomService.updateStatus(id, next);
            setRoom((prev) => ({ ...prev, status: res.data.data.status }));
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 animate-spin text-amber-500 mb-4" />
                <p className="text-sm font-medium text-slate-400">Chargement de la chambre...</p>
            </div>
        );
    }
    if (!room) return null;

    const images = room.images?.length > 0 ? room.images.map((img) => getImageUrl(img.image_path)) : [];
    const floorLabel = room.floor === 0 ? 'Rez-de-chaussée' : `Étage ${room.floor}`;

    return (
        <div className="space-y-6 pb-12">
            <button onClick={() => navigate('/reception/rooms')} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Chambres
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <Reveal className="lg:col-span-3 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                            {images.length > 0 ? (
                                <img src={images[activeImage]} alt={room.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center"><BedDouble className="w-10 h-10 text-slate-300" /></div>
                            )}
                            {images.length > 1 && (
                                <>
                                    <button onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm">
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="flex gap-2 p-3 overflow-x-auto">
                                {images.map((img, i) => (
                                    <button key={i} onClick={() => setActiveImage(i)} className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImage ? 'border-amber-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-90'}`}>
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-4">Description</h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{room.description_fr || 'Aucune description.'}</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <h2 className="font-serif text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-amber-500" /> Réservations à venir
                        </h2>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {(room.upcoming_reservations || []).map((r) => (
                                <Link key={r.id} to={`/reception/reservations/${r.id}`} className="flex items-center justify-between py-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 -mx-2 px-2 rounded-lg transition-colors">
                                    <div>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">{r.client?.prenom} {r.client?.nom}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(r.reservation_date).toLocaleDateString('fr-FR')} → {new Date(r.end_date).toLocaleDateString('fr-FR')}</p>
                                    </div>
                                </Link>
                            ))}
                            {!room.upcoming_reservations?.length && (
                                <p className="py-6 text-sm text-slate-500 dark:text-slate-400">Aucune réservation à venir.</p>
                            )}
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-2">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-24">
                        <div className="relative bg-ink-950 p-6 text-white overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-transparent to-transparent" />
                            <h1 className="relative font-serif text-2xl font-black mb-1">{room.name}</h1>
                            <p className="relative text-amber-200/80 text-sm">{floorLabel}</p>
                        </div>

                        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <span className="text-sm text-slate-500 dark:text-slate-400">Statut</span>
                            <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${RoomModel.getStatusColor(room.status)}`}>
                                {RoomModel.getStatusLabel(room.status)}
                            </span>
                        </div>
                        {room.is_occupied_now && (
                            <div className="px-6 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                                <Users className="w-4 h-4" /> Occupée actuellement
                            </div>
                        )}

                        <div className="px-6 py-5 space-y-3 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400">Capacité</span>
                                <span className="font-semibold text-slate-800 dark:text-slate-100">{room.capacity} personne(s)</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400">Prix / nuit</span>
                                <span className="font-semibold text-slate-800 dark:text-slate-100">{Number(room.price_per_day || 0).toLocaleString('fr-FR')} FCFA</span>
                            </div>
                        </div>

                        <div className="px-6 py-5">
                            <button
                                onClick={toggleStatus}
                                disabled={updating}
                                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 ${
                                    room.status === RoomStatus.AVAILABLE
                                        ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/20'
                                        : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
                                }`}
                            >
                                {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : room.status === RoomStatus.AVAILABLE ? <Wrench className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                                {room.status === RoomStatus.AVAILABLE ? 'Mettre en maintenance' : 'Remettre disponible'}
                            </button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    );
}
