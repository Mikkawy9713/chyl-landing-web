"use client";

import ChylLogo from "@/components/ChylLogo";

export default function Footer() {
  const links = {
    Product: [
      "How It Works",
      "For Trainees",
      "For Coaches",
      "Pricing",
      "App Download",
    ],
    Company: ["About CHYL", "Blog", "Careers", "Press Kit"],
    Support: [
      "Help Center",
      "Contact Us",
      "Privacy Policy",
      "Terms of Service",
    ],
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#080a0f]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <ChylLogo className="w-9 h-9" />
              <span className="text-xl font-bold tracking-widest text-white">
                CHYL
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs mb-6">
              The premium fitness platform that connects certified coaches with
              dedicated trainees. Your transformation starts here.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {["Instagram", "Twitter", "TikTok", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-zinc-500 hover:text-white hover:border-orange-500/30 transition-all text-xs font-semibold"
                  aria-label={social}
                >
                  {social.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm tracking-wide mb-4">
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-zinc-500 text-sm hover:text-zinc-200 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-600 text-sm">
            © 2026 CHYL. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-zinc-600 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
