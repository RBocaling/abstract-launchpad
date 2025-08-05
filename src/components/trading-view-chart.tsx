import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Maximize2, Settings, TrendingUp, Rocket, Diamond, Moon } from "lucide-react";

interface TradingViewChartProps {
  tokenSymbol: string;
  data: Array<{ timestamp: string; price: string }>;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export default function TradingViewChart({ tokenSymbol, data }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const currentPrice = data.length > 0 ? parseFloat(data[data.length - 1].price) : 0;
  const previousPrice = data.length > 1 ? parseFloat(data[data.length - 2].price) : 0;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = previousPrice > 0 ? (priceChange / previousPrice) * 100 : 0;

  useEffect(() => {
    // Load TradingView script if not already loaded
    if (!window.TradingView) {
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
      script.type = 'text/javascript';
      script.async = true;
      
      script.onload = () => {
        setIsLoaded(true);
        setTimeout(initializeWidget, 100);
      };

      document.head.appendChild(script);
    } else {
      setIsLoaded(true);
      setTimeout(initializeWidget, 100);
    }

    return () => {
      if (widgetRef.current) {
        try {
          widgetRef.current.remove();
        } catch (e) {
          console.log('Widget cleanup handled');
        }
        widgetRef.current = null;
      }
    };
  }, [tokenSymbol]);

  const initializeWidget = () => {
    if (containerRef.current && window.TradingView && containerRef.current.id) {
      try {
        // Clear container
        containerRef.current.innerHTML = '';
        
        const config = {
          autosize: true,
          symbol: "BINANCE:SOLUSDT",
          interval: "5",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#0f0f0f",
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: false,
          container_id: containerRef.current.id,
          studies: ["MASimple@tv-basicstudies"],
          overrides: {
            "paneProperties.background": "#0f0f0f",
            "paneProperties.vertGridProperties.color": "#1a1a1a",
            "paneProperties.horzGridProperties.color": "#1a1a1a",
            "symbolWatermarkProperties.transparency": 90,
            "scalesProperties.textColor": "#666666"
          },
          loading_screen: {
            backgroundColor: "#0f0f0f",
            foregroundColor: "#666666"
          }
        };
        
        widgetRef.current = new window.TradingView.widget(config);
      } catch (error) {
        console.log('TradingView widget initialization handled');
      }
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden shadow-2xl">
      {/* Enhanced Token Header */}
      <motion.div 
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 bg-gradient-to-r from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] border-b border-[#2a2a2a] gap-3 sm:gap-0"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center space-x-3 sm:space-x-4 w-full sm:w-auto">
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 flex items-center justify-center text-lg sm:text-xl font-bold animate-rocket-bounce">
              🚀
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse flex items-center justify-center">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 mb-1">
              <span className="font-bold text-lg sm:text-xl text-white bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {tokenSymbol}
              </span>
              <div className="flex items-center space-x-1">
                <Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400 animate-diamond-sparkle" />
                <span className="text-xs text-gray-400 bg-[#2a2a2a] px-2 py-1 rounded-full truncate">
                  Created by: MemeKing.eth
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs text-gray-400">
              <span className="flex items-center space-x-1">
                <span>💎 Contract:</span>
                <span className="font-mono text-orange-400 truncate">24Gh...{tokenSymbol.toLowerCase()}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Moon className="w-3 h-3 text-yellow-400" />
                <span className="text-orange-400 font-semibold">
                  Market Cap: ${(currentPrice * 1000000000).toLocaleString()}
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <motion.div 
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              priceChangePercent >= 0 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
            }`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {priceChangePercent >= 0 ? '🚀' : '📉'} {priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%
          </motion.div>
          <button className="text-gray-400 hover:text-white p-2 hover:bg-[#2a2a2a] rounded-lg transition-all">
            <Settings className="w-4 h-4" />
          </button>
          <button className="text-gray-400 hover:text-white p-2 hover:bg-[#2a2a2a] rounded-lg transition-all">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Enhanced Price Info Bar */}
      <motion.div 
        className="px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#0f0f0f] to-[#1a1a1a] border-b border-[#2a2a2a] overflow-x-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-0 text-xs min-w-max lg:min-w-0">
          <div className="flex items-center space-x-3 sm:space-x-6">
            <span className="text-white font-mono flex items-center space-x-2">
              <Rocket className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
              <span>{tokenSymbol}-SOL: <span className="text-orange-400 font-bold">LIVE</span></span>
            </span>
            <span className="text-white bg-[#2a2a2a] px-2 py-1 rounded text-xs">
              MemeLaunch.fun
            </span>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <span className="text-green-400 font-mono">
                O: {currentPrice < 0.001 ? currentPrice.toExponential(4) : currentPrice.toFixed(6)}
              </span>
              <span className="text-cyan-400 font-mono">
                H: {(currentPrice * 1.05).toFixed(6)}
              </span>
              <span className="text-blue-400 font-mono">
                L: {(currentPrice * 0.95).toFixed(6)}
              </span>
              <span className="text-orange-400 font-mono">
                C: {currentPrice < 0.001 ? currentPrice.toExponential(4) : currentPrice.toFixed(6)}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3 sm:space-x-4 text-gray-400">
            <div className="flex items-center space-x-2">
              <Diamond className="w-3 h-3 text-cyan-400" />
              <span>24h Vol: ${(Math.random() * 1000000).toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Moon className="w-3 h-3 text-yellow-400" />
              <span>Holders: {Math.floor(Math.random() * 5000) + 1000}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* TradingView Widget Container */}
      <motion.div 
        className="relative h-[300px] sm:h-[400px] lg:h-[500px] bg-[#0f0f0f]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div 
          id={`tradingview-widget-${tokenSymbol}-${Date.now()}`}
          ref={(el) => {
            if (el) {
              el.id = `tradingview-widget-${tokenSymbol}-${Date.now()}`;
              containerRef.current = el;
            }
          }}
          className="w-full h-full"
        />
        
        {/* Loading overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0f0f0f]">
            <div className="text-center">
              <div className="animate-spin text-4xl mb-4">🚀</div>
              <div className="text-gray-400 text-sm">Loading Professional Charts...</div>
              <div className="text-xs text-gray-600 mt-2">Powered by TradingView</div>
            </div>
          </div>
        )}

        {/* Meme overlays */}
        <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-lg p-2">
          <span className="text-xs text-cyan-400 font-bold">🔥 HOT</span>
          <span className="text-xs text-orange-400">TRENDING</span>
        </div>

        <div className="absolute top-4 right-4 flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-lg p-2">
          <Diamond className="w-3 h-3 text-cyan-400 animate-diamond-sparkle" />
          <span className="text-xs text-gray-300">Diamond Hands: 73%</span>
        </div>
      </motion.div>

      {/* Enhanced Footer */}
      <motion.div 
        className="h-10 bg-gradient-to-r from-[#0f0f0f] to-[#1a1a1a] border-t border-[#2a2a2a] flex items-center justify-between px-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <span className="font-mono">UTC {new Date().toISOString().split('T')[1].split('.')[0]}</span>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Real-time</span>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <span>Powered by</span>
          <span className="font-bold text-blue-400">TradingView</span>
          <Rocket className="w-3 h-3 text-orange-400" />
        </div>
      </motion.div>
    </div>
  );
}