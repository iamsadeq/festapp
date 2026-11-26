
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
// Added Calendar to lucide-react imports
import { Bell, Search, Filter, Sparkles, Plus, Users, Heart, MapPin, ExternalLink, MessageSquare, Calendar } from 'lucide-react';
// Added missing format import from date-fns
import { format } from 'date-fns';
import BottomNav from './components/BottomNav';
import FestivalCard from './components/FestivalCard';
import { FESTIVALS, GATHERINGS, CITIES, HOBBIES } from './data';
import { Festival, Gathering } from './types';
import { suggestGatheringIdea } from './ideasService';

// --- Page Components ---

const Discovery: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState<number | 'all'>('all');

  const filtered = FESTIVALS.filter(f => {
    const matchCity = selectedCity === 'All Cities' || f.city === selectedCity;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchBudget = budget === 'all' || (budget === 0 ? f.price === 0 : f.price <= budget);
    return matchCity && matchSearch && matchBudget;
  });

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center sticky top-0 bg-slate-950/80 backdrop-blur-lg z-10">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter text-white">FESTAPP</h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Find your next vibe</p>
        </div>
        <button className="bg-slate-900 border border-slate-800 p-3 rounded-full relative">
          <Bell size={20} className="text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full animate-pulse border-2 border-slate-950" />
        </button>
      </header>

      {/* Hero & Search */}
      <section className="px-6 mb-8 mt-4">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search festivals, genres, hobbies..."
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
          {CITIES.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all border ${
                selectedCity === city 
                  ? 'bg-indigo-600 border-indigo-500 text-white' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Trending <Sparkles size={20} className="text-yellow-400" />
          </h2>
          <button className="text-xs font-bold text-indigo-400 uppercase tracking-widest">See All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(festival => (
            <FestivalCard 
              key={festival.id} 
              festival={festival} 
              onClick={(id) => navigate(`/festival/${id}`)}
            />
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
            <p className="text-slate-500 font-medium">No festivals found matching your filters.</p>
            <button 
              onClick={() => {setSelectedCity('All Cities'); setSearch(''); setBudget('all');}}
              className="mt-4 text-indigo-400 font-bold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

const FestivalDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const festival = FESTIVALS.find(f => f.id === id);
  const [aiIdea, setAiIdea] = useState<{title: string, description: string} | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (festival) {
      setLoadingAi(true);
      suggestGatheringIdea(festival.name, festival.tags).then(idea => {
        setAiIdea(idea);
        setLoadingAi(false);
      });
    }
  }, [festival]);

  if (!festival) return <div className="p-8 text-center">Festival not found</div>;

  const festivalGatherings = GATHERINGS.filter(g => g.festivalId === id);

  return (
    <div className="pb-32 animate-in slide-in-from-bottom-4 duration-500">
      <div className="relative h-96">
        <img src={festival.poster} className="w-full h-full object-cover" alt={festival.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-slate-950/50 backdrop-blur-md p-2 rounded-xl text-white border border-white/10"
        >
          Back
        </button>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex gap-2 mb-3">
             {festival.tags.map(t => (
               <span key={t} className="text-[10px] font-black uppercase bg-indigo-600 px-2 py-1 rounded text-white tracking-widest">{t}</span>
             ))}
          </div>
          <h1 className="text-4xl font-black text-white leading-tight mb-2 uppercase italic">{festival.name}</h1>
          <p className="flex items-center gap-2 text-slate-300 text-sm font-medium">
            <MapPin size={16} className="text-pink-500" /> {festival.location}, {festival.city}
          </p>
        </div>
      </div>

      <div className="px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-black mb-4 uppercase italic text-indigo-400">About</h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              {festival.description} Join thousands of enthusiasts for an unforgettable experience that blends {festival.type} with the unique spirit of {festival.city}.
            </p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-black uppercase italic text-pink-500">Gathering Spots</h2>
              <button className="bg-indigo-600/10 text-indigo-400 px-4 py-2 rounded-full text-xs font-bold border border-indigo-500/20">
                Create Yours +
              </button>
            </div>

            <div className="space-y-4">
              {festivalGatherings.map(g => (
                <div key={g.id} className="bg-slate-900 border border-slate-800 p-5 rounded-3xl flex gap-4">
                  <img src={g.creatorAvatar} className="w-12 h-12 rounded-full border-2 border-indigo-500" alt={g.creatorName} />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-white text-lg">{g.title}</h4>
                      <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400 font-bold uppercase">{g.time}</span>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{g.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                         <Users size={14} className="text-indigo-400" />
                         <span className="text-xs text-indigo-300 font-bold">{g.membersCount} joining</span>
                      </div>
                      <button className="text-xs font-bold bg-white text-slate-950 px-4 py-1.5 rounded-full hover:bg-indigo-400 transition-colors">
                        Join Spot
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* AI Suggestion */}
              {aiIdea && (
                <div className="bg-indigo-950/30 border border-dashed border-indigo-500/30 p-5 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-20"><Sparkles size={40} className="text-indigo-500" /></div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-indigo-400" />
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">AI Suggestion</span>
                  </div>
                  <h4 className="font-bold text-white text-lg mb-1">{aiIdea.title}</h4>
                  <p className="text-sm text-slate-400 mb-4">{aiIdea.description}</p>
                  <button className="w-full bg-indigo-600 py-3 rounded-2xl font-bold text-white shadow-lg shadow-indigo-600/20">
                    Host this Gathering
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 sticky top-24">
            <div className="mb-6">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Total Price</p>
              <h2 className="text-4xl font-black text-white">
                {festival.price === 0 ? 'FREE' : `${festival.price} ${festival.currency}`}
              </h2>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Calendar size={18} className="text-indigo-500" />
                <span>Starts {format(new Date(festival.date), 'MMMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <MapPin size={18} className="text-indigo-500" />
                <span>{festival.location}</span>
              </div>
            </div>
            <button className="w-full bg-white text-slate-950 py-4 rounded-2xl font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-slate-200 transition-all">
              Buy Tickets <ExternalLink size={18} />
            </button>
            <button className="w-full mt-3 bg-slate-800 text-white py-4 rounded-2xl font-bold border border-slate-700 hover:bg-slate-700 transition-all">
              Save to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalendarPage: React.FC = () => {
  const navigate = useNavigate();
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const monthFestivals = FESTIVALS.filter(f => new Date(f.date).getMonth() === selectedMonth);

  return (
    <div className="pb-24 animate-in fade-in duration-500 px-6 pt-8">
      <h1 className="text-3xl font-black italic mb-6">YEAR AT A GLANCE</h1>
      
      <div className="flex gap-4 overflow-x-auto no-scrollbar mb-8">
        {months.map((month, idx) => (
          <button
            key={month}
            onClick={() => setSelectedMonth(idx)}
            className={`flex-shrink-0 w-24 h-24 rounded-3xl border flex flex-col items-center justify-center transition-all ${
              selectedMonth === idx 
                ? 'bg-indigo-600 border-indigo-500 text-white scale-110 shadow-xl shadow-indigo-600/20' 
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            <span className="text-[10px] font-bold uppercase mb-1">{month.slice(0, 3)}</span>
            <span className="text-2xl font-black italic">{(idx + 1).toString().padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold mb-4">{months[selectedMonth]} Festivals</h2>
        {monthFestivals.length > 0 ? (
          monthFestivals.map(f => (
            <div 
              key={f.id} 
              onClick={() => navigate(`/festival/${f.id}`)}
              className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex gap-4 items-center cursor-pointer hover:border-indigo-500/50 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={f.poster} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white text-lg">{f.name}</h3>
                <p className="text-xs text-slate-500 font-bold uppercase">{f.city} • {format(new Date(f.date), 'MMM d')}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-400 font-black italic">{f.price === 0 ? 'FREE' : `${f.price} TL`}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-500">
            No festivals scheduled for this month yet.
          </div>
        )}
      </div>
    </div>
  );
};

const Social: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'buddies' | 'gatherings'>('buddies');

  const buddies = [
    { name: 'Kaan M.', age: 22, city: 'Istanbul', interests: ['Techno', 'Rock', 'Photography'], avatar: 'https://i.pravatar.cc/150?u=1' },
    { name: 'Deniz S.', age: 24, city: 'Izmir', interests: ['Jazz', 'Yoga', 'Art'], avatar: 'https://i.pravatar.cc/150?u=2' },
    { name: 'Mert B.', age: 21, city: 'Ankara', interests: ['Gaming', 'Coffee', 'Cycling'], avatar: 'https://i.pravatar.cc/150?u=3' }
  ];

  return (
    <div className="pb-24 animate-in fade-in duration-500 px-6 pt-8">
      <h1 className="text-3xl font-black italic mb-6">COMMUNITY</h1>

      <div className="flex p-1 bg-slate-900 rounded-2xl mb-8 border border-slate-800">
        <button 
          onClick={() => setActiveTab('buddies')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'buddies' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'}`}
        >
          Find Buddies
        </button>
        <button 
          onClick={() => setActiveTab('gatherings')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'gatherings' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'}`}
        >
          Gatherings
        </button>
      </div>

      {activeTab === 'buddies' ? (
        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl shadow-indigo-600/30">
             <div className="relative z-10">
               <h3 className="text-2xl font-black italic mb-1 uppercase">Buddy Match</h3>
               <p className="text-indigo-100 text-sm mb-4">Find people with similar vibes attending the same festivals.</p>
               <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-lg">Start Matching</button>
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-30"><Users size={80} /></div>
          </div>

          <h3 className="text-xl font-bold">Suggested for You</h3>
          <div className="space-y-4">
            {buddies.map(b => (
              <div key={b.name} className="bg-slate-900 p-5 rounded-3xl border border-slate-800 flex items-center gap-4">
                <img src={b.avatar} className="w-16 h-16 rounded-full border-2 border-pink-500" />
                <div className="flex-1">
                  <h4 className="font-bold text-white text-lg">{b.name}, {b.age}</h4>
                  <p className="text-xs text-slate-500 mb-2 font-bold uppercase">{b.city}</p>
                  <div className="flex flex-wrap gap-1">
                    {b.interests.map(i => (
                      <span key={i} className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">#{i}</span>
                    ))}
                  </div>
                </div>
                <button className="bg-slate-800 p-3 rounded-2xl hover:bg-indigo-600 transition-colors">
                  <MessageSquare size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
           {GATHERINGS.map(g => (
              <div key={g.id} className="bg-slate-900 border border-slate-800 p-5 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                   <img src={g.creatorAvatar} className="w-10 h-10 rounded-full" />
                   <div>
                     <p className="text-white font-bold">{g.creatorName}</p>
                     <p className="text-[10px] text-slate-500 uppercase font-black">Organizing</p>
                   </div>
                </div>
                <h4 className="text-xl font-black text-white italic mb-2">{g.title}</h4>
                <p className="text-slate-400 text-sm mb-4">{g.description}</p>
                <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                   <span className="text-indigo-400 font-bold text-xs flex items-center gap-1">
                     <Sparkles size={14} /> {g.hobbies[0]}
                   </span>
                   <button className="bg-white text-slate-950 px-5 py-2 rounded-full font-bold text-xs uppercase">Join Room</button>
                </div>
              </div>
           ))}
        </div>
      )}
    </div>
  );
};

const Profile: React.FC = () => {
  const user = {
    name: 'Ege Demir',
    handle: '@egefest',
    avatar: 'https://i.pravatar.cc/150?u=ege',
    hobbies: ['Techno', 'Photography', 'Camping'],
    badges: ['Early Bird', 'Socializer', 'Organized'],
    attending: 4,
    saved: 12
  };

  return (
    <div className="pb-24 animate-in fade-in duration-500 pt-12 px-6">
      <div className="flex flex-col items-center text-center mb-10">
        <div className="relative mb-4">
           <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-indigo-500 p-1" />
           <div className="absolute bottom-0 right-0 bg-pink-500 p-2 rounded-full border-4 border-slate-950">
             <Heart size={16} fill="white" className="text-white" />
           </div>
        </div>
        <h1 className="text-3xl font-black text-white italic">{user.name}</h1>
        <p className="text-indigo-400 font-bold">{user.handle}</p>
        
        <div className="flex gap-4 mt-6">
           <div className="bg-slate-900 border border-slate-800 px-6 py-2 rounded-2xl">
             <p className="text-2xl font-black">{user.attending}</p>
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Attended</p>
           </div>
           <div className="bg-slate-900 border border-slate-800 px-6 py-2 rounded-2xl">
             <p className="text-2xl font-black">{user.saved}</p>
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Wishlist</p>
           </div>
        </div>
      </div>

      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">My Interests <Filter size={16} className="text-indigo-500" /></h3>
        <div className="flex flex-wrap gap-2">
          {user.hobbies.map(h => (
            <span key={h} className="bg-indigo-600/10 text-indigo-400 px-4 py-1.5 rounded-full text-sm font-bold border border-indigo-500/20">{h}</span>
          ))}
          <button className="bg-slate-900 text-slate-500 border border-slate-800 px-4 py-1.5 rounded-full text-sm font-bold">+</button>
        </div>
      </section>

      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4">Achievements</h3>
        <div className="grid grid-cols-3 gap-4">
           {user.badges.map(b => (
             <div key={b} className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex flex-col items-center text-center group">
               <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center mb-2 group-hover:bg-indigo-500 transition-colors">
                 <Sparkles size={24} className="text-indigo-400 group-hover:text-white" />
               </div>
               <span className="text-[10px] font-bold uppercase text-slate-400">{b}</span>
             </div>
           ))}
        </div>
      </section>

      <button className="w-full bg-pink-600 py-4 rounded-2xl font-black uppercase tracking-widest text-white shadow-xl shadow-pink-600/20">
        Festapp Plus – GO PRO
      </button>
    </div>
  );
};

// --- Main App Shell ---

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-lg mx-auto bg-slate-950 min-h-screen relative shadow-2xl">
        <Routes>
          <Route path="/" element={<Discovery />} />
          <Route path="/festival/:id" element={<FestivalDetails />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/social" element={<Social />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;
