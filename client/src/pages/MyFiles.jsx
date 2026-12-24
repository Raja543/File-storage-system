import React, { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import {
  Search,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Loader2,
  FolderOpen,
  AlertCircle,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useWeb3 } from "../context/Web3Context";
import { getGatewayUrl } from "../services/pinata";

const MyFiles = () => {
  const { account, contract, connectWallet } = useWeb3();

  const [targetAddress, setTargetAddress] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingIndex, setDeletingIndex] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [error, setError] = useState("");
  const [viewingOwner, setViewingOwner] = useState("");

  const fetchFiles = useCallback(
    async (addressToQuery) => {
      if (!contract || !account) return;
      const addr = (addressToQuery || account).trim();

      if (!ethers.isAddress(addr)) {
        setError("Please enter a valid Ethereum wallet address.");
        return;
      }

      setLoading(true);
      setError("");
      try {
        const result = await contract.display(addr);
        setFiles(result || []);
        setViewingOwner(addr);
      } catch (err) {
        console.error("Failed to fetch files:", err);
        setFiles([]);
        setError(
          err?.reason ||
            "You don't have access to view files for this address."
        );
      } finally {
        setLoading(false);
      }
    },
    [contract, account]
  );

  useEffect(() => {
    if (contract && account) {
      fetchFiles(account);
    }
  }, [contract, account, fetchFiles]);

  const handleDelete = async (index) => {
    if (!contract) return;
    setDeletingIndex(index);
    setError("");
    try {
      const tx = await contract.deleteUrl(index);
      await tx.wait();
      await fetchFiles(account);
    } catch (err) {
      console.error("Delete failed:", err);
      setError(err?.reason || err?.message || "Failed to delete file.");
    } finally {
      setDeletingIndex(null);
    }
  };

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const isOwnFiles =
    viewingOwner &&
    account &&
    viewingOwner.toLowerCase() === account.toLowerCase();

  const filteredFiles = files
    .map((uri, originalIndex) => ({ uri, originalIndex }))
    .filter(({ uri }) =>
      uri.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );

  return (
    <div className="min-h-screen bg-[#121916] text-white flex flex-col">
      <Navbar />

      <main
        className="flex-1 bg-cover bg-center px-6 md:px-16 lg:px-24 py-14"
        style={{
          backgroundImage: `url('${process.env.PUBLIC_URL}/images/eclipse.png')`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-bold">My Files</h1>
            <p className="text-gray-400 text-base md:text-lg mt-2">
              View your uploaded IPFS files or enter a shared wallet address.
            </p>
          </div>

          {!account ? (
            <div className="max-w-lg mx-auto bg-[#0e1310]/90 border border-white/10 rounded-2xl p-8 text-center">
              <FolderOpen className="w-12 h-12 text-[#00ffa8] mx-auto mb-3" />
              <p className="text-gray-300 mb-5">
                Connect your MetaMask wallet to view your stored files.
              </p>
              <button
                onClick={connectWallet}
                className="px-6 py-3 rounded-xl bg-[#00ffa8] text-black font-semibold hover:opacity-90 transition"
              >
                Connect Wallet
              </button>
            </div>
          ) : (
            <>
              <div className="bg-[#0e1310]/90 border border-white/10 rounded-2xl p-4 md:p-6 mb-8 flex flex-col md:flex-row gap-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    fetchFiles(targetAddress || account);
                  }}
                  className="flex-1 flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Enter wallet address (leave empty for yours)"
                    value={targetAddress}
                    onChange={(e) => setTargetAddress(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#121916] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00ffa8]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#00ffa8] text-black text-sm font-semibold hover:opacity-90 transition shrink-0"
                  >
                    Load Files
                  </button>
                </form>

                <div className="relative md:w-64">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filter by CID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#121916] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00ffa8]"
                  />
                </div>
              </div>

              {error && (
                <div className="mb-6 flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-[#00ffa8]" />
                  <span>Fetching files from blockchain...</span>
                </div>
              ) : filteredFiles.length === 0 ? (
                <div className="text-center py-20 bg-[#0e1310]/60 border border-white/10 rounded-2xl">
                  <FolderOpen className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                  <p className="text-lg text-gray-300">No files found.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFiles.map(({ uri, originalIndex }) => {
                    const gatewayUrl = getGatewayUrl(uri);
                    return (
                      <div
                        key={`${uri}-${originalIndex}`}
                        className="bg-[#0e1310]/90 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#00ffa8]/50 transition"
                      >
                        <div className="h-52 bg-black/50 flex items-center justify-center overflow-hidden relative">
                          <img
                            src={gatewayUrl}
                            alt={`File ${originalIndex + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                              const fallback =
                                e.currentTarget.nextElementSibling;
                              if (fallback) fallback.style.display = "flex";
                            }}
                          />
                          <div className="hidden flex-col items-center justify-center text-gray-400 p-4 text-center">
                            <FolderOpen className="w-10 h-10 text-[#00ffa8] mb-2" />
                            <span className="text-xs">
                              Preview unavailable. Open via Pinata Gateway
                            </span>
                          </div>
                        </div>

                        <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                          <p className="text-xs font-mono text-gray-400 truncate">
                            {uri}
                          </p>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                            <div className="flex items-center gap-2">
                              <a
                                href={gatewayUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-[#00ffa8]"
                              >
                                Open
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(gatewayUrl, originalIndex)
                                }
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
                                title="Copy Pinata Gateway URL"
                              >
                                {copiedIndex === originalIndex ? (
                                  <Check className="w-4 h-4 text-[#00ffa8]" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            {isOwnFiles && (
                              <button
                                type="button"
                                onClick={() => handleDelete(originalIndex)}
                                disabled={deletingIndex === originalIndex}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium disabled:opacity-50"
                              >
                                {deletingIndex === originalIndex ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Trash2 className="w-3.5 h-3.5" />
                                )}
                                Delete
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MyFiles;
