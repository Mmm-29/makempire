import { useState } from "react";

/* ─── Page content components ─── */
function DashboardContent() {
  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      {/* Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div>
            <h2 className="text-5xl font-bold">NIFTY 50</h2>
            <p className="text-green-400 text-2xl mt-2">+1.24% Today</p>
          </div>
          <button className="bg-red-500/20 text-red-400 border border-red-500/30 px-6 py-3 rounded-2xl w-fit">
            Expiry Fast Mode
          </button>
        </div>
        <div className="h-[450px] rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#22d3ee,_transparent_70%)]" />
          <div className="absolute inset-8">
            <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full">
              <polyline fill="none" stroke="#22d3ee" strokeWidth="4"
                points="0,180 60,150 120,160 180,100 240,120 300,80 360,100 420,40 500,60" />
            </svg>
          </div>
        </div>
      </div>

      {/* Quick Order */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <h2 className="text-cyan-400 text-3xl font-bold mb-6">Quick Order</h2>
        <div className="bg-slate-800 rounded-2xl p-5 mb-6">
          <p className="text-slate-400 mb-2">Strike Price</p>
          <p className="text-3xl font-bold">24500 CE</p>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button className="bg-green-500 hover:bg-green-400 transition text-black font-bold py-4 rounded-2xl text-xl">BUY</button>
          <button className="bg-red-500 hover:bg-red-400 transition text-black font-bold py-4 rounded-2xl text-xl">SELL</button>
        </div>
        <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-cyan-400 text-2xl font-bold">AI Signals</h3>
            <span className="text-slate-400">Live</span>
          </div>
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-2xl p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">NIFTY 24500 CE</p>
                <p className="text-sm text-slate-400">Accuracy 89%</p>
              </div>
              <button className="bg-green-500 text-black px-4 py-2 rounded-xl font-bold">BUY</button>
            </div>
            <div className="bg-slate-800 rounded-2xl p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">BANKNIFTY 52500 PE</p>
                <p className="text-sm text-slate-400">Accuracy 81%</p>
              </div>
              <button className="bg-red-500 text-black px-4 py-2 rounded-xl font-bold">SELL</button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 rounded-2xl p-4">
            <p className="text-slate-400 text-sm">Margin</p>
            <p className="font-bold text-xl mt-2">₹1,25,000</p>
          </div>
          <div className="bg-slate-800 rounded-2xl p-4">
            <p className="text-slate-400 text-sm">PnL</p>
            <p className="font-bold text-green-400 text-xl mt-2">+₹4,250</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WatchlistContent() {
  const items = [
    { name: "NIFTY 24500 CE", ltp: "312.50", chg: "+4.2%", pos: true },
    { name: "NIFTY 24400 PE", ltp: "198.75", chg: "-2.1%", pos: false },
    { name: "BANKNIFTY 52500 CE", ltp: "445.00", chg: "+6.8%", pos: true },
    { name: "BANKNIFTY 52000 PE", ltp: "278.30", chg: "-1.5%", pos: false },
    { name: "NIFTY 24600 CE", ltp: "145.20", chg: "+9.3%", pos: true },
  ];
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
      <h2 className="text-cyan-400 text-3xl font-bold mb-6">Watchlist</h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="bg-slate-800 rounded-2xl p-4 flex justify-between items-center hover:border hover:border-cyan-500/40 transition">
            <div>
              <p className="font-semibold text-lg">{item.name}</p>
              <p className="text-slate-400 text-sm">LTP: ₹{item.ltp}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`text-lg font-bold ${item.pos ? "text-green-400" : "text-red-400"}`}>{item.chg}</span>
              <button className="bg-green-500 text-black px-3 py-1 rounded-xl text-sm font-bold">BUY</button>
              <button className="bg-red-500 text-black px-3 py-1 rounded-xl text-sm font-bold">SELL</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OptionChainContent() {
  const rows = [
    { strike: 24200, callOI: "12.4L", callLTP: "520", putLTP: "85", putOI: "4.2L" },
    { strike: 24300, callOI: "18.7L", callLTP: "430", putLTP: "115", putOI: "6.8L" },
    { strike: 24400, callOI: "24.1L", callLTP: "330", putLTP: "165", putOI: "9.3L" },
    { strike: 24500, callOI: "31.5L", callLTP: "248", putLTP: "230", putOI: "14.7L", atm: true },
    { strike: 24600, callOI: "22.9L", callLTP: "165", putLTP: "318", putOI: "11.2L" },
    { strike: 24700, callOI: "15.3L", callLTP: "98", putLTP: "428", putOI: "7.4L" },
    { strike: 24800, callOI: "8.6L", callLTP: "52", putLTP: "560", putOI: "3.9L" },
  ];
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
      <h2 className="text-cyan-400 text-3xl font-bold mb-6">Option Chain — NIFTY</h2>
      <table className="w-full text-center text-sm md:text-base">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="py-3 text-green-400">OI (CE)</th>
            <th className="py-3 text-green-400">LTP (CE)</th>
            <th className="py-3 text-cyan-400 text-lg">Strike</th>
            <th className="py-3 text-red-400">LTP (PE)</th>
            <th className="py-3 text-red-400">OI (PE)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b border-slate-800 ${r.atm ? "bg-cyan-500/10" : "hover:bg-slate-800"} transition`}>
              <td className="py-3 text-green-300">{r.callOI}</td>
              <td className="py-3 text-green-400 font-semibold">{r.callLTP}</td>
              <td className={`py-3 font-bold text-lg ${r.atm ? "text-cyan-400" : ""}`}>{r.strike}{r.atm ? " ★" : ""}</td>
              <td className="py-3 text-red-400 font-semibold">{r.putLTP}</td>
              <td className="py-3 text-red-300">{r.putOI}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrdersContent() {
  const orders = [
    { id: "ORD001", symbol: "NIFTY 24500 CE", type: "BUY", qty: 50, price: "245.00", status: "Executed", time: "09:32 AM" },
    { id: "ORD002", symbol: "BANKNIFTY 52500 PE", type: "SELL", qty: 25, price: "312.50", status: "Executed", time: "10:15 AM" },
    { id: "ORD003", symbol: "NIFTY 24600 CE", type: "BUY", qty: 50, price: "145.20", status: "Pending", time: "11:02 AM" },
    { id: "ORD004", symbol: "NIFTY 24400 PE", type: "SELL", qty: 50, price: "198.75", status: "Cancelled", time: "11:45 AM" },
  ];
  const statusColor = { Executed: "text-green-400", Pending: "text-yellow-400", Cancelled: "text-red-400" };
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
      <h2 className="text-cyan-400 text-3xl font-bold mb-6">Orders</h2>
      <table className="w-full text-sm md:text-base">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700 text-left">
            <th className="py-3 pr-4">Order ID</th>
            <th className="py-3 pr-4">Symbol</th>
            <th className="py-3 pr-4">Type</th>
            <th className="py-3 pr-4">Qty</th>
            <th className="py-3 pr-4">Price</th>
            <th className="py-3 pr-4">Status</th>
            <th className="py-3">Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <tr key={i} className="border-b border-slate-800 hover:bg-slate-800 transition">
              <td className="py-3 pr-4 text-slate-400">{o.id}</td>
              <td className="py-3 pr-4 font-semibold">{o.symbol}</td>
              <td className={`py-3 pr-4 font-bold ${o.type === "BUY" ? "text-green-400" : "text-red-400"}`}>{o.type}</td>
              <td className="py-3 pr-4">{o.qty}</td>
              <td className="py-3 pr-4">₹{o.price}</td>
              <td className={`py-3 pr-4 font-semibold ${statusColor[o.status]}`}>{o.status}</td>
              <td className="py-3 text-slate-400">{o.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PositionsContent() {
  const positions = [
    { symbol: "NIFTY 24500 CE", qty: 50, avgPrice: "230.00", ltp: "248.00", pnl: "+900", pos: true },
    { symbol: "BANKNIFTY 52500 PE", qty: 25, avgPrice: "320.00", ltp: "298.00", pnl: "-550", pos: false },
    { symbol: "NIFTY 24600 CE", qty: 50, avgPrice: "138.00", ltp: "145.20", pnl: "+360", pos: true },
  ];
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
      <h2 className="text-cyan-400 text-3xl font-bold mb-6">Positions</h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800 rounded-2xl p-4 text-center">
          <p className="text-slate-400 text-sm mb-1">Total PnL</p>
          <p className="text-green-400 font-bold text-2xl">+₹710</p>
        </div>
        <div className="bg-slate-800 rounded-2xl p-4 text-center">
          <p className="text-slate-400 text-sm mb-1">Margin Used</p>
          <p className="font-bold text-2xl">₹82,500</p>
        </div>
        <div className="bg-slate-800 rounded-2xl p-4 text-center">
          <p className="text-slate-400 text-sm mb-1">Open Positions</p>
          <p className="font-bold text-2xl">3</p>
        </div>
      </div>
      <table className="w-full text-sm md:text-base">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700 text-left">
            <th className="py-3 pr-4">Symbol</th>
            <th className="py-3 pr-4">Qty</th>
            <th className="py-3 pr-4">Avg Price</th>
            <th className="py-3 pr-4">LTP</th>
            <th className="py-3">PnL</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((p, i) => (
            <tr key={i} className="border-b border-slate-800 hover:bg-slate-800 transition">
              <td className="py-3 pr-4 font-semibold">{p.symbol}</td>
              <td className="py-3 pr-4">{p.qty}</td>
              <td className="py-3 pr-4">₹{p.avgPrice}</td>
              <td className="py-3 pr-4">₹{p.ltp}</td>
              <td className={`py-3 font-bold ${p.pos ? "text-green-400" : "text-red-400"}`}>{p.pnl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── Main App ─── */
const MENU_ITEMS = [
  { id: "dashboard",     label: "Dashboard",     icon: "🏠" },
  { id: "watchlist",     label: "Watchlist",     icon: "📋" },
  { id: "option-chain",  label: "Option Chain",  icon: "🔗" },
  { id: "orders",        label: "Orders",        icon: "📝" },
  { id: "positions",     label: "Positions",     icon: "💼" },
];

const CONTENT_MAP = {
  dashboard:     <DashboardContent />,
  watchlist:     <WatchlistContent />,
  "option-chain":<OptionChainContent />,
  orders:        <OrdersContent />,
  positions:     <PositionsContent />,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    { title: "Fast Execution", description: "Execute trades instantly during high volatility and expiry sessions.", icon: "⚡" },
    { title: "Smart Watchlist", description: "Track strikes quickly with one-click access and live updates.", icon: "📈" },
    { title: "Expiry Fast Mode", description: "Simplified interface specially designed for expiry-day traders.", icon: "🚀" },
    { title: "Advanced Charts", description: "TradingView-powered charts with indicators and multi-layout support.", icon: "📊" },
  ];

  const stats = [
    { label: "Active Traders", value: "50K+" },
    { label: "Orders Executed", value: "10M+" },
    { label: "Execution Speed", value: "0.01s" },
    { label: "Uptime", value: "99.9%" },
  ];

  const handleMenuClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-cyan-400">MakeEmpire</h1>

          <div className="hidden md:flex items-center gap-10 text-slate-300">
            <a href="#" className="hover:text-cyan-400 transition">Features</a>
            <a href="#" className="hover:text-cyan-400 transition">Dashboard</a>
            <a href="#" className="hover:text-cyan-400 transition">Pricing</a>
            <a href="#" className="hover:text-cyan-400 transition">Contact</a>
          </div>

          <button className="bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold px-6 py-3 rounded-2xl">
            Start Trading
          </button>
        </div>
      </nav>

      {/* Market Ticker */}
      <div className="border-b border-slate-800 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-wrap gap-10 text-lg">
          <div className="flex gap-3"><span className="font-bold">NIFTY</span><span>24,152</span><span className="text-green-400">+1.25%</span></div>
          <div className="flex gap-3"><span className="font-bold">BANKNIFTY</span><span>52,440</span><span className="text-green-400">+0.82%</span></div>
          <div className="flex gap-3"><span className="font-bold">SENSEX</span><span>79,210</span><span className="text-green-400">+0.67%</span></div>
        </div>
      </div>

      {/* Main Dashboard */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex gap-6">

          {/* ── Sidebar (desktop) ── */}
          <aside className="hidden lg:block w-[250px] flex-shrink-0">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sticky top-24">
              <h2 className="text-cyan-400 text-2xl font-bold mb-8">Menu</h2>
              <div className="space-y-2">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleMenuClick(item.id)}
                    className={`w-full text-left flex items-center gap-3 px-4 py-4 rounded-2xl text-lg transition
                      ${activeTab === item.id
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "hover:bg-slate-800 text-slate-300"}`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* Mobile top bar: active tab title + three-dot button */}
            <div className="lg:hidden flex items-center justify-between mb-4 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4">
              <span className="text-cyan-400 text-xl font-bold">
                {MENU_ITEMS.find(m => m.id === activeTab)?.icon}{" "}
                {MENU_ITEMS.find(m => m.id === activeTab)?.label}
              </span>

              {/* Three-dot button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex flex-col gap-[5px] p-2 rounded-xl hover:bg-slate-700 transition"
                aria-label="Open menu"
              >
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full block"></span>
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full block"></span>
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full block"></span>
              </button>
            </div>

            {/* Mobile dropdown menu */}
            {mobileMenuOpen && (
              <div className="lg:hidden mb-4 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/60">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleMenuClick(item.id)}
                    className={`w-full text-left flex items-center gap-4 px-6 py-4 text-lg transition border-b border-slate-800 last:border-0
                      ${activeTab === item.id
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "hover:bg-slate-800 text-slate-300"}`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                    {activeTab === item.id && (
                      <span className="ml-auto text-cyan-400 text-sm font-bold">● Active</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Active page content */}
            {CONTENT_MAP[activeTab]}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
              <h2 className="text-4xl font-bold text-cyan-400 mb-3">{item.value}</h2>
              <p className="text-slate-400 text-lg">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold mb-4">Designed For Serious Traders</h2>
          <p className="text-slate-400 text-xl">Modern trading experience with premium tools.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition">
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-slate-500">© 2026 MakeEmpire. All rights reserved.</p>
          <div className="flex gap-6 text-slate-400">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
