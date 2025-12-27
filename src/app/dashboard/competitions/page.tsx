import Link from "next/link";
import { Trophy, Gamepad2, ChevronRight } from "lucide-react";

export default function CompetitionsPage() {
  return (
    <div className="space-y-8 fade-in pb-10">
      
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Trophy className="text-moplay-gold" size={32} /> Active Tournaments
          </h1>
          <p className="text-gray-400">Join official tournaments and compete for real rewards.</p>
        </div>
      </div>

      {/* Destaque Principal */}
      <div className="relative h-80 rounded-3xl overflow-hidden border border-moplay-gold/20 shadow-[0_0_30px_rgba(255,200,0,0.1)] group">
        <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/60 to-transparent z-10" />
        {/* Imagem de Fundo funcional do Unsplash */}
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          alt="Tournament Banner"
        />
        <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
          <div className="flex items-center gap-2 mb-2">
            <Gamepad2 className="text-moplay-gold" size={20} />
            <span className="text-moplay-gold font-bold tracking-widest text-sm uppercase">Global Championship</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Season 2 Finals</h2>
          <button className="bg-moplay-gold hover:bg-moplay-goldHover text-black font-bold px-8 py-3 rounded-xl flex items-center gap-2">
            Join Tournament Now <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Lista de Jogos */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6">Upcoming Matches</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* LINK PARA O MK3 */}
          <Link href="/dashboard/competitions/mk3">
            <div className="bg-[#0F1016] border border-white/5 rounded-2xl overflow-hidden hover:border-moplay-gold/50 transition-all group cursor-pointer flex h-40 relative">
               <div className="absolute top-2 right-2 z-20 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulse">LIVE</div>
               <div className="w-1/3 relative">
                 {/* CORREÇÃO AQUI: Mudamos de .jpg para .webp para bater com seu arquivo na pasta public */}
                 <img src="/game-mk3.webp" className="w-full h-full object-cover" alt="MK3" />
               </div>
               <div className="flex-1 p-5 flex flex-col justify-between">
                 <div>
                   <h4 className="text-white font-bold text-lg group-hover:text-moplay-gold">Ultimate MK3 Arena</h4>
                   <p className="text-gray-500 text-xs mt-1">Retro Arcade • 1v1</p>
                 </div>
                 <div className="flex justify-between items-end">
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase">Prize</p>
                      <p className="text-moplay-gold font-bold text-sm">100 LC</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-500 text-[10px] uppercase">Online</p>
                      <p className="text-white font-bold text-sm">142</p>
                    </div>
                 </div>
               </div>
            </div>
          </Link>

          {/* Outro Jogo Exemplo */}
          <div className="bg-[#0F1016] border border-white/5 rounded-2xl p-6 flex items-center justify-center text-gray-700 italic text-sm">
             More games coming soon...
          </div>

        </div>
      </div>
    </div>
  );
}