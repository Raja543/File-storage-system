import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { ethers } from "ethers";
import UploadArtifact from "../abi/Upload.json";
import {
  CONTRACT_ADDRESS,
  POLYGON_NETWORKS,
  isSupportedPolygonChain,
} from "../abi/contractConfig";

const Web3Context = createContext(null);
const DISCONNECT_STORAGE_KEY = "securesharex_wallet_disconnected";

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState("");
  const [chainId, setChainId] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState("");

  const clearError = useCallback(() => setError(""), []);

  const initContractWithAccount = useCallback(async (selectedAccount) => {
    if (!window.ethereum || !selectedAccount) {
      setContract(null);
      setProvider(null);
      return;
    }

    const web3Provider = new ethers.BrowserProvider(window.ethereum);
    const network = await web3Provider.getNetwork();
    const signer = await web3Provider.getSigner();
    const uploadContract = new ethers.Contract(
      CONTRACT_ADDRESS,
      UploadArtifact.abi,
      signer
    );

    setProvider(web3Provider);
    setChainId(Number(network.chainId));
    setContract(uploadContract);
    setAccount(selectedAccount);
    setError("");
  }, []);

  const connectWallet = useCallback(async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      setError(
        "MetaMask is not detected. Please install the MetaMask extension to connect."
      );
      return null;
    }

    setIsConnecting(true);
    setError("");
    try {
      localStorage.removeItem(DISCONNECT_STORAGE_KEY);
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      if (accounts && accounts.length > 0) {
        await initContractWithAccount(accounts[0]);
        return accounts[0];
      }
      setError("No wallet account selected.");
      return null;
    } catch (err) {
      if (err?.code === 4001) {
        setError("Wallet connection request was rejected.");
      } else {
        setError(err?.message || "Failed to connect wallet.");
      }
      return null;
    } finally {
      setIsConnecting(false);
    }
  }, [initContractWithAccount]);

  const disconnectWallet = useCallback(async () => {
    localStorage.setItem(DISCONNECT_STORAGE_KEY, "true");
    setAccount("");
    setChainId(null);
    setContract(null);
    setProvider(null);
    setError("");

    if (typeof window !== "undefined" && window.ethereum) {
      try {
        await window.ethereum.request({
          method: "wallet_revokePermissions",
          params: [{ eth_accounts: {} }],
        });
      } catch {
        // Older wallets may not support wallet_revokePermissions; local state + flag still log out.
      }
    }
  }, []);

  const switchToPolygon = useCallback(async (networkKey = "amoy") => {
    if (!window.ethereum) return;
    const target = POLYGON_NETWORKS[networkKey] || POLYGON_NETWORKS.amoy;
    setError("");
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: target.chainId }],
      });
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: target.chainId,
                chainName: target.chainName,
                nativeCurrency: target.nativeCurrency,
                rpcUrls: target.rpcUrls,
                blockExplorerUrls: target.blockExplorerUrls,
              },
            ],
          });
        } catch (addError) {
          setError(addError?.message || "Failed to add Polygon network.");
        }
      } else {
        setError(switchError?.message || "Failed to switch to Polygon network.");
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;

    const checkExistingConnection = async () => {
      if (localStorage.getItem(DISCONNECT_STORAGE_KEY) === "true") return;
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        if (accounts && accounts.length > 0) {
          await initContractWithAccount(accounts[0]);
        }
      } catch (err) {
        console.error("Failed to check wallet connection:", err);
      }
    };

    const handleAccountsChanged = async (accounts) => {
      if (accounts && accounts.length > 0) {
        localStorage.removeItem(DISCONNECT_STORAGE_KEY);
        await initContractWithAccount(accounts[0]);
      } else {
        setAccount("");
        setChainId(null);
        setContract(null);
        setProvider(null);
      }
    };

    const handleChainChanged = async () => {
      if (localStorage.getItem(DISCONNECT_STORAGE_KEY) === "true") return;
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        if (accounts && accounts.length > 0) {
          await initContractWithAccount(accounts[0]);
        }
      } catch (err) {
        console.error("Failed to reinitialize after chain change:", err);
      }
    };

    checkExistingConnection();
    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, [initContractWithAccount]);

  return (
    <Web3Context.Provider
      value={{
        account,
        chainId,
        isPolygonNetwork: isSupportedPolygonChain(chainId),
        provider,
        contract,
        contractAddress: CONTRACT_ADDRESS,
        isConnecting,
        error,
        clearError,
        connectWallet,
        disconnectWallet,
        switchToPolygon,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const ctx = useContext(Web3Context);
  if (!ctx) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return ctx;
};
