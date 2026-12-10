import React from 'react';
import { Loader2, MessageSquare, Star } from 'lucide-react';
import { useClientRatings } from '../../hooks/useClientRatings';
import Reveal from '../../components/common/Reveal';

export default function ClientRatings() {
  const { ratings, loading, error } = useClientRatings();

  return (
    <div className="space-y-6">
      <Reveal>
        <span className="motif-divider text-amber-500 text-xs font-bold uppercase tracking-[0.25em] mb-3">
          Espace client
        </span>
        <h1 className="font-serif text-3xl font-extrabold text-slate-800 dark:text-white mt-2">Mes avis</h1>
        <p className="text-base text-slate-500 dark:text-slate-400 mt-3">Retrouvez les évaluations laissées après vos séjours.</p>
      </Reveal>

      {error && <div className="rounded-xl bg-red-50 dark:bg-red-500/10 p-4 text-red-700 dark:text-red-400">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : (
        <div className="space-y-4">
          {ratings.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.25)}>
              <article className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden p-6">
                <div className="flex items-center justify-between">
                  <p className="font-serif font-bold text-slate-900 dark:text-white">{item.reservation?.room?.name || 'Séjour'}</p>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <Star
                        key={value}
                        className={`h-4 w-4 ${
                          value <= item.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {item.comment && (
                  <p className="mt-4 flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <MessageSquare className="h-4 w-4 shrink-0 text-amber-500" />
                    {item.comment}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
          {!ratings.length && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 bg-amber-50 dark:bg-amber-500/10 rounded-full flex items-center justify-center mb-4">
                <Star className="w-10 h-10 text-amber-400 fill-amber-400" />
              </div>
              <p className="text-slate-500 dark:text-slate-400">Vous n'avez pas encore laissé d'avis.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
