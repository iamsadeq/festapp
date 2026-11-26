
import React from 'react';
import { MapPin, Calendar, Tag, ArrowRight } from 'lucide-react';
import { Festival } from '../types';
import { format } from 'date-fns';

interface Props {
  festival: Festival;
  onClick: (id: string) => void;
}

const FestivalCard: React.FC<Props> = ({ festival, onClick }) => {
  return (
    <div 
      onClick={() => onClick(festival.id)}
      className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 transition-all hover:border-indigo-500/50 cursor-pointer"
    >
      <div className="aspect-[4/5] relative overflow-hidden">
        <img 
          src={festival.poster} 
          alt={festival.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
            {festival.type}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-xl font-bold leading-tight mb-1 group-hover:text-indigo-400 transition-colors">
            {festival.name}
          </h3>
          <div className="flex items-center text-xs text-slate-300 gap-3 mb-2">
            <span className="flex items-center gap-1">
              <MapPin size={12} /> {festival.city}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {format(new Date(festival.date), 'MMM d')}
            </span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {festival.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[9px] px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-4 flex items-center justify-between border-t border-slate-800">
        <div>
           <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Starting from</p>
           <p className="text-lg font-black text-white">
             {festival.price === 0 ? 'FREE' : `${festival.price} ${festival.currency}`}
           </p>
        </div>
        <button className="bg-slate-800 group-hover:bg-indigo-600 p-2 rounded-xl transition-colors">
          <ArrowRight size={20} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default FestivalCard;
