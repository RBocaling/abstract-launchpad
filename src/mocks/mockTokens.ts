// mockData.ts
import { v4 as uuidv4 } from "uuid";

export const sampleTokens = [
  {
    id: "pepe2",
    name: "PEPE2.0",
    symbol: "PEPE2",
    description:
      "The next evolution of the legendary Pepe meme. Community-driven with deflationary tokenomics.",
    logoUrl:
      "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?auto=format&fit=crop&w=80&h=80",
    website: "https://pepe2.meme",
    twitter: "https://twitter.com/pepe2token",
    contractAddress: "Dq3q...bonk",
    creator: "5yrp...qw5m",
    marketCap: "45542.63",
    supply: "999964105808",
    isGraduated: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "wojak",
    name: "WOJAK",
    symbol: "WOJAK",
    description:
      "Feel the emotions of the market with WOJAK. The ultimate representation of crypto traders' feelings.",
    logoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80",
    website: "https://wojak.feels",
    twitter: "https://twitter.com/wojaktoken",
    contractAddress: "8xft...3k9p",
    creator: "8xft...3k9p",
    marketCap: "32847.21",
    supply: "1000000000",
    isGraduated: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "mooncat",
    name: "MOONCAT",
    symbol: "MCAT",
    description:
      "Purr your way to the moon! The first cat meme coin to graduate from our launchpad.",
    logoUrl:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=80&h=80",
    website: "https://mooncat.space",
    twitter: "https://twitter.com/mooncattoken",
    contractAddress: "3hd2...7mn4",
    creator: "3hd2...7mn4",
    marketCap: "70000.00",
    supply: "888888888",
    isGraduated: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "doge2",
    name: "DOGECOIN2",
    symbol: "DOGE2",
    description:
      "Much wow, very moon! The successor to the original doge with enhanced meme power.",
    logoUrl:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=80&h=80",
    website: "https://doge2.wow",
    twitter: "https://twitter.com/doge2token",
    contractAddress: "9kl5...2wx8",
    creator: "9kl5...2wx8",
    marketCap: "28534.89",
    supply: "100000000000",
    isGraduated: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "shrek",
    name: "SHREK",
    symbol: "SHREK",
    description:
      "Get out of my swamp! The greenest token in the memecoin universe.",
    logoUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=80&h=80",
    website: "https://shrek.swamp",
    twitter: "https://twitter.com/shrektoken",
    contractAddress: "6pw9...4nt2",
    creator: "6pw9...4nt2",
    marketCap: "18923.45",
    supply: "777777777",
    isGraduated: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "chad",
    name: "CHAD",
    symbol: "CHAD",
    description:
      "Yes. The ultimate alpha token for ultimate alpha traders. Diamond hands only.",
    logoUrl:
      "https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?auto=format&fit=crop&w=80&h=80",
    website: "https://chad.alpha",
    twitter: "https://twitter.com/chadtoken",
    contractAddress: "4bt7...5rq3",
    creator: "4bt7...5rq3",
    marketCap: "55678.12",
    supply: "1234567890",
    isGraduated: false,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
];

// Get one token by id
export const getMockTokenById = async (
  id: string
): Promise<any> => {
  await delay(300); // simulate delay
  return sampleTokens.find((t) => t.id === id);
};

// Generate sample price history
export const getMockPriceHistory = async (
  tokenId: string,
  limit = 24
): Promise<any> => {
  await delay(300);

  const token = sampleTokens.find((t) => t.id === tokenId);
  if (!token) return [];

  const basePrice = parseFloat(token.marketCap) / parseFloat(token.supply);
  const priceHistory: any = [];

  for (let i = limit; i >= 0; i--) {
    const timestamp = new Date(Date.now() - i * 60 * 60 * 1000);
    const variation = 1 + (Math.random() - 0.5) * 0.2;
    const price = (basePrice * variation).toFixed(8);

    priceHistory.push({
      id: uuidv4(),
      tokenId,
      price,
      timestamp,
    });
  }

  return priceHistory;
};


const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
