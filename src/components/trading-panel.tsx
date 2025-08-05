import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Token } from "@shared/schema";

interface TradingPanelProps {
  token: Token;
}

export default function TradingPanel({ token }: TradingPanelProps) {
  const [amount, setAmount] = useState("");
  const [slippage, setSlippage] = useState("5");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const slippageOptions = ["5", "10", "15"];

  const buyMutation = useMutation({
    mutationFn: async (amount: number) => {
      const response = await apiRequest("POST", `/api/tokens/${token.id}/buy`, { amount });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Buy Successful!",
        description: data.message,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/tokens", token.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/tokens"] });
      setAmount("");
    },
    onError: () => {
      toast({
        title: "Buy Failed",
        description: "Transaction could not be completed. Please try again.",
        variant: "destructive",
      });
    },
  });

  const sellMutation = useMutation({
    mutationFn: async (amount: number) => {
      const response = await apiRequest("POST", `/api/tokens/${token.id}/sell`, { amount });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Sell Successful!",
        description: data.message,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/tokens", token.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/tokens"] });
      setAmount("");
    },
    onError: () => {
      toast({
        title: "Sell Failed",
        description: "Transaction could not be completed. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleBuy = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0.",
        variant: "destructive",
      });
      return;
    }
    buyMutation.mutate(numAmount);
  };

  const handleSell = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0.",
        variant: "destructive",
      });
      return;
    }
    sellMutation.mutate(numAmount);
  };

  const calculateTokenAmount = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || isNaN(numAmount)) return "0";
    
    const marketCap = parseFloat(token.marketCap);
    const supply = parseFloat(token.supply);
    const tokenPrice = marketCap / supply;
    const tokenAmount = numAmount / tokenPrice;
    
    if (tokenAmount >= 1000000) {
      return `${(tokenAmount / 1000000).toFixed(2)}M`;
    }
    if (tokenAmount >= 1000) {
      return `${(tokenAmount / 1000).toFixed(2)}K`;
    }
    return tokenAmount.toFixed(2);
  };

  return (
    <div className="bg-dark-secondary border border-dark-tertiary rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">Trade</h3>
        <div className="text-sm text-text-muted">
          Balance: <span className="text-accent-cyan">1,250 SOL</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="amount" className="block text-sm font-medium mb-2">
            Amount (SOL)
          </Label>
          <Input
            id="amount"
            type="number"
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-dark-primary border border-dark-tertiary rounded-lg px-4 py-3 text-text-primary focus:border-accent-cyan focus:outline-none"
          />
        </div>
        
        <div>
          <Label className="block text-sm font-medium mb-2">Slippage (%)</Label>
          <div className="flex space-x-2">
            {slippageOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSlippage(option)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  slippage === option
                    ? "bg-accent-cyan text-dark-primary"
                    : "bg-dark-tertiary hover:bg-accent-cyan/20 text-text-primary"
                }`}
              >
                {option}%
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleBuy}
            disabled={buyMutation.isPending || !amount}
            className="bg-accent-green hover:bg-accent-green/80 py-3 rounded-lg font-bold transition-all hover:scale-105"
          >
            {buyMutation.isPending ? "Buying..." : "Buy"}
          </Button>
          <Button
            onClick={handleSell}
            disabled={sellMutation.isPending || !amount}
            className="bg-accent-red hover:bg-accent-red/80 py-3 rounded-lg font-bold transition-all hover:scale-105"
          >
            {sellMutation.isPending ? "Selling..." : "Sell"}
          </Button>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-text-muted">
            You will receive ≈ <span className="text-text-primary font-semibold">
              {calculateTokenAmount()} ${token.symbol}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
