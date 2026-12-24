import React from "react";
import { Link } from "react-router-dom";
import {
  UploadCloud,
  Share2,
  Eye,
  ShieldCheck,
  Lock,
  Trash2,
  ArrowUpRight,
} from "lucide-react";

const secondaryFeatures = [
  {
    title: "Allowlist Sharing",
    description:
      "Grant view permissions to specific wallet addresses directly in the smart contract.",
    icon: Share2,
  },
  {
    title: "Direct Browser Access",
    description:
      "Open and preview your own or shared files anytime through the Pinata IPFS gateway.",
    icon: Eye,
  },
  {
    title: "Instant Revocation",
    description:
      "Disallow any previously authorized address in one transaction to lock down access.",
    icon: Lock,
  },
  {
    title: "On-Chain Deletion",
    description:
      "Remove file records from your contract list whenever you want to clean up storage.",
    icon: Trash2,
  },
];

const Features = () => {
  return (
    <section className="bg-[#070a09] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 lg:mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] lg:text-xs font-semibold uppercase tracking-widest text-[#00ffa8] mb-2 lg:mb-3">
              Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Built for secure, wallet-first file storage
            </h2>
          </div>
          <Link
            to="/working"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-[#00ffa8] transition w-fit"
          >
            See how it works
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Primary Highlight Card */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0f1a15] via-[#0b110f] to-[#090d0b] border border-[#00ffa8]/25 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-[#00ffa8] text-black flex items-center justify-center mb-4 lg:mb-6">
                <UploadCloud className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2 lg:mb-3">
                Pinata IPFS + On-Chain Ownership
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-zinc-400 leading-relaxed">
                Upload images, videos, audio, or documents directly to Pinata
                IPFS. The resulting <code className="text-[#00ffa8]">ipfs://</code>{" "}
                CID is stored on Polygon under your wallet address so only you
                control who can access it.
              </p>
            </div>

            <div className="mt-6 lg:mt-8 pt-4 lg:pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <ShieldCheck className="w-4 h-4 text-[#00ffa8]" />
                <span>Tamper-proof CIDs</span>
              </div>
              <Link
                to="/upload"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#00ffa8] hover:underline"
              >
                Upload file
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Compact horizontal cards on mobile, 2x2 grid on tablet & desktop */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            {secondaryFeatures.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group p-4 sm:p-5 lg:p-6 rounded-2xl bg-[#0c110f] border border-white/[0.08] hover:border-[#00ffa8]/35 transition-colors flex sm:block items-start gap-3.5"
              >
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-white/[0.05] text-[#00ffa8] flex items-center justify-center shrink-0 sm:mb-4 group-hover:bg-[#00ffa8]/15 transition-colors">
                  <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-white mb-1 lg:mb-2">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
