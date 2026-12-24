import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Joinus = () => {
  return (
    <section className="bg-[#070a09] py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto rounded-2xl lg:rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d1512] via-[#090d0b] to-[#0b1314] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-5 sm:p-8 lg:p-14">
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="font-mono text-[11px] lg:text-xs text-[#00ffa8] uppercase tracking-widest mb-2 lg:mb-3">
              Global IPFS Network
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
              Take control of your files on Polygon &amp; IPFS.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-3 lg:mt-4 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Connect MetaMask, pin your files to Pinata IPFS, and manage
              wallet-level access permissions in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-6 lg:mt-8">
              <Link
                to="/upload"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl lg:rounded-full bg-gradient-to-r from-[#00ffa8] to-cyan-400 text-black text-sm font-semibold hover:shadow-lg hover:shadow-[#00ffa8]/25 transition-all"
              >
                Start Uploading
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/allowlist"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-xl lg:rounded-full border border-white/20 text-sm font-medium text-white hover:border-[#00ffa8]/60 hover:text-[#00ffa8] transition"
              >
                Manage Allow List
              </Link>
            </div>
          </div>

          <div className="hidden sm:block lg:col-span-6">
            <div className="rounded-xl lg:rounded-2xl border border-white/10 bg-black/40 p-2 lg:p-3 max-w-md mx-auto lg:max-w-none">
              <img
                className="w-full max-h-56 lg:max-h-none rounded-lg lg:rounded-xl object-cover"
                src={`${process.env.PUBLIC_URL}/Specialimages/map.gif`}
                alt="Global decentralized storage network"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Joinus;
