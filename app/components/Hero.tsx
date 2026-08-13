import Image from "next/image";
import { ORDER_URL } from "@/app/lib/constants";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[78px]">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4a2f22] to-ink">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/35" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1180px] px-6 pb-[92px] sm:px-7">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="font-mono mb-[22px] inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/12 px-3.5 py-[7px] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-paper backdrop-blur-sm">
              <span className="text-chili">●</span>
              New Westminster, BC
            </div>
            <h1 className="font-display max-w-[11ch] text-[40px] font-bold leading-[1.08] text-paper sm:text-[52px] lg:text-[68px]">
              Real Guatemalan flavor, <em className="text-chili not-italic">folded by hand.</em>
            </h1>
            <p className="mt-[22px] max-w-[42ch] text-lg leading-[1.55] text-paper/80">
              Fresh and frozen empanadas, tamales, and our two signature
              sauces — made in small batches and sold across Metro
              Vancouver&rsquo;s farmers markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href={ORDER_URL} className="btn btn-chili">
                Order Now
              </a>
              <a href="#findus" className="btn btn-outline">
                Find Us This Week
              </a>
            </div>
            <div className="font-mono mt-11 flex flex-wrap gap-7">
              <div>
                <div className="text-[26px] font-semibold text-paper">7+</div>
                <div className="mt-0.5 text-xs uppercase tracking-[0.06em] text-paper/70">
                  Empanada flavors
                </div>
              </div>
              <div>
                <div className="text-[26px] font-semibold text-paper">2</div>
                <div className="mt-0.5 text-xs uppercase tracking-[0.06em] text-paper/70">
                  Signature sauces
                </div>
              </div>
              <div>
                <div className="text-[26px] font-semibold text-paper">V/GF</div>
                <div className="mt-0.5 text-xs uppercase tracking-[0.06em] text-paper/70">
                  Vegan &amp; GF options
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex h-[420px] items-center justify-center">
            <div className="relative flex h-[360px] w-[360px] items-center justify-center rounded-full border-[1.5px] border-line bg-paper-2 shadow-[0_30px_60px_-20px_rgba(43,31,26,0.25)]">
              <div className="animate-float relative h-[170px] w-[230px] drop-shadow-[0_14px_18px_rgba(43,31,26,0.18)]">
                <svg viewBox="0 0 230 170" fill="none" className="h-full w-full">
                  <path
                    d="M10 150 C10 80 60 20 130 20 C185 20 220 65 220 110 C220 145 190 160 150 160 C100 160 40 165 10 150 Z"
                    fill="#F5A623"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                  />
                  <path
                    d="M20 148 Q50 130 45 110"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M45 152 Q75 132 70 112"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M72 155 Q100 134 96 114"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M100 157 Q126 136 123 116"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M128 158 Q152 138 150 118"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M154 156 Q176 136 175 116"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M178 152 Q198 132 198 112"
                    stroke="#2B1F1A"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="font-mono absolute -right-3.5 -top-1.5 flex h-[104px] w-[104px] rotate-[9deg] items-center justify-center rounded-full border-2 border-dashed border-ink/35 bg-marigold text-center text-[11px] font-semibold leading-[1.3] text-ink">
                MADE
                <br />
                FRESH
                <br />
                WEEKLY
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="crimp crimp-to-cream" />
    </section>
  );
}
