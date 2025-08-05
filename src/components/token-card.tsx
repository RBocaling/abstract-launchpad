import { Link } from "wouter";
import { Twitter, Globe } from "lucide-react";
import type { Token } from "@shared/schema";

interface TokenCardProps {
  token: Token;
}

export default function TokenCard({ token }: TokenCardProps) {
  const marketCap = parseFloat(token.marketCap);
  const progressPercentage = Math.min((marketCap / 70000) * 100, 100);
  const isGraduated = token.isGraduated;
  
  const formatMarketCap = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value.toFixed(0)}`;
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - new Date(date).getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays === 7) return "1 week ago";
    return `${Math.floor(diffDays / 7)} weeks ago`;
  };

  return (
    <Link href={`/token/${token.id}`}>
      <div className={`token-card bg-dark-secondary border rounded-2xl p-6 hover:scale-105 transition-all cursor-pointer ${
        isGraduated 
          ? "border-accent-green hover:border-accent-green/80" 
          : "border-dark-tertiary hover:border-accent-cyan/50"
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img 
              src={token.logoUrl} 
              alt={`${token.name} logo`} 
              className="w-12 h-12 rounded-full object-cover" 
            />
            <div>
              <h3 className="font-bold text-lg">{token.name}</h3>
              <p className="text-text-secondary text-sm">${token.symbol}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <p className={`font-bold ${marketCap > 0 ? "text-accent-green" : "text-text-secondary"}`}>
                {formatMarketCap(marketCap)}
              </p>
              {marketCap > 0 && (
                <p className="text-accent-green text-sm">+{(Math.random() * 20 + 5).toFixed(1)}%</p>
              )}
            </div>
            {isGraduated && (
              <span className="bg-accent-green text-dark-primary text-xs font-bold px-2 py-1 rounded-full">
                GRADUATED
              </span>
            )}
          </div>
        </div>
        
        <p className="text-text-secondary mb-4 text-sm line-clamp-2">
          {token.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {token.twitter && (
              <a 
                href={token.twitter} 
                className="text-accent-cyan hover:text-accent-cyan/80"
                onClick={(e) => e.stopPropagation()}
              >
                <Twitter size={16} />
              </a>
            )}
            {token.website && (
              <a 
                href={token.website} 
                className="text-accent-cyan hover:text-accent-cyan/80"
                onClick={(e) => e.stopPropagation()}
              >
                <Globe size={16} />
              </a>
            )}
          </div>
          <div className="text-sm text-text-muted">
            Created: {getTimeAgo(token.createdAt)}
          </div>
        </div>
        
        <div className="w-full bg-dark-tertiary rounded-full h-2 mb-2">
          <div 
            className={`h-2 rounded-full ${isGraduated ? "bg-accent-green" : "bg-accent-cyan"}`}
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        
        <p className={`text-xs text-center ${
          isGraduated 
            ? "text-accent-green font-semibold" 
            : "text-text-muted"
        }`}>
          {isGraduated 
            ? "🎉 Successfully graduated!" 
            : `Progress to graduation: ${progressPercentage.toFixed(1)}%`
          }
        </p>
      </div>
    </Link>
  );
}
