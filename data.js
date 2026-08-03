window.FLEX_DATA = {
  user: {
    name: "User",
    email: ""
  },
  wallets: [
    {
      id: "main",
      name: "Main wallet",
      address: "0xA6f1D3bE9c78214eF5B4a0D7C3e91F8b62a4D0c9",
      network: "Ethereum, Base, Polygon",
      value: 18437.92,
      changeToday: 218.64,
      status: "review",
      lastChecked: "11 min ago",
      note: "Everyday wallet"
    },
    {
      id: "backup",
      name: "Backup wallet",
      address: "0x2B7c9f8D4e6A12c33a90F8eC7726b0d91A44f6e1",
      network: "Ethereum",
      value: 6742.18,
      changeToday: -42.09,
      status: "safe",
      lastChecked: "1 hr ago",
      note: "Rarely used"
    },
    {
      id: "sol",
      name: "Solana wallet",
      address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgQj",
      network: "Solana",
      value: 3928.71,
      changeToday: 96.32,
      status: "safe",
      lastChecked: "27 min ago",
      note: "Low-fee trading"
    }
  ],
  tokens: [
    { id: "sol", symbol: "SOL", name: "Solana", amount: "", value: 0, status: "safe", note: "Solana", price: 70.72, change: 3.4, chain: "Solana" },
    { id: "eth", symbol: "ETH", name: "Ethereum", amount: "", value: 0, status: "safe", note: "Ethereum", price: 2986.91, change: 1.8, chain: "Ethereum" },
    { id: "usdt", symbol: "USDT", name: "Tether", amount: "", value: 0, status: "safe", note: "Stablecoin", price: 1, change: 0.01, chain: "Ethereum" },
    { id: "btc", symbol: "BTC", name: "Bitcoin", amount: "", value: 0, status: "safe", note: "Bitcoin", price: 68420.12, change: 1.1, chain: "Bitcoin" },
    { id: "usdc", symbol: "USDC", name: "USD Coin", amount: "", value: 0, status: "safe", note: "Stablecoin", price: 1, change: 0, chain: "Ethereum" },
    { id: "bnb", symbol: "BNB", name: "BNB", amount: "", value: 0, status: "safe", note: "BNB Chain", price: 612.34, change: -0.4, chain: "BNB Chain" },
    { id: "sui", symbol: "SUI", name: "Sui", amount: "", value: 0, status: "safe", note: "Sui", price: 3.48, change: 2.2, chain: "Sui" },
    { id: "pol", symbol: "POL", name: "Polygon", amount: "", value: 0, status: "safe", note: "Polygon", price: 0.64, change: -0.8, chain: "Polygon" },
    { id: "hype", symbol: "HYPE", name: "Hyperliquid", amount: "", value: 0, status: "safe", note: "Hyperliquid", price: 34.52, change: 4.7, chain: "Hyperliquid" }
  ],
  nfts: [
    { id: "pudgy", name: "Pudgy Penguins", count: 1, status: "safe", note: "Known collection", floor: "$11,284", chain: "Ethereum" },
    { id: "basepaint", name: "Base Paint", count: 2, status: "safe", note: "No risky link found", floor: "$38", chain: "Base" },
    { id: "reward-pass", name: "Reward Claim Pass", count: 1, status: "review", note: "Unknown sender. Do not click links.", floor: "Unknown", chain: "Polygon" },
    { id: "opensea-verify", name: "OpenSea Verification", count: 1, status: "danger", note: "Looks like a fake verification NFT.", floor: "Unknown", chain: "Ethereum" }
  ],
  networks: ["Ethereum", "Base", "Polygon", "Solana", "Arbitrum"],
  warnings: [
    {
      title: "Fake reward link blocked",
      target: "arbitrum-rewards-distribution.xyz",
      level: "danger",
      time: "9 min ago",
      body: "This site copies a reward page and asks users to connect their wallet.",
      action: "Do not connect"
    },
    {
      title: "Risky token found",
      target: "BOME2",
      level: "review",
      time: "34 min ago",
      body: "This token may be hard to sell and only has a short trading history.",
      action: "Be careful"
    },
    {
      title: "Unknown NFT received",
      target: "OpenSea Verification",
      level: "review",
      time: "Yesterday",
      body: "The NFT name looks official, but it came from an unknown sender.",
      action: "Do not click links"
    }
  ],
  transactions: [
    { id: "tx-1", title: "Swap preview checked", app: "Uniswap", chain: "Ethereum", time: "18 min ago", status: "safe", summary: "FLEX checked what would leave, what would come in, and the permission request before signing.", hash: "0x91b4c2d7e8a6f01c4b73a4f1f2d1e5c8a9b0d2a7c4e9f6b1a82d3c5e7f901a44" },
    { id: "tx-2", title: "Received BOME2", app: "Unknown token contract", chain: "Base", time: "34 min ago", status: "review", summary: "A risky token entered your wallet. FLEX suggests checking before buying more.", hash: "0xf2c0e4a9b6d11f37c809db72a6a24b88e19f4d6187cb0a21d8e6a0c52b913af1" },
    { id: "tx-3", title: "Connected to reward page", app: "arbitrum-rewards-distribution.xyz", chain: "Arbitrum", time: "9 min ago", status: "danger", summary: "The site looked like a fake rewards page. FLEX blocked the action.", hash: "0x0ddc12fa9220e53b16e1c5b1f0d9e5bb02ec8a417942ec018fcb10e986d2c054" }
  ],
  approvals: [
    { id: "appr-1", token: "USDC", spender: "0x5cE...92a1", chain: "Ethereum", status: "review", amount: "Unlimited", lastUsed: "91 days ago", note: "Old unlimited approval. Consider revoking later." },
    { id: "appr-2", token: "BOME2", spender: "0x7A3...c222", chain: "Base", status: "danger", amount: "Unlimited", lastUsed: "Never", note: "Unknown spender. Treat as dangerous." },
    { id: "appr-3", token: "LINK", spender: "Uniswap Permit2", chain: "Ethereum", status: "safe", amount: "Limited", lastUsed: "18 min ago", note: "Known app and recent use." }
  ],
  priceAlerts: [
    { id: "price-eth", token: "ETH", rule: "Below $2,750", status: "off", note: "Useful if you want to buy lower." },
    { id: "price-bome2", token: "BOME2", rule: "Drops another 20%", status: "on", note: "Watch risky token movement." }
  ],
  smartWallets: [
    {
      id: "sol-trader",
      name: "Solana swing trader",
      label: "Smart wallet",
      address: "9xQeWvG816bUx9EPfC3KYQpQ8LTmQ8aPz9L8vJJ9sJt",
      chains: "Solana, Base",
      value: 284913.42,
      changeToday: 18420.77,
      risk: "safe",
      lastMove: "Bought WIF and added SOL liquidity",
      alerts: "Trade and mint alerts on",
      tokens: [
        { symbol: "SOL", amount: "2,418.6 SOL", value: 171043.39 },
        { symbol: "USDC", amount: "42,908.12 USDC", value: 42908.12 },
        { symbol: "WIF", amount: "38,200 WIF", value: 51471.26 }
      ],
      nfts: [
        { name: "Mad Lads", count: 2, note: "Known Solana collection" },
        { name: "Tensorian", count: 1, note: "Active marketplace trader" }
      ],
      defi: [
        { app: "Kamino", position: "SOL lending", value: 39412.08 },
        { app: "Meteora", position: "SOL/USDC liquidity", value: 28177.54 }
      ],
      activity: [
        { title: "Bought WIF", time: "7 min ago", text: "Bought $18,420 of WIF on Jupiter.", status: "safe" },
        { title: "Added liquidity", time: "41 min ago", text: "Added SOL and USDC to a Meteora pool.", status: "safe" },
        { title: "Minted NFT", time: "Yesterday", text: "Minted 1 NFT from a known Tensor launch.", status: "review" }
      ]
    },
    {
      id: "eth-whale",
      name: "ETH DeFi whale",
      label: "Whale",
      address: "0x1f98431c8aD98523631AE4a59f267346ea31F984",
      chains: "Ethereum, Arbitrum, Base",
      value: 4812709.68,
      changeToday: -64218.31,
      risk: "review",
      lastMove: "Moved ETH to Aave and sold part of ARB",
      alerts: "Large transfer alerts on",
      tokens: [
        { symbol: "ETH", amount: "1,124.81 ETH", value: 3359304.72 },
        { symbol: "USDC", amount: "812,441.20 USDC", value: 812441.2 },
        { symbol: "ARB", amount: "496,000 ARB", value: 640963.76 }
      ],
      nfts: [
        { name: "ENS names", count: 4, note: "Long-held identity assets" },
        { name: "Art Blocks", count: 3, note: "Older Ethereum collection" }
      ],
      defi: [
        { app: "Aave", position: "ETH supplied, USDC borrowed", value: 1482900.5 },
        { app: "Uniswap", position: "ETH/USDC liquidity", value: 524188.69 }
      ],
      activity: [
        { title: "Supplied ETH", time: "22 min ago", text: "Supplied 420 ETH to Aave.", status: "safe" },
        { title: "Sold ARB", time: "1 hr ago", text: "Sold $92,000 of ARB for USDC.", status: "review" },
        { title: "Moved funds", time: "4 hr ago", text: "Moved 120 ETH to a Binance deposit wallet.", status: "review" }
      ]
    }
  ],
  smartAlerts: [
    { id: "sw-alert-1", walletId: "sol-trader", title: "Smart wallet bought WIF", time: "7 min ago", status: "safe", text: "The Solana swing trader bought $18,420 of WIF. FLEX sees normal routing through Jupiter." },
    { id: "sw-alert-2", walletId: "eth-whale", title: "Whale moved ETH to exchange", time: "4 hr ago", status: "review", text: "The ETH DeFi whale moved 120 ETH to Binance. This can mean selling, collateral move, or custody change." },
    { id: "sw-alert-3", walletId: "sol-trader", title: "Wallet minted new NFT", time: "Yesterday", status: "review", text: "The Solana swing trader minted from a known launch. Review floor, supply, and mint source before copying." }
  ],
  reputation: {
    score: 72,
    label: "Mostly clean",
    notes: ["No direct scam wallet funding found", "One risky token interaction", "One fake claim site blocked", "Recent Uniswap activity looked normal"]
  },
  scanExamples: [
    "arbitrum-rewards-distribution.xyz",
    "0x7A3b2c9d4F11E8A6c1B2D9E5A0e77C449F31c222",
    "app.uniswap.org"
  ],
  knowledge: [
    {
      id: "purpose",
      tags: ["what", "flex", "do", "app", "about"],
      answer: "FLEX tracks wallets and checks danger before you act. Use it to save wallets, see tokens and NFTs, check links or tokens, and understand warnings in plain English."
    },
    {
      id: "wallet-safe",
      tags: ["safe", "wallet", "okay", "status"],
      answer: "Your main wallet looks mostly okay, but FLEX found one fake reward link and one risky token. The safest move is to avoid signing anything from unknown links."
    },
    {
      id: "add-wallet",
      tags: ["add", "wallet", "save"],
      answer: "Open My Wallets, paste the wallet address, give it a name like Main wallet, then save it. FLEX will remember it and show warnings for that wallet."
    },
    {
      id: "portfolio",
      tags: ["portfolio", "value", "tokens", "nft", "own"],
      answer: "Portfolio shows your wallet value, token list, NFTs, and the networks your wallets use. It is the simple place to see what you own."
    },
    {
      id: "link",
      tags: ["link", "website", "connect", "sign"],
      answer: "Paste the link into Check Link/Token before connecting. If FLEX says Dangerous, do not connect your wallet and do not sign anything."
    },
    {
      id: "token",
      tags: ["token", "buy", "sell", "creator", "holders"],
      answer: "For tokens, FLEX checks if it may be hard to sell, if there are real buyers, whether the creator wallet looks suspicious, and whether a few wallets own too much."
    },
    {
      id: "warnings",
      tags: ["warning", "alert", "danger", "risky"],
      answer: "Warnings are the things FLEX wants you to see first: dangerous links, risky tokens, strange wallet activity, or known scam wallets."
    },
    {
      id: "nft",
      tags: ["nft", "collection", "image"],
      answer: "FLEX can show NFTs in your wallet. If an unknown NFT includes a link or tells you to verify your wallet, do not click it until you check it."
    },
    {
      id: "beginner",
      tags: ["beginner", "explain", "simple", "new"],
      answer: "Simple rule: if a site or token pushes you to claim, connect, sign, or buy quickly, slow down and check it in FLEX first."
    }
  ]
};
