import Link from "next/link";
import { ChevronLeft, Users, Trophy, Swords, Tv, Signal, Lock } from "lucide-react";

export default function MK3LobbyPage() {
  return (
    <div className="space-y-6 fade-in pb-10">
      
      {/* --- CABEÇALHO DO JOGO --- */}
      <div className="relative h-64 rounded-3xl overflow-hidden border border-moplay-gold/20 shadow-[0_0_40px_rgba(200,0,0,0.2)]">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
        <img 
          src="/game-mk3.webp" 
          className="w-full h-full object-cover"
          alt="Mortal Kombat 3 Ultimate"
        />
        
        <div className="absolute bottom-0 left-0 p-8 z-20">
          <Link href="/dashboard/competitions" className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors">
            <ChevronLeft size={18} /> Back to Tournaments
          </Link>
          <h1 className="text-4xl font-extrabold text-white uppercase tracking-widest">
            Ultimate MK3 <span className="text-moplay-gold">Arena</span>
          </h1>
          <p className="text-gray-300 mt-2 flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1"><Users size={16} className="text-blue-400"/> 142 Players Online</span>
            <span className="flex items-center gap-1"><Trophy size={16} className="text-moplay-gold"/> Prize: 100 LC / Match</span>
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="flex-1 bg-moplay-gold hover:bg-moplay-goldHover text-black font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-lg uppercase">
          <Swords size={24} /> Create New Room
        </button>
        <button className="flex-1 bg-[#0F1016] border border-white/10 hover:bg-white/5 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
          <Tv size={24} /> Spectate Matches
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Signal size={20} className="text-green-500" /> Live Challenges (Lobby)
        </h2>

        <div className="grid gap-3">
          <RoomCard id="001" host="Scorpion_King" rank="Pro" status="waiting" bet="50 LC" ping="12ms" />
          <RoomCard id="002" host="SubZero_BR" opponent="NoobSaibot" status="playing" bet="100 LC" ping="24ms" />
          <RoomCard id="003" host="Kitana_Wins" rank="Semi-Pro" status="waiting" bet="10 LC" ping="15ms" />
        </div>
      </div>
    </div>
  );
}

function RoomCard({ id, host, opponent, rank, status, bet, ping }: any) {
  const isWaiting = status === "waiting";

  return (
    <div className="bg-[#0F1016] border border-white/5 p-4 rounded-xl flex items-center justify-between hover:border-white/10 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center font-mono text-gray-500 text-xs border border-white/5">#{id}</div>
        <div>
          <h3 className="text-white font-bold text-sm flex items-center gap-2">
            {host} {rank && <span className="bg-moplay-gold text-black text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">{rank}</span>}
            {opponent && <span className="text-gray-500 font-normal">vs {opponent}</span>}
          </h3>
          <p className="text-gray-500 text-xs mt-1">Ping: <span className="text-green-500">{ping}</span></p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-gray-500 uppercase font-bold">Entry Fee</p>
          <p className="text-moplay-gold font-bold">{bet}</p>
        </div>

        {isWaiting ? (
          /* O LINK QUE LEVA PARA A TELA DO JOGO */
          <Link href="/dashboard/competitions/mk3/play">
            <button className="bg-green-600 hover:bg-green-500 text-white text-sm font-bold px-6 py-2 rounded-lg transition-colors shadow-[0_0_15px_rgba(34,197,94,0.3)]">
              FIGHT
            </button>
          </Link>
        ) : (
          <button className="border border-white/20 text-gray-300 text-sm font-medium px-6 py-2 rounded-lg">Watch</button>
        )}
      </div>
    </div>
  );
}