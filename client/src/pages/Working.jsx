import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  UploadCloud,
  Database,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const steps = [
  {
    step: "Step 01",
    title: "Pin Files to IPFS via Pinata",
    description:
      "When you upload a file, it is sent directly to Pinata's IPFS pinning API. Pinata pins the file to the distributed IPFS network and returns a unique Content Identifier (CID) hash that permanently identifies your content.",
    points: [
      "Supports images, videos, audio, PDFs, and documents",
      "Generates an immutable ipfs://<CID> reference",
    ],
    icon: UploadCloud,
    image: "/images/third-image-min.png",
    reverse: false,
  },
  {
    step: "Step 02",
    title: "Record the Hash on Polygon",
    description:
      "Your file's IPFS URI is stored in the Upload smart contract under your connected wallet address. This creates a verifiable on-chain ownership record with low transaction fees on Polygon.",
    points: [
      "Contract add(address, url) links the CID to your wallet",
      "Delete entries anytime using deleteUrl(index)",
    ],
    icon: Database,
    image: "/images/second-image-min.png",
    reverse: true,
  },
  {
    step: "Step 03",
    title: "Access & Share with Full Control",
    description:
      "Retrieve your files anytime through the Pinata IPFS gateway when connected with your wallet, or grant and revoke access to specific Ethereum addresses using the on-chain Allow List.",
    points: [
      "Grant view permissions with allow(address)",
      "Revoke access immediately with disallow(address)",
    ],
    icon: ShieldCheck,
    image: "/images/first-image-min.png",
    reverse: false,
  },
];

const Working = () => {
  return (
    <div className="min-h-screen bg-[#070a09] text-white flex flex-col">
      <Navbar />

      <main
        className="flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage: `url('${process.env.PUBLIC_URL}/images/landing-center.png')`,
        }}
      >
        <div className="bg-[#070a09]/85 px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00ffa8]/10 border border-[#00ffa8]/25 text-[#00ffa8] text-xs font-semibold uppercase tracking-wider mb-3">
                Architecture
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                How{" "}
                <span className="bg-gradient-to-r from-[#00ffa8] to-cyan-400 bg-clip-text text-transparent">
                  SecureShareX
                </span>{" "}
                Works
              </h1>
              <p className="text-zinc-400 mt-3 text-sm sm:text-base leading-relaxed">
                Three steps combining Pinata IPFS storage with Polygon smart
                contract access control.
              </p>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {steps.map(
                ({
                  step,
                  title,
                  description,
                  points,
                  icon: Icon,
                  image,
                  reverse,
                }) => (
                  <div
                    key={title}
                    className="rounded-3xl border border-white/10 bg-[#0c110f]/95 backdrop-blur-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-6 ${
                        reverse ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ffa8]/10 border border-[#00ffa8]/25 text-[#00ffa8] text-xs font-semibold uppercase tracking-wider mb-4">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{step}</span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {title}
                      </h2>

                      <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                        {description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {points.map((point) => (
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

                    <div
                      className={`lg:col-span-6 ${
                        reverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-2 max-w-md mx-auto lg:max-w-none">
                        <img
                          src={`${process.env.PUBLIC_URL}${image}`}
                          alt={title}
                          className="w-full h-auto rounded-xl object-cover"
                        />
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="mt-12 sm:mt-16 rounded-3xl border border-white/10 bg-[#0c110f]/95 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Ready to try it out?
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  Connect your wallet and upload your first file to Pinata IPFS.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <Link
                  to="/upload"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#00ffa8] text-black text-sm font-semibold hover:bg-[#00e699] transition"
                >
                  Upload File
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/allowlist"
                  className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-white/15 text-sm font-medium text-white hover:border-[#00ffa8]/60 hover:text-[#00ffa8] transition"
                >
                  Manage Allow List
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Working;
