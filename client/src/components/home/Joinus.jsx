import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Joinus = () => {
  return (
    <section className="bg-[#070a09] py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d1512] via-[#090d0b] to-[#0b1314] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#00ffa8] uppercase tracking-widest mb-3">
              Global IPFS Network
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Take control of your files on Polygon &amp; IPFS.
            </h2>
            <p className="text-zinc-400 text-base mt-4 leading-relaxed max-w-lg">
              Connect MetaMask, pin your files to Pinata IPFS, and manage
              wallet-level access permissions in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-7 sm:mt-8">
              <Link
                to="/upload"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00ffa8] to-cyan-400 text-black text-sm font-semibold hover:shadow-lg hover:shadow-[#00ffa8]/25 transition-all"
              >
                Start Uploading
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/allowlist"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-full border border-white/20 text-sm font-medium text-white hover:border-[#00ffa8]/60 hover:text-[#00ffa8] transition"
              >
                Manage Allow List
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
              <img
                className="w-full h-auto rounded-xl object-cover"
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
