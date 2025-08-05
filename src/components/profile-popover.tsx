import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Trophy, Settings, LogOut, Wallet, TrendingUp, Star, Zap, Crown, Medal, Award } from "lucide-react";

interface ProfilePopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  profit: number;
  trades: number;
  winRate: number;
  badges: string[];
}

export default function ProfilePopover({ isOpen, onClose }: ProfilePopoverProps) {
  const [activeTab, setActiveTab] = useState("profile");

  // Mock user data
  const user = {
    username: "MemeTrader69",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MemeTrader69",
    walletAddress: "0x742d35Cc6434C0532925a3b8D0C2Ac",
    balance: 4267.89,
    totalProfit: 12589.34,
    totalTrades: 847,
    winRate: 73.2,
    rank: 7,
    level: 42,
    xp: 8750,
    nextLevelXp: 10000,
    badges: ["⚡"],
    favoriteTokens: ["PEPE", "SHIB", "DOGE", "BONK"]
  };

  // Mock leaderboard data
  const leaderboard: LeaderboardEntry[] = [
    { rank: 1, username: "DiamondHands", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DiamondHands", profit: 45829.12, trades: 1205, winRate: 89.4, badges: ["👑", "💎", "🚀"] },
    { rank: 2, username: "MoonWalker", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MoonWalker", profit: 38471.65, trades: 932, winRate: 85.7, badges: ["🌙", "⚡", "🔥"] },
    { rank: 3, username: "PepeKing", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PepeKing", profit: 29834.88, trades: 756, winRate: 82.1, badges: ["🐸", "👑", "💰"] },
    { rank: 4, username: "ShibArmy", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShibArmy", profit: 23956.42, trades: 643, winRate: 79.8, badges: ["🐕", "⚔️", "🎯"] },
    { rank: 5, username: "DogeWhale", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DogeWhale", profit: 19742.33, trades: 521, winRate: 77.5, badges: ["🐋", "🚀", "💎"] },
    { rank: 6, username: "RocketFuel", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RocketFuel", profit: 15638.91, trades: 489, winRate: 75.2, badges: ["🚀", "⛽", "🔥"] },
    { rank: 7, username: "MemeTrader69", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MemeTrader69", profit: 12589.34, trades: 847, winRate: 73.2, badges: ["🚀", "💎", "🔥"] },
  ];

  const tabs = [
    { key: "profile", label: "Profile", icon: User },
    { key: "leaderboard", label: "Leaderboard", icon: Trophy },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Popover */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="fixed top-20 right-6 w-96 bg-dark-secondary rounded-2xl border border-dark-tertiary/50 shadow-2xl z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-accent-cyan/10 to-accent-orange/10">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.username}
                  className="w-16 h-16 rounded-full border-2 border-accent-cyan"
                />
                <div className="absolute -bottom-1 -right-1 bg-accent-green text-dark-primary text-xs font-bold px-2 py-0.5 rounded-full">
                  L{user.level}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold">{user.username}</h3>
                <p className="text-text-muted text-sm">Rank #{user.rank} • {user.badges.join(" ")}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="w-20 h-2 bg-dark-tertiary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-accent-cyan to-accent-orange"
                      style={{ width: `${(user.xp / user.nextLevelXp) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-text-muted">{user.xp}/{user.nextLevelXp} XP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-dark-tertiary/50">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 flex items-center space-x-2 py-3 px-4 text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? "bg-accent-cyan/10 text-accent-cyan border-b-2 border-accent-cyan"
                      : "text-text-secondary hover:text-text-primary hover:bg-dark-tertiary/30"
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="max-h-96 overflow-y-auto">
            {activeTab === "profile" && (
              <div className="p-6 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-primary rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Wallet className="w-4 h-4 text-accent-green" />
                      <span className="text-sm text-text-muted">Balance</span>
                    </div>
                    <p className="text-lg font-bold">${user.balance.toLocaleString()}</p>
                  </div>
                  <div className="bg-dark-primary rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-accent-cyan" />
                      <span className="text-sm text-text-muted">Total Profit</span>
                    </div>
                    <p className="text-lg font-bold text-accent-green">+${user.totalProfit.toLocaleString()}</p>
                  </div>
                  <div className="bg-dark-primary rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Zap className="w-4 h-4 text-accent-orange" />
                      <span className="text-sm text-text-muted">Trades</span>
                    </div>
                    <p className="text-lg font-bold">{user.totalTrades.toLocaleString()}</p>
                  </div>
                  <div className="bg-dark-primary rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Star className="w-4 h-4 text-accent-cyan" />
                      <span className="text-sm text-text-muted">Win Rate</span>
                    </div>
                    <p className="text-lg font-bold">{user.winRate}%</p>
                  </div>
                </div>

                {/* Wallet */}
                <div className="bg-dark-primary rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Wallet Address</h4>
                  <p className="text-sm text-text-muted font-mono bg-dark-tertiary px-3 py-2 rounded">
                    {user.walletAddress}...
                  </p>
                </div>

                {/* Favorite Tokens */}
                <div>
                  <h4 className="font-semibold mb-3">Favorite Tokens</h4>
                  <div className="flex flex-wrap gap-2">
                    {user.favoriteTokens.map((token) => (
                      <span 
                        key={token}
                        className="bg-accent-cyan/20 text-accent-cyan px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "leaderboard" && (
              <div className="p-6">
                <div className="space-y-3">
                  {leaderboard.map((entry) => (
                    <div 
                      key={entry.rank}
                      className={`flex items-center space-x-4 p-3 rounded-lg transition-colors ${
                        entry.username === user.username 
                          ? "bg-accent-cyan/10 border border-accent-cyan/20" 
                          : "bg-dark-primary hover:bg-dark-tertiary/30"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          entry.rank === 1 ? "bg-yellow-500 text-black" :
                          entry.rank === 2 ? "bg-gray-400 text-black" :
                          entry.rank === 3 ? "bg-yellow-600 text-black" :
                          "bg-dark-tertiary text-text-muted"
                        }`}>
                          {entry.rank <= 3 ? (
                            entry.rank === 1 ? <Crown className="w-3 h-3" /> :
                            entry.rank === 2 ? <Medal className="w-3 h-3" /> :
                            <Award className="w-3 h-3" />
                          ) : entry.rank}
                        </div>
                        <img 
                          src={entry.avatar} 
                          alt={entry.username}
                          className="w-8 h-8 rounded-full"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold truncate">{entry.username}</p>
                          <div className="flex space-x-1">
                            {entry.badges.map((badge, i) => (
                              <span key={i} className="text-xs">{badge}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-text-muted">
                          <span>Profit: <span className="text-accent-green">+${entry.profit.toLocaleString()}</span></span>
                          <span>Trades: {entry.trades}</span>
                          <span>Win: {entry.winRate}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="p-6 space-y-4">
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-primary rounded-lg hover:bg-dark-tertiary/30 transition-colors">
                    <User className="w-5 h-5" />
                    <span>Edit Profile</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-primary rounded-lg hover:bg-dark-tertiary/30 transition-colors">
                    <Wallet className="w-5 h-5" />
                    <span>Wallet Settings</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-primary rounded-lg hover:bg-dark-tertiary/30 transition-colors">
                    <Settings className="w-5 h-5" />
                    <span>Preferences</span>
                  </button>
                  <hr className="border-dark-tertiary/50" />
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-primary rounded-lg hover:bg-accent-red/20 text-accent-red transition-colors">
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}