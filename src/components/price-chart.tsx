import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import type { PriceHistory } from "@shared/schema";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface PriceChartProps {
  data: PriceHistory[];
  isLoading: boolean;
  tokenSymbol: string;
}

export default function PriceChart({ data, isLoading, tokenSymbol }: PriceChartProps) {
  const [timeFrame, setTimeFrame] = useState("1H");

  const timeFrames = [
    { key: "1H", label: "1H" },
    { key: "4H", label: "4H" },
    { key: "1D", label: "1D" },
    { key: "1W", label: "1W" },
  ];

  if (isLoading) {
    return (
      <div className="h-96 bg-dark-primary rounded-xl p-4 flex items-center justify-center">
        <div className="animate-pulse text-text-secondary">Loading chart data...</div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="h-96 bg-dark-primary rounded-xl p-4 flex items-center justify-center">
        <div className="text-text-secondary">No price data available</div>
      </div>
    );
  }

  const chartData = {
    labels: data.map(point => 
      new Date(point.timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    ),
    datasets: [
      {
        label: `${tokenSymbol} Price`,
        data: data.map(point => parseFloat(point.price)),
        borderColor: 'hsl(180, 100%, 50%)',
        backgroundColor: 'hsl(180, 100%, 50%, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'hsl(180, 100%, 50%)',
        pointBorderColor: 'hsl(180, 100%, 50%)',
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        backgroundColor: 'hsl(240, 9%, 8%)',
        titleColor: 'hsl(180, 100%, 50%)',
        bodyColor: 'hsl(0, 0%, 98%)',
        borderColor: 'hsl(180, 100%, 50%)',
        borderWidth: 2,
        cornerRadius: 8,
        displayColors: false,
        titleFont: {
          size: 14,
          weight: 'bold' as const,
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          title: function() {
            return `${tokenSymbol} Price`;
          },
          label: function(context: any) {
            const value = context.parsed.y;
            return `$${value < 0.001 ? value.toExponential(4) : value.toFixed(6)}`;
          },
        },
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
    scales: {
      x: {
        display: true,
        grid: {
          color: 'hsl(240, 8%, 15%)',
          lineWidth: 1,
        },
        ticks: {
          color: 'hsl(210, 9%, 55%)',
          maxTicksLimit: 8,
          font: {
            size: 11,
          },
        },
        border: {
          color: 'hsl(240, 8%, 23%)',
        },
      },
      y: {
        display: true,
        position: 'right' as const,
        grid: {
          color: 'hsl(240, 8%, 15%)',
          lineWidth: 1,
        },
        ticks: {
          color: 'hsl(210, 9%, 55%)',
          font: {
            size: 11,
          },
          callback: function(value: any) {
            if (typeof value === 'number') {
              return value < 0.001 ? `$${value.toExponential(2)}` : `$${value.toFixed(6)}`;
            }
            return value;
          },
        },
        border: {
          color: 'hsl(240, 8%, 23%)',
        },
      },
    },
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-bold">📈 {tokenSymbol}/USD</h2>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-text-muted">TradingView Style</span>
            <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {timeFrames.map((frame) => (
            <button
              key={frame.key}
              onClick={() => setTimeFrame(frame.key)}
              className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                timeFrame === frame.key
                  ? "bg-accent-cyan text-dark-primary shadow-lg"
                  : "bg-dark-secondary hover:bg-accent-cyan/20 text-text-secondary border border-dark-tertiary/50"
              }`}
            >
              {frame.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[500px] bg-gradient-to-b from-dark-primary to-dark-secondary rounded-xl border border-dark-tertiary/50 p-3 shadow-2xl">
        <Line data={chartData} options={options} />
      </div>
      
      {/* Chart Controls */}
      <div className="flex items-center justify-between mt-4 px-2">
        <div className="flex items-center space-x-4 text-xs text-text-muted">
          <span>Last Price: <span className="text-accent-cyan font-mono">{data.length > 0 ? `$${parseFloat(data[data.length - 1].price).toFixed(6)}` : '$0.000000'}</span></span>
          <span>24h Change: <span className="text-accent-green">+{(Math.random() * 20 + 5).toFixed(2)}%</span></span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-text-muted">
          <span>Volume: <span className="text-text-primary">${(Math.random() * 50000 + 10000).toFixed(0)}</span></span>
        </div>
      </div>
    </div>
  );
}
