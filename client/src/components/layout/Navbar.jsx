import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Wallet, LogOut, AlertCircle, ChevronRight } from "lucide-react";
import { useWeb3 } from "../../context/Web3Context";

const navLinks = [
  { to: "/upload", text: "Upload" },
  { to: "/myfiles", text: "My Files" },
  { to: "/allowlist", text: "Allow List" },
  { to: "/working", text: "How It Works" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    account,
    chainId,
    isPolygonNetwork,
    isConnecting,
    error,
    clearError,
    connectWallet,
    disconnectWallet,
    switchToPolygon,
  } = useWeb3();

  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : "";

  const compactAddress = account
    ? `${account.slice(0, 4)}..${account.slice(-3)}`
    : "";

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070a09]/90 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:py-3.5 text-white">
        <div className="flex items-center gap-10">
          <NavLink to="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <img
              className="w-8 h-8 rounded-lg object-cover border border-white/15"
              src={`${process.env.PUBLIC_URL}/icons/app-logo.png`}
              alt="SecureShareX"
            />
            <span className="text-base font-semibold tracking-tight text-white">
              SecureShareX
            </span>
          </NavLink>

          <ul className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${
                      isActive
                        ? "text-[#00ffa8] font-medium"
                        : "text-zinc-400 hover:text-white"
                    }`
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Wallet Controls (unchanged) */}
        <div className="hidden lg:flex items-center gap-2.5">
          {account && chainId !== null && !isPolygonNetwork && (
            <button
              type="button"
              onClick={() => switchToPolygon("amoy")}
              className="px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-medium hover:bg-amber-500/20 transition"
            >
              Switch to Polygon
            </button>
          )}

          {account ? (
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#00ffa8]/30 bg-[#00ffa8]/10 text-xs font-mono text-[#00ffa8]">
                <span className="w-2 h-2 rounded-full bg-[#00ffa8]" />
                <span>{shortAddress}</span>
              </div>
              <button
                type="button"
                onClick={disconnectWallet}
                title="Logout / Disconnect Wallet"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-zinc-300 hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={connectWallet}
              disabled={isConnecting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition bg-[#00ffa8] text-black hover:bg-[#00e699] disabled:opacity-60"
            >
              <Wallet className="w-4 h-4" />
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </button>
          )}
        </div>

        {/* Mobile & Tablet Quick Header Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {account ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#00ffa8]/30 bg-[#00ffa8]/10 text-[11px] font-mono text-[#00ffa8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ffa8]" />
              {compactAddress}
            </span>
          ) : (
            <button
              type="button"
              onClick={connectWallet}
              disabled={isConnecting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00ffa8] text-black text-xs font-semibold disabled:opacity-60"
            >
              <Wallet className="w-3.5 h-3.5" />
              {isConnecting ? "..." : "Connect"}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-200 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {error && (
        <div className="bg-red-500/10 border-t border-red-500/30 px-4 py-2 text-xs text-red-300 flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="truncate">{error}</span>
          <button
            type="button"
            onClick={clearError}
            className="ml-2 text-red-200 hover:text-white underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Mobile & Tablet Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0a0f0d]/95 backdrop-blur-xl border-t border-white/[0.08] px-4 sm:px-6 py-4 space-y-4">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium border transition ${
                      isActive
                        ? "bg-[#00ffa8]/10 border-[#00ffa8]/30 text-[#00ffa8]"
                        : "bg-white/[0.03] border-white/[0.06] text-zinc-300 hover:text-white"
                    }`
                  }
                >
                  <span>{link.text}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2.5">
            {account && !isPolygonNetwork && chainId !== null && (
              <button
                type="button"
                onClick={() => switchToPolygon("amoy")}
                className="w-full py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-semibold"
              >
                Switch to Polygon Network
              </button>
            )}

            {account ? (
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="inline-flex items-center gap-2 px-2 text-xs font-mono text-[#00ffa8]">
                  <span className="w-2 h-2 rounded-full bg-[#00ffa8]" />
                  <span>{shortAddress}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    disconnectWallet();
                    setMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-400/40 bg-red-500/10 text-red-300 text-xs font-semibold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  connectWallet();
                  setMenuOpen(false);
                }}
                disabled={isConnecting}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00ffa8] text-black text-sm font-semibold disabled:opacity-60"
              >
                <Wallet className="w-4 h-4" />
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
