import { CheckCircle2, TrendingUp, Trophy, Target } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8 fade-in pb-10">
      
      {/* Banner de Perfil */}
      <div className="relative w-full h-72 rounded-3xl overflow-hidden group border border-white/5 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-[#05050A]" />
        <img 
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop" 
          alt="Gaming Setup" 
          className="w-full h-full object-cover mix-blend-overlay opacity-40 group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#05050A] via-[#05050A]/80 to-transparent flex items-end gap-6">
          <div className="w-28 h-28 rounded-full border-4 border-[#05050A] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <img src="https://github.com/maryhunter177-jpg.png" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="mb-2 flex-1">
            <h1 className="text-4xl font-bold text-white flex items-center gap-2">
              Mariana Hunter <CheckCircle2 size={24} className="text-moplay-gold fill-black" />
            </h1>
            <p className="text-moplay-gold font-medium text-lg">@maryhunter • Pro Developer</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<TrendingUp size={24} className="text-green-400" />} title="Total Earnings" value="15,400 LC" sub="+12% this week" borderColor="border-green-500/20" />
        <StatCard icon={<Trophy size={24} className="text-moplay-gold" />} title="Matches Won" value="42" sub="Win rate 68%" borderColor="border-moplay-gold/20" />
        <StatCard icon={<Target size={24} className="text-purple-400" />} title="Global Rank" value="#1,204" sub="Top 5% Players" borderColor="border-purple-500/20" />
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, sub, borderColor }: any) {
  return (
    <div className={`p-6 rounded-3xl bg-[#0F1016] border ${borderColor} hover:border-opacity-50 transition-colors group`}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">{icon}</div>
        <span className="text-xs font-bold text-gray-500 bg-black/30 px-2 py-1 rounded-lg">LIVE</span>
      </div>
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
      <p className="text-xs text-gray-500 mt-2">{sub}</p>
    </div>
  );
}