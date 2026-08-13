import {
  ADDRESS,
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  UBER_EATS_URL,
} from "@/app/lib/constants";

export default function Footer() {
  return (
    <footer className="paper-texture bg-paper-2 pb-10 pt-20">
      <div className="mx-auto max-w-[1180px] px-6 sm:px-7">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-9 sm:grid-cols-3 sm:gap-10">
          <div>
            <div className="font-heading mb-3.5 flex items-center gap-1 text-xl font-extrabold">
              Empanada<span className="text-chili">.</span>Gal
            </div>
            <p className="max-w-[32ch] text-[14.5px] leading-[1.7] text-ink-soft">
              Handmade Guatemalan empanadas, tamales &amp; sauces — based in
              New Westminster, BC.
            </p>
          </div>
          <div>
            <h4 className="font-mono mb-3.5 text-xs uppercase tracking-[0.07em] text-ink-soft">
              Visit / Contact
            </h4>
            <p className="text-[14.5px] leading-[1.9]">{ADDRESS}</p>
            <a
              href={PHONE_HREF}
              className="block text-[14.5px] leading-[1.9] transition-colors hover:text-chili"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="block text-[14.5px] leading-[1.9] transition-colors hover:text-chili"
            >
              {EMAIL}
            </a>
          </div>
          <div>
            <h4 className="font-mono mb-3.5 text-xs uppercase tracking-[0.07em] text-ink-soft">
              Follow
            </h4>
            <a
              href={INSTAGRAM_URL}
              className="block text-[14.5px] leading-[1.9] transition-colors hover:text-chili"
            >
              Instagram — @empanadagal
            </a>
            <a
              href={FACEBOOK_URL}
              className="block text-[14.5px] leading-[1.9] transition-colors hover:text-chili"
            >
              Facebook — Empanada Gal
            </a>
            <a
              href={UBER_EATS_URL}
              className="block text-[14.5px] leading-[1.9] transition-colors hover:text-chili"
            >
              Order on Uber Eats
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-[22px] text-[13px] text-ink-soft">
          <span>© {new Date().getFullYear()} Empanada Gal. All rights reserved.</span>
          <span>Site by Dynamic Labs</span>
        </div>
      </div>
    </footer>
  );
}
