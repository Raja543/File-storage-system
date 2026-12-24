import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-[#070a09] text-zinc-300 border-t border-white/10 pb-16 lg:pb-0">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00ffa8]/50 to-transparent" />

      <div
        className="bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${process.env.PUBLIC_URL}/images/signin-gradient.png')`,
        }}
      >
        <div className="bg-[#070a09]/90 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <Link to="/" className="inline-flex items-center gap-3 group">
                    <div className="p-0.5 rounded-xl bg-gradient-to-tr from-[#00ffa8] to-cyan-400">
                      <img
                        src={`${process.env.PUBLIC_URL}/icons/applogo.png`}
                        className="h-8 w-8 lg:h-9 lg:w-9 rounded-[10px] object-cover bg-[#070a09]"
                        alt="SecureShareX"
                      />
                    </div>
                    <div>
                      <span className="text-base lg:text-lg font-bold tracking-tight text-white group-hover:text-[#00ffa8] transition-colors">
                        SecureShareX
                      </span>
                      <p className="text-[10px] lg:text-[11px] font-mono uppercase tracking-widest text-[#00ffa8]/80">
                        Decentralized Storage
                      </p>
                    </div>
                  </Link>

                  <p className="mt-3 lg:mt-5 text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
                    Store files permanently on IPFS via Pinata and manage
                    wallet-based access permissions on the Polygon blockchain.
                  </p>
                </div>

                <div className="mt-5 lg:mt-6 flex flex-wrap items-center gap-2">
                  <a
                    href="https://github.com/Raja543/File-storage-system"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300 hover:text-[#00ffa8] hover:border-[#00ffa8]/40 transition"
                  >
                    <svg
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://twitter.com/rajakumar952"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X / Twitter"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300 hover:text-[#00ffa8] hover:border-[#00ffa8]/40 transition"
                  >
                    <svg
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Twitter
                  </a>
                  <a
                    href="mailto:rajakumarmahto952@gmail.com"
                    aria-label="Email"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300 hover:text-[#00ffa8] hover:border-[#00ffa8]/40 transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contact
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8 text-xs sm:text-sm">
                <div>
                  <h3 className="text-[11px] lg:text-xs font-semibold text-white uppercase tracking-wider mb-3 lg:mb-4">
                    Platform
                  </h3>
                  <ul className="space-y-2.5 lg:space-y-3 text-zinc-400">
                    <li>
                      <Link
                        to="/upload"
                        className="hover:text-[#00ffa8] transition"
                      >
                        Upload File
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/myfiles"
                        className="hover:text-[#00ffa8] transition"
                      >
                        My Files
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/allowlist"
                        className="hover:text-[#00ffa8] transition"
                      >
                        Allow List
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/working"
                        className="hover:text-[#00ffa8] transition"
                      >
                        How It Works
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] lg:text-xs font-semibold text-white uppercase tracking-wider mb-3 lg:mb-4">
                    Infrastructure
                  </h3>
                  <ul className="space-y-2.5 lg:space-y-3 text-zinc-400">
                    <li>
                      <a
                        href="https://www.pinata.cloud/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#00ffa8] transition"
                      >
                        Pinata IPFS
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://polygon.technology/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#00ffa8] transition"
                      >
                        Polygon Network
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                    <li className="text-zinc-500">Solidity Contract</li>
                    <li className="text-zinc-500">MetaMask Web3</li>
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <h3 className="text-[11px] lg:text-xs font-semibold text-white uppercase tracking-wider mb-3 lg:mb-4">
                    Project
                  </h3>
                  <ul className="flex sm:block items-center gap-4 sm:space-y-2.5 lg:space-y-3 text-zinc-400">
                    <li>
                      <a
                        href="https://github.com/Raja543/File-storage-system"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#00ffa8] transition"
                      >
                        Repository
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                    <li className="text-zinc-500">MIT License</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 lg:mt-12 pt-5 lg:pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
              <span>
                &copy; {new Date().getFullYear()} SecureShareX. All rights
                reserved.
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00ffa8]/10 border border-[#00ffa8]/25 text-[#00ffa8] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ffa8]" />
                  Polygon Ready
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 font-medium">
                  Pinata IPFS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
