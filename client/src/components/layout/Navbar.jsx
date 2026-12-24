import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Wallet, LogOut, AlertCircle } from "lucide-react";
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

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070a09]/90 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3.5 text-white">
        <div className="flex items-center gap-10">
          <NavLink to="/" className="flex items-center gap-2.5">
            <img
              className="w-8 h-8 rounded-md object-cover border border-white/15"
              src={`${process.env.PUBLIC_URL}/icons/applogo.png`}
              alt="SecureShareX"
            />
            <span className="text-base font-semibold tracking-tight text-white">
              SecureShareX
            </span>
          </NavLink>

          <ul className="hidden md:flex items-center gap-6">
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

        <div className="hidden md:flex items-center gap-2.5">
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

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {error && (
        <div className="bg-red-500/10 border-t border-red-500/30 px-4 py-2 text-xs text-red-300 flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={clearError}
            className="ml-2 text-red-200 hover:text-white underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {menuOpen && (
        <div className="md:hidden bg-[#070a09] border-t border-white/[0.08] px-6 py-4 space-y-3">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 text-sm ${
                      isActive ? "text-[#00ffa8] font-medium" : "text-zinc-400"
                    }`
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2">
            {account && !isPolygonNetwork && chainId !== null && (
              <button
                type="button"
                onClick={() => switchToPolygon("amoy")}
                className="w-full py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-medium"
              >
                Switch to Polygon
              </button>
            )}

            {account ? (
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#00ffa8]/30 bg-[#00ffa8]/10 text-xs font-mono text-[#00ffa8]">
                  <span className="w-2 h-2 rounded-full bg-[#00ffa8]" />
                  <span>{shortAddress}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    disconnectWallet();
                    setMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-400/40 bg-red-500/10 text-red-300 text-xs font-medium"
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
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#00ffa8] text-black text-sm font-semibold disabled:opacity-60"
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
