import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, Globe, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full lg:min-h-[calc(100vh-69px)] flex items-center justify-center overflow-hidden bg-[#090d0b]">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={`${process.env.PUBLIC_URL}/images/herobg.png`}
        className="absolute inset-0 w-full h-full object-cover opacity-45 lg:opacity-55"
      >
        <source
          src={`${process.env.PUBLIC_URL}/videos/first.mp4`}
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-[#090d0b]/85 via-[#090d0b]/70 to-[#070a09]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[440px] lg:w-[560px] h-[280px] sm:h-[440px] lg:h-[560px] rounded-full bg-[#00ffa8]/10 blur-[110px] lg:blur-[140px] pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 flex flex-col items-center text-center max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-[11px] sm:text-xs lg:text-sm font-medium text-[#00ffa8] mb-5 lg:mb-6">
          <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#00ffa8]" />
          Polygon &amp; Pinata IPFS Storage
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.12] lg:leading-[1.1]">
          Your Data,{" "}
          <span className="bg-gradient-to-r from-[#00ffa8] via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
            Your Control.
          </span>
        </h1>

        <p className="text-sm sm:text-base lg:text-xl text-zinc-300 max-w-xl lg:max-w-2xl mt-4 lg:mt-6 leading-relaxed">
          Upload files permanently to IPFS via Pinata, record ownership on the
          blockchain, and manage access permissions with an on-chain allowlist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-7 lg:mt-9 w-full sm:w-auto">
          <Link
            to="/upload"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-xl lg:rounded-full bg-gradient-to-r from-[#00ffa8] to-cyan-400 text-black font-semibold text-sm sm:text-base hover:shadow-xl hover:shadow-[#00ffa8]/25 transition-all"
          >
            Start Uploading
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/myfiles"
            className="w-full sm:w-auto text-center py-3.5 px-7 rounded-xl lg:rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-md text-sm sm:text-base font-semibold text-white hover:border-[#00ffa8]/60 hover:text-[#00ffa8] transition-all"
          >
            View My Files
          </Link>
        </div>

        {/* Compact pill strip on mobile, 3-column cards on tablet & desktop */}
        <div className="flex flex-wrap justify-center gap-2 sm:grid sm:grid-cols-3 sm:gap-3 lg:gap-4 mt-7 lg:mt-14 w-full max-w-3xl">
          {[
            { icon: Globe, label: "IPFS Pinned", sub: "Powered by Pinata" },
            { icon: Lock, label: "Wallet-Owned", sub: "On-chain hashes" },
            { icon: ShieldCheck, label: "Allowlist", sub: "Grant or revoke" },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-2 lg:gap-3 px-3 py-2 sm:p-3 lg:px-4 lg:py-3.5 rounded-full sm:rounded-xl lg:rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md text-left"
            >
              <div className="sm:p-2 lg:p-2.5 sm:rounded-lg lg:rounded-xl sm:bg-[#00ffa8]/10 text-[#00ffa8]">
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {label}
                </p>
                <p className="hidden sm:block text-[11px] lg:text-xs text-zinc-400">
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
