import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet, Award, Target, Activity } from "lucide-react";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock portfolio data
  const portfolio = {
    totalValue: 24567.89,
    totalChange: 1234.56,
    changePercent: 5.27,
    tokens: [
      { symbol: "PEPE", name: "Pepe Coin", amount: 1000000, value: 8923.45, change: 12.34, changePercent: 15.2 },
      { symbol: "SHIB", name: "Shiba Inu", amount: 50000000, value: 7654.32, change: -234.56, changePercent: -2.97 },
      { symbol: "DOGE", name: "Dogecoin", amount: 25000, value: 5234.67, change: 456.78, changePercent: 9.58 },
      { symbol: "WOJAK", name: "Wojak Coin", amount: 750000, value: 2755.45, change: 89.12, changePercent: 3.34 }
    ],
    trades: [
      { type: "buy", symbol: "PEPE", amount: 100000, price: 0.000012, total: 1200, time: "2h ago" },
      { type: "sell", symbol: "SHIB", amount: 5000000, price: 0.000008, total: 400, time: "5h ago" },
      { type: "buy", symbol: "DOGE", amount: 5000, price: 0.08, total: 400, time: "1d ago" }
    ]
  };

  const tabs = [
    { key: "overview", label: "Overview", icon: Wallet },
    { key: "positions", label: "Positions", icon: Target },
    { key: "trades", label: "Trade History", icon: Activity },
    { key: "achievements", label: "Achievements", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-dark-primary pt-20">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold mb-2">💼 Portfolio Dashboard</h1>
          <p className="text-text-secondary">Track your meme coin investments and trading performance</p>
        </motion.div>

        {/* Portfolio Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-muted text-sm">Total Value</span>
              <Wallet className="w-4 h-4 text-accent-cyan" />
            </div>
            <div className="text-2xl font-bold">${portfolio.totalValue.toLocaleString()}</div>
            <div className={`text-sm ${portfolio.changePercent > 0 ? 'text-accent-green' : 'text-accent-red'} flex items-center space-x-1`}>
              {portfolio.changePercent > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{portfolio.changePercent > 0 ? '+' : ''}${portfolio.totalChange.toFixed(2)} ({portfolio.changePercent}%)</span>
            </div>
          </div>

          <div className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-muted text-sm">Total Tokens</span>
              <Target className="w-4 h-4 text-accent-orange" />
            </div>
            <div className="text-2xl font-bold">{portfolio.tokens.length}</div>
            <div className="text-sm text-text-muted">Active positions</div>
          </div>

          <div className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-muted text-sm">Best Performer</span>
              <TrendingUp className="w-4 h-4 text-accent-green" />
            </div>
            <div className="text-2xl font-bold">PEPE</div>
            <div className="text-sm text-accent-green">+15.2%</div>
          </div>

          <div className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-muted text-sm">Total Trades</span>
              <Activity className="w-4 h-4 text-accent-cyan" />
            </div>
            <div className="text-2xl font-bold">247</div>
            <div className="text-sm text-text-muted">All time</div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          className="flex space-x-1 mb-8 bg-dark-secondary/50 rounded-lg p-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === tab.key
                    ? "bg-accent-cyan text-dark-primary shadow-lg"
                    : "text-text-secondary hover:text-text-primary hover:bg-dark-tertiary/30"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {activeTab === "positions" && (
            <div className="space-y-4">
              {portfolio.tokens.map((token, index) => (
                <div key={token.symbol} className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary hover:border-accent-cyan/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-accent-cyan to-accent-orange rounded-full flex items-center justify-center font-bold">
                        {token.symbol.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{token.name}</h3>
                        <p className="text-text-muted">{token.amount.toLocaleString()} {token.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">${token.value.toLocaleString()}</div>
                      <div className={`text-sm ${token.changePercent > 0 ? 'text-accent-green' : 'text-accent-red'} flex items-center space-x-1`}>
                        {token.changePercent > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>{token.changePercent > 0 ? '+' : ''}${token.change.toFixed(2)} ({token.changePercent}%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "trades" && (
            <div className="space-y-4">
              {portfolio.trades.map((trade, index) => (
                <div key={index} className="bg-dark-secondary rounded-xl p-6 border border-dark-tertiary">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                        trade.type === 'buy' ? 'bg-accent-green text-dark-primary' : 'bg-accent-red text-dark-primary'
                      }`}>
                        {trade.type.toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold">{trade.amount.toLocaleString()} {trade.symbol}</div>
                        <div className="text-sm text-text-muted">at ${trade.price.toFixed(6)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${trade.total.toFixed(2)}</div>
                      <div className="text-sm text-text-muted">{trade.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Diamond Hands", description: "Hold a position for 30+ days", icon: "💎", unlocked: true },
                { title: "Rocket Fuel", description: "Make 10 profitable trades", icon: "🚀", unlocked: true },
                { title: "Meme Lord", description: "Trade 5+ different meme coins", icon: "👑", unlocked: true },
                { title: "Moon Walker", description: "Achieve 100%+ gains", icon: "🌙", unlocked: false },
                { title: "Whale Status", description: "Portfolio value over $50K", icon: "🐋", unlocked: false },
                { title: "Trading Legend", description: "100+ successful trades", icon: "⚡", unlocked: false }
              ].map((achievement, index) => (
                <div key={index} className={`bg-dark-secondary rounded-xl p-6 border transition-colors ${
                  achievement.unlocked ? 'border-accent-green' : 'border-dark-tertiary'
                }`}>
                  <div className="text-center">
                    <div className={`text-4xl mb-3 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <h3 className="font-bold mb-2">{achievement.title}</h3>
                    <p className="text-sm text-text-muted">{achievement.description}</p>
                    {achievement.unlocked ? (
                      <div className="mt-3 text-xs bg-accent-green text-dark-primary px-3 py-1 rounded-full inline-block">
                        UNLOCKED
                      </div>
                    ) : (
                      <div className="mt-3 text-xs bg-dark-tertiary text-text-muted px-3 py-1 rounded-full inline-block">
                        LOCKED
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}