import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  UploadCloud,
  File as FileIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  ExternalLink,
  Copy,
  Check,
  Wallet,
  ShieldAlert,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useWeb3 } from "../context/Web3Context";
import { uploadFileToPinata, isPinataConfigured } from "../services/pinata";

const formatBytes = (bytes) => {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  return `${(bytes / 1024 ** idx).toFixed(1)} ${units[idx]}`;
};

const UploadFile = () => {
  const {
    account,
    chainId,
    isPolygonNetwork,
    contract,
    connectWallet,
    switchToPolygon,
  } = useWeb3();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedResult, setUploadedResult] = useState(null);
  const [copiedCid, setCopiedCid] = useState(false);

  const pinataReady = isPinataConfigured();

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile || isUploading) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setStatus({ type: "", message: "" });
    setUploadedResult(null);
    setUploadProgress(0);
  };

  const clearFile = (e) => {
    if (e) e.stopPropagation();
    if (isUploading) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl("");
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (isUploading) return;
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) handleFileSelect(droppedFile);
  };

  const handleCopyCid = async (cid) => {
    try {
      await navigator.clipboard.writeText(cid);
      setCopiedCid(true);
      setTimeout(() => setCopiedCid(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleUpload = async () => {
    if (!account || !contract) {
      setStatus({
        type: "error",
        message: "Please connect your MetaMask wallet before uploading.",
      });
      return;
    }
    if (!isPolygonNetwork) {
      setStatus({
        type: "error",
        message: "Please switch your wallet to Polygon Amoy or Polygon Mainnet.",
      });
      return;
    }
    if (!pinataReady) {
      setStatus({
        type: "error",
        message: "Pinata API credentials are not configured in client/.env.",
      });
      return;
    }
    if (!file) {
      setStatus({ type: "error", message: "Please select a file first." });
      return;
    }

    setIsUploading(true);
    setStatus({ type: "info", message: "Pinning file to Pinata IPFS..." });
    setUploadProgress(0);

    try {
      const { cid, ipfsUrl, gatewayUrl } = await uploadFileToPinata(
        file,
        (percent) => setUploadProgress(percent)
      );

      setStatus({
        type: "info",
        message: "Confirming transaction on Polygon...",
      });

      const tx = await contract.add(account, ipfsUrl);
      await tx.wait();

      setUploadedResult({
        cid,
        ipfsUrl,
        gatewayUrl,
        txHash: tx.hash,
        chainId,
      });
      setStatus({
        type: "success",
        message: "File pinned to Pinata and recorded on Polygon!",
      });
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setFile(null);
      setPreviewUrl("");
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Upload failed:", err);
      setStatus({
        type: "error",
        message:
          err?.response?.data?.error?.details ||
          err?.reason ||
          err?.shortMessage ||
          err?.message ||
          "Failed to upload file.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const renderPreview = () => {
    if (!file || !previewUrl) return null;
    if (file.type.startsWith("image/")) {
      return (
        <img
          src={previewUrl}
          alt={file.name}
          className="max-h-48 rounded-xl object-contain mx-auto border border-white/10"
        />
      );
    }
    if (file.type.startsWith("video/")) {
      return (
        <video
          src={previewUrl}
          controls
          className="max-h-48 rounded-xl mx-auto border border-white/10"
        />
      );
    }
    if (file.type.startsWith("audio/")) {
      return <audio src={previewUrl} controls className="w-full mt-2" />;
    }
    return (
      <div className="flex flex-col items-center gap-2 py-4 text-[#00ffa8]">
        <div className="w-14 h-14 rounded-2xl bg-[#00ffa8]/10 border border-[#00ffa8]/25 flex items-center justify-center">
          <FileIcon className="w-7 h-7" />
        </div>
        <span className="text-xs text-zinc-400">
          {file.type || "Document"}
        </span>
      </div>
    );
  };

  const explorerBase =
    uploadedResult?.chainId === 137
      ? "https://polygonscan.com/tx/"
      : "https://amoy.polygonscan.com/tx/";

  return (
    <div className="min-h-screen bg-[#070a09] text-white flex flex-col">
      <Navbar />

      <main
        className="flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage: `url('${process.env.PUBLIC_URL}/images/eclipse.png')`,
        }}
      >
        <div className="min-h-full bg-[#070a09]/80 backdrop-blur-[2px] px-4 sm:px-6 py-12 sm:py-20 flex flex-col items-center justify-center">
          <div className="w-full max-w-2xl">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00ffa8] mb-2">
                Pinata IPFS + Polygon
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Upload File
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-2">
                Pin your file to IPFS and record ownership in your smart
                contract.
              </p>
            </div>

            <div className="rounded-3xl bg-[#0c110f]/95 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-5">
              {!pinataReady && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
                  <div>
                    <p className="font-semibold">Pinata API Key Not Configured</p>
                    <p className="text-amber-200/80 mt-0.5">
                      Add{" "}
                      <code className="bg-black/40 px-1.5 py-0.5 rounded">
                        REACT_APP_PINATA_API_KEY
                      </code>{" "}
                      &amp;{" "}
                      <code className="bg-black/40 px-1.5 py-0.5 rounded">
                        REACT_APP_PINATA_SECRET_API_KEY
                      </code>{" "}
                      (or{" "}
                      <code className="bg-black/40 px-1.5 py-0.5 rounded">
                        REACT_APP_PINATA_JWT
                      </code>
                      ) in{" "}
                      <code className="bg-black/40 px-1.5 py-0.5 rounded">
                        client/.env
                      </code>
                      .
                    </p>
                  </div>
                </div>
              )}

              {!account ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-[#00ffa8] shrink-0" />
                    <span className="text-sm text-zinc-300">
                      Connect your wallet to store uploads on-chain.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={connectWallet}
                    className="px-4 py-2 rounded-lg bg-[#00ffa8] text-black text-sm font-semibold hover:bg-[#00e699] transition shrink-0"
                  >
                    Connect Wallet
                  </button>
                </div>
              ) : (
                !isPolygonNetwork && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                    <div className="flex items-center gap-3 text-amber-200 text-sm">
                      <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                      <span>
                        Switch to Polygon Amoy or Polygon Mainnet to upload.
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
                )
              )}

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!isUploading) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() =>
                  !file && !isUploading && fileInputRef.current?.click()
                }
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 sm:p-8 min-h-[230px] transition-all ${
                  file || isUploading ? "cursor-default" : "cursor-pointer"
                } ${
                  isDragging
                    ? "border-[#00ffa8] bg-[#00ffa8]/10"
                    : "border-white/15 bg-[#090d0b]/80 hover:border-[#00ffa8]/60"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                />

                {file ? (
                  <div className="w-full text-center">
                    <button
                      type="button"
                      onClick={clearFile}
                      disabled={isUploading}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-white/10 text-zinc-300 hover:text-white hover:bg-white/20 transition disabled:opacity-40"
                      aria-label="Remove selected file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {renderPreview()}
                    <p className="mt-4 text-sm font-medium text-white truncate px-6">
                      {file.name}
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      {formatBytes(file.size)}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#00ffa8]/10 border border-[#00ffa8]/25 flex items-center justify-center text-[#00ffa8]">
                      <UploadCloud className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-base sm:text-lg font-semibold text-white">
                        Drop your file here, or{" "}
                        <span className="text-[#00ffa8] underline">browse</span>
                      </p>
                      <p className="text-xs text-zinc-400 mt-1">
                        Images, videos, audio, PDFs, and documents supported
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {isUploading && uploadProgress > 0 && (
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1.5">
                    <span>Uploading to Pinata IPFS...</span>
                    <span className="font-mono text-[#00ffa8]">
                      {uploadProgress}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#00ffa8] transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {status.message && (
                <div
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm ${
                    status.type === "error"
                      ? "bg-red-500/10 border border-red-500/30 text-red-300"
                      : status.type === "success"
                      ? "bg-[#00ffa8]/10 border border-[#00ffa8]/30 text-[#00ffa8]"
                      : "bg-white/[0.04] border border-white/10 text-zinc-200"
                  }`}
                >
                  {status.type === "error" && (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  {status.type === "success" && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  {status.type === "info" && (
                    <Loader2 className="w-5 h-5 shrink-0 mt-0.5 animate-spin" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {uploadedResult && (
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400 shrink-0">IPFS CID:</span>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-zinc-200 truncate">
                        {uploadedResult.cid}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCid(uploadedResult.cid)}
                        className="p-1 rounded bg-white/5 hover:bg-white/10 text-zinc-300 shrink-0"
                        title="Copy CID"
                      >
                        {copiedCid ? (
                          <Check className="w-3.5 h-3.5 text-[#00ffa8]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <a
                        href={uploadedResult.gatewayUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#00ffa8] hover:underline font-medium"
                      >
                        View on IPFS
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {uploadedResult.txHash && (
                        <a
                          href={`${explorerBase}${uploadedResult.txHash}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-300 hover:text-white font-medium"
                        >
                          Polygonscan Tx
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <Link
                      to="/myfiles"
                      className="text-white hover:text-[#00ffa8] font-medium"
                    >
                      Go to My Files &rarr;
                    </Link>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleUpload}
                disabled={
                  !file ||
                  isUploading ||
                  !account ||
                  !isPolygonNetwork ||
                  !pinataReady
                }
                className="w-full py-3.5 px-6 rounded-xl bg-[#00ffa8] text-black font-semibold text-sm sm:text-base hover:bg-[#00e699] transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isUploading && <Loader2 className="w-5 h-5 animate-spin" />}
                {isUploading
                  ? "Uploading..."
                  : "Upload to Pinata & Polygon"}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UploadFile;
