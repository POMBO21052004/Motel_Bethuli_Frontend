import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Loader2, Users, Wrench, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useReceptionRooms } from '../../hooks/useReceptionRooms';
import { RoomModel, RoomStatus } from '../../models/RoomModel';
import { getImageUrl } from '../../utils/getImageUrl';
import Reveal from '../../components/common/Reveal';

export default function ReceptionRooms() {
    const { rooms, loading, error, updateRoomStatus } = useReceptionRooms({ per_page: 100 });

    const toggleStatus = (event, room) => {
        event.preventDefault();
        event.stopPropagation();
        const next = room.status === RoomStatus.AVAILABLE ? RoomStatus.MAINTENANCE : RoomStatus.AVAILABLE;
        updateRoomStatus(room.id, next);
    };

    return (
        <div className="space-y-6">
            <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Opérations</span>
                <h1 className="font-serif text-3xl font-black text-slate-900 dark:text-white mt-2">État des chambres</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Visualisez et ajustez la disponibilité des chambres en un clic.</p>
            </Reveal>

            {error && <div className="rounded-xl bg-red-50 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-400">{error}</div>}

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {rooms.map((room, idx) => {
                        const image = room.primary_image?.image_path ? getImageUrl(room.primary_image.image_path) : null;
                        return (
                            <Reveal key={room.id} delay={Math.min(idx * 0.04, 0.3)}>
                                <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
                                    <Link to={`/reception/rooms/${room.id}`} className="block">
                                        <div className="relative h-32 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                            {image ? (
                                                <img src={image} alt={room.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center"><BedDouble className="w-8 h-8 text-slate-300" /></div>
                                            )}
                                            {room.is_occupied_now && (
                                                <span className="absolute top-2 left-2 rounded-full bg-indigo-600/90 text-white text-[10px] font-bold px-2 py-1">Occupée</span>
                                            )}
                                        </div>
                                        <div className="p-5">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h2 className="font-serif font-bold text-slate-900 dark:text-white">{room.name}</h2>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Étage {room.floor}</p>
                                                </div>
                                                <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${RoomModel.getStatusColor(room.status)}`}>
                                                    {RoomModel.getStatusLabel(room.status)}
                                                </span>
                                            </div>
                                            <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                                                <Users className="w-3.5 h-3.5" /> {room.capacity} personne(s)
                                            </p>
                                        </div>
                                    </Link>
                                    <div className="px-5 pb-5 flex items-center gap-2">
                                        <button
                                            onClick={(e) => toggleStatus(e, room)}
                                            className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-colors ${
                                                room.status === RoomStatus.AVAILABLE
                                                    ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/20'
                                                    : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
                                            }`}
                                        >
                                            {room.status === RoomStatus.AVAILABLE ? <Wrench className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                                            {room.status === RoomStatus.AVAILABLE ? 'Mettre en maintenance' : 'Remettre disponible'}
                                        </button>
                                        <Link to={`/reception/rooms/${room.id}`} className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-amber-500 transition-colors">
                                            <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.div>
                            </Reveal>
                        );
                    })}
                    {!rooms.length && (
                        <div className="col-span-full py-16 text-center text-slate-500 dark:text-slate-400">
                            <BedDouble className="mx-auto mb-2 h-8 w-8 opacity-30" />
                            Aucune chambre.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
