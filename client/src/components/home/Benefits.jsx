import React from "react";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  {
    badge: "Privacy & Ownership",
    title: "Privacy first. Completely under your control.",
    highlight: "Completely under your control.",
    description:
      "From upload to deletion, every file stays bound to your wallet address. No central server decides who can view or remove your data, and every permission change is an explicit on-chain transaction.",
    points: [
      "Wallet-verified ownership with zero passwords",
      "Grant or revoke access to any address anytime",
      "Remove file records directly from the contract",
    ],
    image: "/images/security.gif",
    alt: "Tamper-proof file ownership",
    reverse: false,
  },
  {
    badge: "IPFS & Polygon",
    title: "Decentralized. Fast & reliable.",
    highlight: "Fast & reliable.",
    description:
      "Pinata keeps your files pinned across the distributed IPFS network for permanent retrieval, while the Polygon smart contract stores lightweight CID references for low-fee, verifiable access.",
    points: [
      "Content-addressed storage via Pinata IPFS",
      "Fast browser previews through Pinata Gateway",
      "Low-cost transactions on Polygon PoS & Amoy",
    ],
    image: "/images/fragments.gif",
    alt: "Distributed IPFS storage",
    reverse: true,
  },
];

const Benefits = () => {
  return (
    <section
      className="relative bg-[#070a09] bg-cover bg-center border-b border-white/[0.08]"
      style={{
        backgroundImage: `url('${process.env.PUBLIC_URL}/images/landing-center.png')`,
      }}
    >
      <div className="bg-[#070a09]/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12 sm:space-y-16">
          {benefits.map((item) => {
            const prefix = item.title.replace(item.highlight, "");
            return (
              <div
                key={item.badge}
                className="rounded-3xl border border-white/10 bg-[#0d1210]/90 backdrop-blur-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    item.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-2 max-w-sm sm:max-w-md mx-auto">
                    <img
                      className="w-full h-auto rounded-xl object-cover"
                      src={`${process.env.PUBLIC_URL}${item.image}`}
                      alt={item.alt}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    item.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#00ffa8]/10 border border-[#00ffa8]/25 text-[#00ffa8] text-xs font-semibold uppercase tracking-wider mb-4">
                    {item.badge}
                  </span>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
                    {prefix}
                    <span className="bg-gradient-to-r from-[#00ffa8] to-cyan-400 bg-clip-text text-transparent">
                      {item.highlight}
                    </span>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00ffa8] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
