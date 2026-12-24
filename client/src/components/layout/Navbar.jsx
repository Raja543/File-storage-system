import React from "react";
import { NavLink } from "react-router-dom";
import {
  Wallet,
  LogOut,
  AlertCircle,
  Home,
  UploadCloud,
  FolderOpen,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import { useWeb3 } from "../../context/Web3Context";

const navLinks = [
  { to: "/upload", text: "Upload", icon: UploadCloud },
  { to: "/myfiles", text: "My Files", icon: FolderOpen },
  { to: "/allowlist", text: "Allow List", icon: ShieldCheck },
  { to: "/working", text: "How It Works", shortText: "Guide", icon: HelpCircle },
];

const Navbar = () => {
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
    <>
      <header className="sticky top-0 z-50 w-full bg-[#070a09]/90 backdrop-blur-md border-b border-white/[0.08]">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:py-3.5 text-white">
          <div className="flex items-center gap-10">
            <NavLink to="/" className="flex items-center gap-2.5">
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

          {/* Mobile & Tablet Header Wallet Bar */}
          <div className="flex lg:hidden items-center gap-2">
            {account && chainId !== null && !isPolygonNetwork && (
              <button
                type="button"
                onClick={() => switchToPolygon("amoy")}
                className="px-2.5 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-[11px] font-medium"
              >
                Polygon
              </button>
            )}

            {account ? (
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#00ffa8]/30 bg-[#00ffa8]/10 text-[11px] font-mono text-[#00ffa8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ffa8]" />
                  {compactAddress}
                </span>
                <button
                  type="button"
                  onClick={disconnectWallet}
                  aria-label="Logout"
                  title="Logout / Disconnect Wallet"
                  className="p-2 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-red-400/50 hover:text-red-300 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={connectWallet}
                disabled={isConnecting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00ffa8] text-black text-xs font-semibold disabled:opacity-60"
              >
                <Wallet className="w-3.5 h-3.5" />
                {isConnecting ? "Connecting..." : "Connect"}
              </button>
            )}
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
      </header>

      {/* Mobile & Tablet Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#090d0b]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1.5"
      >
        <ul className="grid grid-cols-5 items-center max-w-lg mx-auto">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-1.5 rounded-xl text-[11px] font-medium transition ${
                  isActive ? "text-[#00ffa8]" : "text-zinc-400 hover:text-white"
                }`
              }
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </NavLink>
          </li>
          {navLinks.map(({ to, text, shortText, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 py-1.5 rounded-xl text-[11px] font-medium transition ${
                    isActive
                      ? "text-[#00ffa8]"
                      : "text-zinc-400 hover:text-white"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{shortText || text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
