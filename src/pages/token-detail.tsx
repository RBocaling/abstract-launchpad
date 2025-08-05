import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, Twitter, Globe, Copy } from "lucide-react";
import { Link } from "wouter";
import TradingViewChart from "@/components/trading-view-chart";
import TradingPanel from "@/components/trading-panel";
import { useToast } from "@/hooks/use-toast";
import { getMockPriceHistory, getMockTokenById } from "@/mocks/mockTokens";

export default function TokenDetailPage() {
  const { id } = useParams();
  const { toast } = useToast();


const { data: token, isLoading: tokenLoading } = useQuery({
  queryKey: ["/api/tokens", id],
  queryFn: () => getMockTokenById(id),
  enabled: !!id,
});

const { data: priceHistory, isLoading: priceLoading } = useQuery({
  queryKey: ["/api/tokens", id, "price-history"],
  queryFn: () => getMockPriceHistory(id),
  enabled: !!id,
});

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Contract address copied to clipboard",
    });
  };

  if (tokenLoading) {
    return (
      <div className="min-h-screen py-16 sm:py-20 bg-dark-primary pt-20 sm:pt-32">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="animate-pulse">
            <div className="bg-dark-secondary border border-dark-tertiary rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-dark-tertiary rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-6 sm:h-8 bg-dark-tertiary rounded w-24 sm:w-32"></div>
                  <div className="h-4 sm:h-6 bg-dark-tertiary rounded w-16 sm:w-24"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen py-16 sm:py-20 bg-dark-primary pt-20 sm:pt-32">
        <div className="container mx-auto px-3 sm:px-6 text-center">
          <h1 className="text-xl sm:text-2xl font-bold mb-4">Token Not Found</h1>
          <Link href="/launchpad">
            <button className="bg-accent-cyan text-dark-primary px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base">
              Back to Launchpad
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const marketCap = parseFloat(token.marketCap);
  const progressPercentage = Math.min((marketCap / 70000) * 100, 100);
  
  const formatMarketCap = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatSupply = (supply: string) => {
    const num = parseInt(supply);
    if (num >= 1000000000) {
      return `${(num / 1000000000).toFixed(1)}B`;
    }
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    return num.toLocaleString();
  };

  return (
    <div className="min-h-screen py-16 sm:py-20 bg-dark-primary pt-20 sm:pt-32">
      <div className="container mx-auto px-3 sm:px-6">
        {/* Back Button */}
        <Link href="/launchpad">
          <button className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors mb-4 sm:mb-6">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Back to Launchpad</span>
          </button>
        </Link>

        {/* Token Header - Mobile Responsive */}
        <motion.div 
          className={`bg-dark-secondary border rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 ${
            token.isGraduated ? "border-accent-green" : "border-dark-tertiary"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mobile Layout */}
          <div className="block sm:hidden">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={token.logoUrl} 
                alt={`${token.name} logo`} 
                className="w-12 h-12 rounded-full object-cover flex-shrink-0" 
              />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold truncate">{token.name}</h1>
                <p className="text-base text-text-secondary">${token.symbol}</p>
                <p className="text-xs text-text-muted truncate">Created by: {token.creator}</p>
              </div>
              {token.isGraduated && (
                <span className="bg-accent-green text-dark-primary text-xs font-bold px-2 py-1 rounded-full">
                  GRAD
                </span>
              )}
            </div>
            <div className="text-center mb-4">
              <p className="text-xs text-text-muted mb-1">Market Cap</p>
              <p className="text-xl font-bold text-accent-green">
                {formatMarketCap(marketCap)}
              </p>
              <p className="text-sm text-accent-green">+{(Math.random() * 20 + 5).toFixed(1)}% (24h)</p>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden sm:block">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <img 
                  src={token.logoUrl} 
                  alt={`${token.name} logo`} 
                  className="w-16 h-16 rounded-full object-cover" 
                />
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold">{token.name}</h1>
                  <p className="text-lg lg:text-xl text-text-secondary">${token.symbol}</p>
                  <p className="text-sm text-text-muted">Created by: {token.creator}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-text-muted">Market Cap</p>
                  <p className="text-xl lg:text-2xl font-bold text-accent-green">
                    {formatMarketCap(marketCap)}
                  </p>
                  <p className="text-sm text-accent-green">+{(Math.random() * 20 + 5).toFixed(1)}% (24h)</p>
                </div>
                {token.isGraduated && (
                  <span className="bg-accent-green text-dark-primary text-sm font-bold px-3 py-1 rounded-full">
                    GRADUATED
                  </span>
                )}
              </div>
            </div>
          </div>
          
          {/* Links and Contract - Mobile Responsive */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
            <div className="flex items-center justify-center sm:justify-start space-x-4">
              {token.twitter && (
                <a 
                  href={token.twitter} 
                  className="text-accent-cyan hover:text-accent-cyan/80 flex items-center space-x-2 text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="w-4 h-4" />
                  <span>Twitter</span>
                </a>
              )}
              {token.website && (
                <a 
                  href={token.website} 
                  className="text-accent-cyan hover:text-accent-cyan/80 flex items-center space-x-2 text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                </a>
              )}
            </div>
            <div className="text-xs sm:text-sm text-text-muted flex items-center justify-center space-x-2">
              <span>Contract: </span>
              <span className="text-accent-cyan font-mono truncate max-w-[120px] sm:max-w-none">{token.contractAddress}</span>
              <button 
                onClick={() => copyToClipboard(token.contractAddress)}
                className="text-accent-cyan hover:text-accent-cyan/80 p-1"
              >
                <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
          
          <p className="text-text-secondary mt-3 sm:mt-4 text-sm sm:text-base">{token.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Chart Section */}
          <motion.div 
            className="lg:col-span-2 order-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TradingViewChart 
              data={(priceHistory || []).map(item => ({
                timestamp: item.timestamp.toString(),
                price: item.price
              }))} 
              tokenSymbol={token.symbol}
            />
          </motion.div>

          {/* Trading Panel */}
          <motion.div 
            className="space-y-4 sm:space-y-6 order-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <TradingPanel token={token} />

            {/* Market Progress */}
            <div className="bg-dark-secondary border border-dark-tertiary rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Market Cap Progress</h3>
              <div className="text-center mb-4">
                <p className="text-2xl font-bold text-accent-green">
                  {formatMarketCap(marketCap)}
                </p>
                <p className="text-sm text-text-muted">Current Market Cap</p>
              </div>
              <div className="w-full bg-dark-tertiary rounded-full h-3 mb-2">
                <div 
                  className={`h-3 rounded-full ${
                    token.isGraduated 
                      ? "bg-accent-green" 
                      : "bg-gradient-to-r from-accent-cyan to-accent-green"
                  }`}
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-text-muted">
                <span>$0</span>
                <span>$70K (Graduation)</span>
              </div>
              <p className={`text-center text-sm mt-2 ${
                token.isGraduated ? "text-accent-green font-semibold" : "text-accent-cyan"
              }`}>
                {token.isGraduated 
                  ? "🎉 Graduated!" 
                  : `${progressPercentage.toFixed(0)}% to graduation`
                }
              </p>
            </div>
          </motion.div>
        </div>

        {/* Token Details */}
        <motion.div 
          className="mt-8 bg-dark-secondary border border-dark-tertiary rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-xl font-bold mb-6">Token Information</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-text-muted mb-1">Supply</p>
              <p className="font-semibold">{formatSupply(token.supply)}</p>
            </div>
            <div>
              <p className="text-sm text-text-muted mb-1">Created</p>
              <p className="font-semibold">
                {new Date(token.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-text-muted mb-1">Trade Fees</p>
              <p className="font-semibold">1.25%</p>
            </div>
            <div>
              <p className="text-sm text-text-muted mb-1">Contract Address</p>
              <div className="flex items-center space-x-2">
                <p className="font-semibold text-accent-cyan">{token.contractAddress}</p>
                <button 
                  onClick={() => copyToClipboard(token.contractAddress)}
                  className="text-accent-cyan hover:text-accent-cyan/80"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
