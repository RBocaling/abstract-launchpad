import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Star, TrendingUp, Zap, Eye, Twitter, Globe } from "lucide-react";
import { mockTokens } from "@/lib/mock-data";

export default function LaunchpadPage() {
  const [activeTab, setActiveTab] = useState("graduating");

 const { data: tokens, isLoading } = useQuery({
  queryKey: ["/api/tokens"],
  queryFn: async () => {
    await new Promise(res => setTimeout(res, 300));
    return mockTokens;
  }
});

  const filteredTokens = tokens?.filter(token => {
    if (activeTab === "newly-created") return new Date().getTime() - new Date(token.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;
    if (activeTab === "graduated") return token.isGraduated;
    if (activeTab === "graduating") return !token.isGraduated && parseFloat(token.marketCap) > 10000;
    if (activeTab === "watchlist") return parseFloat(token.marketCap) > 40000;
    return true;
  }) || [];

  const tabs = [
    { key: "graduating", label: "Graduating", icon: TrendingUp },
    { key: "newly-created", label: "Newly Created", icon: Zap },
    { key: "graduated", label: "Graduated", icon: Star },
    { key: "watchlist", label: "Watchlist", icon: Eye },
  ];

  const formatMarketCap = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return `$${value.toFixed(0)}`;
  };

  const formatSupply = (supply: string) => {
    const num = parseInt(supply);
    if (num >= 1000000000) return `${(num / 1000000000).toFixed(1)}B`;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const get24hChange = () => (Math.random() - 0.5) * 40;
  const getHolders = () => Math.floor(Math.random() * 200) + 10;
  const getLikesScore = () => Math.floor(Math.random() * 100);

  return (
    <div className="min-h-screen bg-dark-primary pt-16 sm:pt-20">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        {/* Header */}
        <motion.div 
          className="mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1"> Meme Token Explorer</h1>
          <p className="text-text-secondary text-sm sm:text-base">Find the next 100x meme coin before it moons</p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          className="flex overflow-x-auto scrollbar-hide gap-1 mb-4 sm:mb-6 bg-dark-secondary/50 rounded-lg p-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const tokensCount = filteredTokens.length;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-md font-medium transition-all text-xs sm:text-sm whitespace-nowrap min-w-fit ${
                  activeTab === tab.key
                    ? "bg-accent-cyan text-dark-primary shadow-lg"
                    : "text-text-secondary hover:text-text-primary hover:bg-dark-tertiary/30"
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="font-medium">{tab.label}</span>
                <div className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${
                  activeTab === tab.key ? 'bg-dark-primary/20' : 'bg-accent-cyan/20'
                }`}>
                  {tokensCount}
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Mobile-First Responsive Table */}
        <motion.div 
          className="bg-dark-secondary/80 rounded-xl overflow-hidden border border-dark-tertiary/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Mobile Table Header */}
          <div className="block sm:hidden px-3 py-3 border-b border-dark-tertiary/50 bg-dark-primary/50">
            <div className="text-text-muted text-xs font-medium uppercase tracking-wider">
              Meme Tokens ({filteredTokens.length})
            </div>
          </div>
          
          {/* Desktop Table Header */}
          <div className="hidden sm:grid sm:grid-cols-6 lg:grid-cols-12 gap-3 px-4 py-3 border-b border-dark-tertiary/50 text-text-muted text-xs font-medium uppercase tracking-wider bg-dark-primary/50">
            <div className="col-span-2 lg:col-span-3">Token</div>
            <div className="col-span-2 lg:col-span-2 text-right">Price/24h</div>
            <div className="col-span-1 lg:col-span-2 text-right">Market Cap</div>
            <div className="hidden lg:block lg:col-span-2 text-right">Volume</div>
            <div className="hidden lg:block lg:col-span-1 text-right">Liquidity</div>
            <div className="hidden lg:block lg:col-span-1 text-right">Holders</div>
            <div className="hidden lg:block lg:col-span-1 text-right">Activity</div>
            <div className="col-span-1 lg:col-span-0 text-right">Trade</div>
          </div>

          {/* Table Body */}
          {isLoading ? (
            <div className="px-6 py-12 text-center text-text-secondary">
              <div className="animate-pulse">Loading meme coins...</div>
            </div>
          ) : filteredTokens.length === 0 ? (
            <div className="px-6 py-12 text-center text-text-secondary">
              No meme coins found in this category 😢
            </div>
          ) : (
            filteredTokens.map((token, index) => {
              const marketCap = parseFloat(token.marketCap);
              const change24h = get24hChange();
              const isPositive = change24h > 0;
              const volume24h = marketCap * (0.1 + Math.random() * 0.3);
              const liquidity = marketCap * (0.05 + Math.random() * 0.15);
              const holders = getHolders();
              const likesScore = getLikesScore();
              const price = marketCap / parseFloat(token.supply);
              
              return (
                <Link key={token.id} href={`/token/${token.id}`}>
                  {/* Mobile Layout */}
                  <div className="block sm:hidden border-b border-dark-tertiary/30 hover:bg-accent-cyan/5 transition-colors cursor-pointer group">
                    <div className="px-3 py-4">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={token.logoUrl} 
                          alt={token.name} 
                          className="w-10 h-10 rounded-full border border-dark-tertiary/50 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-sm truncate">{token.name}</span>
                              {token.isGraduated && (
                                <span className="bg-accent-green/20 text-accent-green text-xs px-1.5 py-0.5 rounded font-medium">
                                  ✓
                                </span>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="font-mono text-sm">
                                ${(marketCap / parseFloat(token.supply)) > 0.001 ? (marketCap / parseFloat(token.supply)).toFixed(4) : (marketCap / parseFloat(token.supply)).toExponential(2)}
                              </div>
                              <div className={`text-xs font-medium ${change24h > 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                                {change24h > 0 ? '+' : ''}{change24h.toFixed(1)}%
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center space-x-2 text-xs text-text-muted">
                              <span>{token.symbol}</span>
                              <div className="flex items-center space-x-1">
                                {token.twitter && <Twitter className="w-3 h-3" />}
                                {token.website && <Globe className="w-3 h-3" />}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-sm">{formatMarketCap(marketCap)}</div>
                              <div className="text-xs text-text-muted">{holders} holders</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden sm:grid sm:grid-cols-6 lg:grid-cols-12 gap-3 px-4 py-3 border-b border-dark-tertiary/30 hover:bg-accent-cyan/5 transition-colors cursor-pointer group">
                    {/* Token Info */}
                    <div className="col-span-2 lg:col-span-3 flex items-center space-x-3">
                      <Star className="w-3 h-3 text-text-muted group-hover:text-accent-cyan cursor-pointer transition-colors" />
                      <img 
                        src={token.logoUrl} 
                        alt={token.name} 
                        className="w-7 h-7 rounded-full border border-dark-tertiary/50 flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-sm truncate">{token.name}</span>
                          {token.isGraduated && (
                            <span className="bg-accent-green/20 text-accent-green text-xs px-1.5 py-0.5 rounded font-medium">
                              ✓
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-text-muted">
                          <span className="truncate">{formatSupply(token.supply)} ♢ {token.symbol}</span>
                          <div className="flex items-center space-x-1">
                            {token.twitter && <Twitter className="w-3 h-3" />}
                            {token.website && <Globe className="w-3 h-3" />}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Price/24h */}
                    <div className="col-span-1 sm:col-span-2 lg:col-span-2 text-right">
                      <div className="font-mono text-xs sm:text-sm">
                        ${price > 0.001 ? price.toFixed(4) : price.toExponential(2)}
                      </div>
                      <div className={`text-xs font-medium ${isPositive ? 'text-accent-green' : 'text-accent-red'}`}>
                        {isPositive ? '+' : ''}{change24h.toFixed(1)}%
                      </div>
                    </div>

                    {/* Market Cap */}
                    <div className="col-span-1 sm:col-span-1 lg:col-span-2 text-right">
                      <div className="font-semibold text-xs sm:text-sm">{formatMarketCap(marketCap)}</div>
                      <div className="text-xs text-text-muted hidden sm:block">{formatMarketCap(marketCap)}</div>
                    </div>

                    {/* 24h Volume - Hidden on mobile */}
                    <div className="hidden sm:block lg:col-span-2 text-right">
                      <div className="text-xs sm:text-sm">{formatMarketCap(volume24h)}</div>
                      <div className="text-xs text-accent-green">
                        ${(volume24h * 0.1).toFixed(0)}
                      </div>
                    </div>

                    {/* Liquidity */}
                    <div className="col-span-1 text-right">
                      <div className="text-sm">{formatMarketCap(liquidity)}</div>
                      <div className="text-xs text-accent-green">
                        +{((liquidity / marketCap) * 100).toFixed(0)}%
                      </div>
                    </div>

                    {/* Holders */}
                    <div className="col-span-1 text-right">
                      <div className="text-sm font-medium">{holders.toLocaleString()}</div>
                      <div className="text-xs text-accent-green">
                        +{Math.floor(Math.random() * 20 + 5)}%
                      </div>
                    </div>

                    {/* Likes/Smart */}
                    <div className="col-span-1 text-right">
                      <div className="text-sm font-medium">{likesScore}</div>
                      <div className="text-xs">
                        {Math.floor(Math.random() * 50)}
                      </div>
                    </div>

                    {/* Buy Button */}
                    <div className="col-span-0 text-right flex justify-end">
                      <button 
                        className="bg-gradient-to-r from-accent-green to-accent-cyan hover:from-accent-green/80 hover:to-accent-cyan/80 text-dark-primary px-2 py-1 rounded text-xs font-bold transition-all hover:scale-105 shadow-lg"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                      >
                        ⚡
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </motion.div>

        {/* Load More */}
        {filteredTokens.length > 0 && (
          <div className="text-center mt-6">
            <button className="bg-dark-secondary hover:bg-dark-secondary/80 border border-dark-tertiary hover:border-accent-cyan/50 px-6 py-2 rounded-lg font-medium transition-all text-sm">
              Load More Meme Coins
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
