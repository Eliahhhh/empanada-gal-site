import Image from "next/image";

const THIS_WEEK = [
  { day: "Saturday", place: "[Market name — pull from live calendar]" },
  { day: "Sunday", place: "[Market name — pull from live calendar]" },
];

export default function FindUs() {
  return (
    <section id="findus" className="paper-texture bg-paper py-[92px]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 sm:px-7 lg:grid-cols-2">
        <div>
          <div className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-teal-deep">
            Farmers Markets
          </div>
          <h2 className="font-heading mt-1 text-[28px] font-extrabold sm:text-[38px]">
            Find us this week
          </h2>
          <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[18px] border-[1.5px] border-line">
            <Image
              src="/farmer.jpg"
              alt="The Empanada Gal stall at a Metro Vancouver farmers market"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mb-6 mt-5 max-w-[44ch] text-base leading-[1.6] text-ink-soft">
            We sell fresh, hot empanadas straight from the stand at markets
            around Metro Vancouver — the schedule changes with the season.
          </p>
          <a href="#schedule" className="btn btn-teal">
            See full market calendar →
          </a>
        </div>

        <div
          id="schedule"
          className="scroll-mt-24 rounded-[18px] border-[1.5px] border-line bg-paper-2 p-[26px]"
        >
          <div className="mb-[18px] flex items-center justify-between">
            <h4 className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink-soft">
              This Week
            </h4>
            <span className="font-mono text-xs text-ink-soft">
              Updated weekly
            </span>
          </div>
          {THIS_WEEK.map((row) => (
            <div
              key={row.day}
              className="flex justify-between border-b border-dashed border-line py-3 text-[14.5px] last:border-b-0"
            >
              <span className="font-semibold">{row.day}</span>
              <span className="text-right text-ink-soft">{row.place}</span>
            </div>
          ))}
          <p className="mt-3.5 text-[12.5px] italic text-ink-soft">
            Real market days/locations to be pulled from Empanada Gal&rsquo;s
            calendar before launch
            <span className="ml-2 inline-block rounded-md bg-chili/10 px-[9px] py-[3px] font-mono text-[11px] align-middle text-chili">
              TODO
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
