import Image from "next/image";

export default function Story() {
  return (
    <section className="paper-texture bg-paper-2 py-[92px]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 sm:px-7 lg:grid-cols-2">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border-[1.5px] border-line">
          <Image
            src="/carmen.png"
            alt="Carmen, founder of Empanada Gal"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <div className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-teal-deep">
            Our Story
          </div>
          <h2 className="font-heading mt-1 text-[28px] font-extrabold sm:text-[38px]">
            Meet Carmen
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-[1.6] text-ink-soft">
            Carmen learned to make empanadas at her grandmother&rsquo;s side
            in Guatemala when she was just nine years old. She moved to
            Canada in 2004 and spent years managing kitchens in Vancouver
            restaurants and cafes, honing her craft one shift at a time. In
            2021, she started Empanada Gal, selling her handmade empanadas
            at the New West Farmers Market — and word spread fast enough
            that she opened her own storefront.
          </p>
        </div>
      </div>
    </section>
  );
}
