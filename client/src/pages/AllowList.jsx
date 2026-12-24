import React, { useEffect, useState, useCallback } from "react";
import { ethers } from "ethers";
import {
  ShieldCheck,
  ShieldOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Wallet,
  ShieldAlert,
  Copy,
  Check,
  UserPlus,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useWeb3 } from "../context/Web3Context";

const AllowList = () => {
  const {
    account,
    isPolygonNetwork,
    contract,
    connectWallet,
    switchToPolygon,
  } = useWeb3();

  const [accessList, setAccessList] = useState([]);
  const [newAddress, setNewAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingAddress, setPendingAddress] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [copiedUser, setCopiedUser] = useState("");

  const fetchAccessList = useCallback(async () => {
    if (!contract || !account || !isPolygonNetwork) {
      setAccessList([]);
      return;
    }
    setLoading(true);
    try {
      const list = await contract.shareAccess();
      setAccessList(
        (list || []).map((item) => ({
          user: item.user,
          access: item.access,
        }))
      );
    } catch (err) {
      console.error("Failed to fetch allow list:", err);
      setStatus({
        type: "error",
        message:
          err?.reason ||
          err?.shortMessage ||
          err?.message ||
          "Failed to load allow list.",
      });
    } finally {
      setLoading(false);
    }
  }, [contract, account, isPolygonNetwork]);

  useEffect(() => {
    if (!account) {
      setAccessList([]);
      setNewAddress("");
      setStatus({ type: "", message: "" });
      return;
    }
    fetchAccessList();
  }, [account, fetchAccessList]);

  const handleAllow = async (address) => {
    const trimmed = address.trim();
    if (!isPolygonNetwork) {
      setStatus({
        type: "error",
        message: "Please switch to Polygon Amoy or Polygon Mainnet first.",
      });
      return;
    }
    if (!ethers.isAddress(trimmed)) {
      setStatus({
        type: "error",
        message: "Please enter a valid Ethereum wallet address.",
      });
      return;
    }
    if (account && trimmed.toLowerCase() === account.toLowerCase()) {
      setStatus({
        type: "error",
        message: "You already have full access to your own files.",
      });
      return;
    }
    if (!contract) return;

    setPendingAddress(trimmed);
    setStatus({ type: "", message: "" });
    try {
      const tx = await contract.allow(trimmed);
      await tx.wait();
      setNewAddress("");
      setStatus({
        type: "success",
        message: `Access granted to ${trimmed.slice(0, 6)}...${trimmed.slice(-4)}.`,
      });
      await fetchAccessList();
    } catch (err) {
      console.error("Allow failed:", err);
      setStatus({
        type: "error",
        message:
          err?.reason ||
          err?.shortMessage ||
          err?.message ||
          "Failed to grant access.",
      });
    } finally {
      setPendingAddress("");
    }
  };

  const handleDisallow = async (address) => {
    if (!contract || !isPolygonNetwork) return;
    setPendingAddress(address);
    setStatus({ type: "", message: "" });
    try {
      const tx = await contract.disallow(address);
      await tx.wait();
      setStatus({
        type: "success",
        message: `Access revoked for ${address.slice(0, 6)}...${address.slice(-4)}.`,
      });
      await fetchAccessList();
    } catch (err) {
      console.error("Disallow failed:", err);
      setStatus({
        type: "error",
        message:
          err?.reason ||
          err?.shortMessage ||
          err?.message ||
          "Failed to revoke access.",
      });
    } finally {
      setPendingAddress("");
    }
  };

  const handleCopy = async (addr) => {
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedUser(addr);
      setTimeout(() => setCopiedUser(""), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const allowedCount = accessList.filter((item) => item.access).length;

  return (
    <div className="min-h-screen bg-[#070a09] text-white flex flex-col">
      <Navbar />

      <main
        className="flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage: `url('${process.env.PUBLIC_URL}/images/eclipse.png')`,
        }}
      >
        <div className="min-h-full bg-[#070a09]/80 backdrop-blur-[2px] px-4 sm:px-6 py-12 sm:py-20 flex flex-col items-center">
          <div className="w-full max-w-3xl">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00ffa8] mb-2">
                On-Chain Access Control
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Allow List
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-2">
                Grant or revoke wallet permissions to view your stored files.
              </p>
            </div>

            {!account ? (
              <div className="rounded-3xl bg-[#0c110f]/95 border border-white/10 p-8 sm:p-10 text-center shadow-2xl">
                <div className="w-12 h-12 rounded-2xl bg-[#00ffa8]/10 border border-[#00ffa8]/25 text-[#00ffa8] flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-6 h-6" />
                </div>
                <p className="text-zinc-300 text-sm sm:text-base mb-6">
                  Connect your MetaMask wallet to manage your allow list.
                </p>
                <button
                  type="button"
                  onClick={connectWallet}
                  className="px-6 py-3 rounded-xl bg-[#00ffa8] text-black text-sm font-semibold hover:bg-[#00e699] transition"
                >
                  Connect Wallet
                </button>
              </div>
            ) : (
              <div className="rounded-3xl bg-[#0c110f]/95 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
                {!isPolygonNetwork && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                    <div className="flex items-center gap-3 text-amber-200 text-sm">
                      <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                      <span>
                        Switch to Polygon Amoy or Polygon Mainnet to manage
                        permissions.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchToPolygon("amoy")}
                      className="px-4 py-2 rounded-lg bg-amber-400 text-black text-xs font-semibold hover:bg-amber-300 transition shrink-0"
                    >
                      Switch to Polygon
                    </button>
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAllow(newAddress);
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    disabled={!isPolygonNetwork || Boolean(pendingAddress)}
                    placeholder="Enter Ethereum address (0x...)"
                    className="flex-1 px-4 py-3 rounded-xl bg-[#070a09] border border-white/10 text-sm font-mono text-white placeholder:font-sans placeholder:text-zinc-500 focus:outline-none focus:border-[#00ffa8] disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={
                      !newAddress.trim() ||
                      !isPolygonNetwork ||
                      Boolean(pendingAddress)
                    }
                    className="px-6 py-3 rounded-xl bg-[#00ffa8] text-black text-sm font-semibold hover:bg-[#00e699] transition disabled:opacity-40 flex items-center justify-center gap-2 shrink-0"
                  >
                    {pendingAddress &&
                    pendingAddress.toLowerCase() ===
                      newAddress.trim().toLowerCase() ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <UserPlus className="w-4 h-4" />
                    )}
                    Grant Access
                  </button>
                </form>

                {status.message && (
                  <div
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm ${
                      status.type === "error"
                        ? "bg-red-500/10 border border-red-500/30 text-red-300"
                        : "bg-[#00ffa8]/10 border border-[#00ffa8]/30 text-[#00ffa8]"
                    }`}
                  >
                    {status.type === "error" ? (
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                    <span className="uppercase tracking-wider font-semibold">
                      Authorized Addresses
                    </span>
                    <span>
                      {allowedCount} active / {accessList.length} total
                    </span>
                  </div>

                  {loading ? (
                    <div className="flex items-center justify-center py-12 text-zinc-400 gap-2 text-sm">
                      <Loader2 className="w-5 h-5 animate-spin text-[#00ffa8]" />
                      <span>Loading allow list...</span>
                    </div>
                  ) : accessList.length === 0 ? (
                    <div className="text-center py-12 rounded-2xl bg-[#070a09]/60 border border-white/[0.06]">
                      <ShieldOff className="w-9 h-9 text-zinc-600 mx-auto mb-2.5" />
                      <p className="text-sm text-zinc-400">
                        No addresses have been added to your allow list yet.
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-white/10">
                      {accessList.map((item) => {
                        const isBusy = pendingAddress === item.user;
                        return (
                          <li
                            key={item.user}
                            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {item.access ? (
                                <ShieldCheck className="w-5 h-5 text-[#00ffa8] shrink-0" />
                              ) : (
                                <ShieldOff className="w-5 h-5 text-zinc-500 shrink-0" />
                              )}
                              <span className="font-mono text-xs sm:text-sm text-zinc-200 truncate">
                                {item.user}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(item.user)}
                                title="Copy address"
                                className="p-1 rounded bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white shrink-0"
                              >
                                {copiedUser === item.user ? (
                                  <Check className="w-3.5 h-3.5 text-[#00ffa8]" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span
                                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                  item.access
                                    ? "bg-[#00ffa8]/15 text-[#00ffa8]"
                                    : "bg-white/10 text-zinc-400"
                                }`}
                              >
                                {item.access ? "Allowed" : "Revoked"}
                              </span>

                              <button
                                type="button"
                                disabled={isBusy || !isPolygonNetwork}
                                onClick={() =>
                                  item.access
                                    ? handleDisallow(item.user)
                                    : handleAllow(item.user)
                                }
                                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition disabled:opacity-50 ${
                                  item.access
                                    ? "bg-red-500/15 text-red-300 hover:bg-red-500/25"
                                    : "bg-[#00ffa8] text-black hover:bg-[#00e699]"
                                }`}
                              >
                                {isBusy ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : item.access ? (
                                  "Disallow"
                                ) : (
                                  "Allow"
                                )}
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllowList;
