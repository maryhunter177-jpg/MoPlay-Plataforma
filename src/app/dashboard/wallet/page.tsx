import { 
  ArrowUpRight, ArrowDownLeft, Wallet, CreditCard, RefreshCw, 
  History, DollarSign, TrendingUp 
} from "lucide-react";

export default function WalletPage() {
  return (
    <div className="space-y-8 fade-in pb-10">
      
      {/* Título da Seção */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Wallet</h1>
          <p className="text-gray-400 text-sm">Manage your earnings and deposits.</p>
        </div>
        <button className="bg-[#0F1016] hover:bg-white/5 border border-white/10 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors">
          <History size={16} /> Transaction Report
        </button>
      </div>

      {/* --- CARTÃO PRINCIPAL (SALDO) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cartão de Crédito Virtual */}
        <div className="lg:col-span-2 relative h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-moplay-gold via-yellow-600 to-yellow-800 shadow-[0_10px_40px_rgba(255,200,0,0.2)] p-8 flex flex-col justify-between group">
           {/* Efeito de Brilho no Fundo */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/20 transition-all duration-700" />
           
           <div className="flex justify-between items-start z-10">
             <div>
               <p className="text-black/60 font-bold uppercase tracking-widest text-xs">Total Balance</p>
               <h2 className="text-5xl font-extrabold text-black mt-1">15,400 <span className="text-2xl opacity-70">LC</span></h2>
               <p className="text-black/70 text-sm font-medium mt-1">≈ $ 154.00 USD</p>
             </div>
             <Wallet className="text-black/20" size={48} />
           </div>

           <div className="flex justify-between items-end z-10">
             <div>
                <p className="text-black/60 font-bold text-xs uppercase mb-1">Holder</p>
                <p className="text-black font-bold text-lg tracking-wide">MARIANA HUNTER</p>
             </div>
             <div className="text-right">
                <p className="text-black font-bold text-xl">**** 8829</p>
             </div>
           </div>
        </div>

        {/* Ações Rápidas (Botões) */}
        <div className="space-y-4">
          <ActionButton 
            icon={<ArrowDownLeft size={24} />} 
            title="Deposit" 
            desc="Add funds via Pix/Card" 
            color="bg-green-500/20 text-green-400 border-green-500/20" 
          />
          <ActionButton 
            icon={<ArrowUpRight size={24} />} 
            title="Withdraw" 
            desc="Transfer to Bank Account" 
            color="bg-red-500/20 text-red-400 border-red-500/20" 
          />
          <ActionButton 
            icon={<RefreshCw size={24} />} 
            title="Exchange" 
            desc="Convert LC to USD/BRL" 
            color="bg-blue-500/20 text-blue-400 border-blue-500/20" 
          />
        </div>
      </div>

      {/* --- GRÁFICO E EXTRATO --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Gráfico Simulado (Esquerda) */}
        <div className="lg:col-span-2 bg-[#0F1016] border border-white/5 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-moplay-gold" /> Income Analysis
            </h3>
            <select className="bg-black/30 text-white text-xs border border-white/10 rounded-lg px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last Month</option>
            </select>
          </div>
          
          {/* Barras do Gráfico (Apenas Visual) */}
          <div className="h-48 flex items-end justify-between gap-2 px-2">
            {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
              <div key={i} className="w-full bg-white/5 rounded-t-lg relative group hover:bg-moplay-gold/20 transition-colors">
                <div 
                  style={{ height: `${h}%` }} 
                  className="absolute bottom-0 w-full bg-gradient-to-t from-moplay-gold to-yellow-600 rounded-t-lg opacity-80 group-hover:opacity-100 transition-all"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2 px-2">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        {/* Lista de Últimas Transações (Direita) */}
        <div className="bg-[#0F1016] border border-white/5 rounded-3xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            <TransactionItem 
              type="deposit" 
              title="Tournament Prize" 
              date="Today, 10:23 AM" 
              amount="+ 1,200 LC" 
            />
            <TransactionItem 
              type="withdraw" 
              title="Withdrawal to Pix" 
              date="Yesterday, 08:45 PM" 
              amount="- 500 LC" 
            />
            <TransactionItem 
              type="deposit" 
              title="Daily Reward" 
              date="Dec 24, 09:00 AM" 
              amount="+ 50 LC" 
            />
             <TransactionItem 
              type="expense" 
              title="Skin Purchase" 
              date="Dec 23, 02:15 PM" 
              amount="- 120 LC" 
            />
          </div>
          
          <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-white text-xs hover:bg-white/5 transition-colors">
            View All History
          </button>
        </div>

      </div>
    </div>
  );
}

// --- Componentes Pequenos para Limpar o Código ---

function ActionButton({ icon, title, desc, color }: any) {
  return (
    <button className={`w-full h-[78px] flex items-center gap-4 px-6 rounded-2xl border transition-all hover:scale-[1.02] active:scale-95 ${color} bg-opacity-10 border-opacity-20`}>
      <div className={`p-2 rounded-full bg-black/20`}>{icon}</div>
      <div className="text-left">
        <p className="font-bold text-white">{title}</p>
        <p className="text-xs opacity-70">{desc}</p>
      </div>
    </button>
  );
}

function TransactionItem({ type, title, date, amount }: any) {
  const isPositive = amount.includes("+");
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
          {isPositive ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
        </div>
        <div>
          <p className="text-sm font-bold text-white">{title}</p>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <span className={`font-bold text-sm ${isPositive ? 'text-green-400' : 'text-white'}`}>
        {amount}
      </span>
    </div>
  );
}