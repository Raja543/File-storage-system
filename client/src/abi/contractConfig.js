export const CONTRACT_ADDRESS =
  process.env.REACT_APP_CONTRACT_ADDRESS ||
  "0x9d8738D09C8966f09031878661318927B8d1C950";

export const POLYGON_NETWORKS = {
  amoy: {
    chainId: "0x13882", // 80002
    chainIdDecimal: 80002,
    chainName: "Polygon Amoy Testnet",
    nativeCurrency: {
      name: "POL",
      symbol: "POL",
      decimals: 18,
    },
    rpcUrls: ["https://polygon-amoy-bor-rpc.publicnode.com"],
    blockExplorerUrls: ["https://amoy.polygonscan.com"],
  },
  polygon: {
    chainId: "0x89", // 137
    chainIdDecimal: 137,
    chainName: "Polygon Mainnet",
    nativeCurrency: {
      name: "POL",
      symbol: "POL",
      decimals: 18,
    },
    rpcUrls: ["https://polygon-rpc.com"],
    blockExplorerUrls: ["https://polygonscan.com"],
  },
};

export const isSupportedPolygonChain = (chainId) =>
  chainId === POLYGON_NETWORKS.polygon.chainIdDecimal ||
  chainId === POLYGON_NETWORKS.amoy.chainIdDecimal;
