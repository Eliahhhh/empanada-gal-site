"use client";

import { useState } from "react";
import Image from "next/image";
import { SHOP_URL } from "@/app/lib/constants";

const FULL_MENU = [
  {
    category: "Boxes",
    items: [
      {
        name: "Fresh Empanada Box",
        desc: "Single flavor of your choice + sauce of your choice.",
        price: "$22.00",
        url: SHOP_URL,
      },
      {
        name: "Empanada Box (Small)",
        desc: "10 empanadas, up to 2 flavors + 8oz sauce.",
        price: "$60.00",
        url: "https://empanadagal.com/product/empanada-box-small/",
      },
      {
        name: "Empanada Box (Large)",
        desc: "20 empanadas, up to 5 flavors + 2× 8oz sauce.",
        price: "$120.00",
        url: "https://empanadagal.com/product/empanada-box-large/",
      },
    ],
  },
  {
    category: "Frozen Empanadas",
    note: "5 pieces",
    items: [
      { name: "Beef", price: "$28.00", url: "https://empanadagal.com/product/beef-empanada/" },
      {
        name: "Chicken",
        price: "$28.00",
        url: "https://empanadagal.com/product/chicken-empanada/",
      },
      {
        name: "Spicy Chicken",
        price: "$28.00",
        url: "https://empanadagal.com/product/spicy-chicken-empanadas/",
      },
      {
        name: "Pastor",
        desc: "Pork, pineapple & cheese.",
        price: "$28.00",
        url: "https://empanadagal.com/product/pastor-empanadas/",
      },
      {
        name: "Veggie & Feta",
        price: "$28.00",
        url: "https://empanadagal.com/product/vegetarian-empanada/",
      },
      {
        name: "Rainbow Veggie (Vegan)",
        price: "$28.00",
        url: "https://empanadagal.com/product/rainbow-veggie-empanadas-vegan/",
      },
      {
        name: "Mixed Veggies (Vegan)",
        price: "$28.00",
        url: "https://empanadagal.com/product/mixed-veggies-vegan/",
      },
    ],
  },
  {
    category: "Tamales",
    note: "frozen, 4 pieces",
    items: [
      {
        name: "Corn Tamales",
        desc: "Chicken or veggie.",
        price: "$36.00",
        url: "https://empanadagal.com/product/corn-tamales/",
      },
      {
        name: "Potato Tamales",
        desc: "Chicken or veggie.",
        price: "$38.00",
        url: "https://empanadagal.com/product/potato-tamales/",
      },
    ],
  },
];

const SAUCE_ITEMS = [
  {
    name: "Mango Chili",
    desc: "Sweet, tangy mango blended with just enough heat to keep you dipping.",
    price: "$18.00 / 8oz",
    url: "https://empanadagal.com/product/mango-sauce/",
  },
  {
    name: "Jalapeño Cilantro",
    desc: "Bright, smooth, and spicy — the one regulars ask us to bottle bigger.",
    price: "$18.00 / 8oz",
    url: "https://empanadagal.com/product/jalapeno-sauce/",
  },
];

const MENU_CARDS = [
  {
    name: "Empanada Boxes",
    description:
      "Mix and match flavors — perfect for sharing or stocking the freezer.",
    from: "$22",
    image: "/large.jpg",
    items: FULL_MENU[0].items,
  },
  {
    name: "Frozen Empanadas",
    description:
      "Beef, chicken, pastor, veggie & feta, spicy chicken, rainbow veggie, vegan.",
    from: "$28",
    image: "/box.jpg",
    items: FULL_MENU[1].items,
  },
  {
    name: "Tamales",
    description:
      "Corn or potato, chicken or veggie — steamed and frozen, 4 per pack.",
    from: "$36",
    image: "/tamale.jpg",
    items: FULL_MENU[2].items,
  },
  {
    name: "Signature Sauces",
    description: "Jalapeño cilantro and mango chili — the ones people order for.",
    from: "$18",
    image: "/sauce.png",
    items: SAUCE_ITEMS,
  },
];

export default function Menu() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <section id="menu" className="paper-texture bg-paper py-[92px] sm:py-[110px]">
      <div className="mx-auto max-w-[1180px] px-6 sm:px-7">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-teal-deep">
              The Menu
            </div>
            <h2 className="font-heading mt-1 text-[28px] font-extrabold sm:text-[40px]">
              Pick your flavor
            </h2>
          </div>
          <a href="#full-menu" className="btn btn-teal">
            See full menu →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_CARDS.map(({ name, description, from, image, items }) => {
            const isOpen = openCard === name;
            const panelId = `${name.toLowerCase().replace(/\s+/g, "-")}-panel`;
            return (
              <div
                key={name}
                className="group relative w-full rounded-[20px] border-[1.5px] border-line bg-paper-2 p-7 text-left transition-transform hover:-translate-y-1 hover:shadow-[0_16px_30px_-14px_rgba(43,31,26,0.22)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenCard(isOpen ? null : name)}
                  className="w-full text-left"
                >
                  <div className="relative mb-5 aspect-square w-full overflow-hidden rounded-[14px] border-[1.5px] border-line">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <h3 className="font-heading text-[19px] font-bold">{name}</h3>
                  <p className="mb-5 mt-2 min-h-[40px] text-[13.5px] leading-[1.5] text-ink-soft">
                    {description}
                  </p>
                  <div className="flex items-center justify-between border-t border-dashed border-line pt-4">
                    <span className="font-mono text-[13px] text-ink-soft">
                      From <b className="text-[16px] text-ink">{from}</b>
                    </span>
                    <span
                      className={`flex h-[30px] w-[30px] items-center justify-center rounded-full bg-paper text-[15px] transition-all duration-200 group-hover:bg-marigold ${isOpen ? "rotate-90 bg-marigold" : ""}`}
                    >
                      →
                    </span>
                  </div>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-4 space-y-2.5 border-t border-dashed border-line pt-4">
                      {items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between gap-3 text-[13px]"
                        >
                          <span>
                            <span className="font-semibold text-ink">{item.name}</span>
                            {item.desc && (
                              <span className="ml-1.5 text-ink-soft">— {item.desc}</span>
                            )}
                          </span>
                          <span className="flex shrink-0 items-center gap-2.5">
                            <span className="font-mono whitespace-nowrap font-semibold text-ink">
                              {item.price}
                            </span>
                            {item.url && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center rounded-full bg-teal px-2.5 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap text-paper-2 transition-transform hover:-translate-y-0.5 hover:scale-105"
                              >
                                Order →
                              </a>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div id="full-menu" className="mt-14 scroll-mt-24">
          {FULL_MENU.map((cat) => (
            <div key={cat.category} className="mb-9">
              <div className="mb-4 flex items-center gap-3.5">
                <h3 className="font-heading text-xl font-bold">
                  {cat.category}
                  {cat.note && (
                    <span className="ml-2 text-sm font-normal text-ink-soft">
                      — {cat.note}
                    </span>
                  )}
                </h3>
                <div className="h-px flex-1 bg-line" />
              </div>
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-5 border-b border-line py-3"
                >
                  <div>
                    <div className="text-[15.5px] font-semibold">{item.name}</div>
                    {item.desc && (
                      <div className="mt-0.5 max-w-[52ch] text-[13px] text-ink-soft">
                        {item.desc}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-3.5">
                    <div className="font-mono whitespace-nowrap text-[15px] font-semibold">
                      {item.price}
                    </div>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-teal px-4! py-2! text-[12.5px]!"
                      >
                        Order →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
