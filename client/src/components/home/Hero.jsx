import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, Globe, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[calc(100vh-69px)] flex items-center justify-center overflow-hidden bg-[#090d0b]">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={`${process.env.PUBLIC_URL}/images/herobg.png`}
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source
          src={`${process.env.PUBLIC_URL}/videos/first.mp4`}
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-[#090d0b]/80 via-[#090d0b]/60 to-[#090d0b]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[560px] h-[300px] sm:h-[560px] rounded-full bg-[#00ffa8]/10 blur-[120px] sm:blur-[140px] pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-6 md:px-12 py-14 sm:py-20 flex flex-col items-center text-center max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-[#00ffa8] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00ffa8]" />
          Decentralized File Storage on Polygon &amp; Pinata IPFS
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          Your Data,{" "}
          <span className="bg-gradient-to-r from-[#00ffa8] via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
            Your Control.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mt-6 leading-relaxed">
          Upload files permanently to IPFS via Pinata, record ownership on the
          blockchain, and manage access permissions with an on-chain allowlist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-9 w-full sm:w-auto">
          <Link
            to="/upload"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-full bg-gradient-to-r from-[#00ffa8] to-cyan-400 text-black font-semibold text-base hover:shadow-xl hover:shadow-[#00ffa8]/25 transition-all"
          >
            Start Uploading
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/myfiles"
            className="w-full sm:w-auto text-center py-3.5 px-7 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-md text-base font-semibold text-white hover:border-[#00ffa8]/60 hover:text-[#00ffa8] transition-all"
          >
            View My Files
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-10 sm:mt-14 w-full max-w-3xl">
          {[
            { icon: Globe, label: "IPFS Pinned", sub: "Powered by Pinata" },
            { icon: Lock, label: "Wallet-Owned", sub: "On-chain hashes" },
            { icon: ShieldCheck, label: "Allowlist Control", sub: "Grant or revoke anytime" },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-left"
            >
              <div className="p-2.5 rounded-xl bg-[#00ffa8]/10 text-[#00ffa8]">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
