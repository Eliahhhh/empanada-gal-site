const SAUCES = [
  {
    name: "Mango Chili",
    description:
      "Sweet, tangy mango blended with just enough heat to keep you dipping.",
    price: "$18.00 / 8oz",
    color: "#F5A623",
    url: "https://empanadagal.com/product/mango-sauce/",
  },
  {
    name: "Jalapeño Cilantro",
    description:
      "Bright, smooth, and spicy — the one regulars ask us to bottle bigger.",
    price: "$18.00 / 8oz",
    color: "#7FB236",
    url: "https://empanadagal.com/product/jalapeno-sauce/",
  },
];

export default function Sauces() {
  return (
    <section id="sauces" className="bg-teal py-20 text-[#FFF9F2] sm:py-[92px]">
      <div className="mx-auto max-w-[1180px] px-6 sm:px-7">
        <div className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#CFEEF0]">
          Fan favorites
        </div>
        <h2 className="font-heading mt-2 text-[28px] font-extrabold text-[#FFF9F2] sm:text-[38px]">
          The sauces people come back for
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-[22px] sm:grid-cols-2">
          {SAUCES.map((sauce) => (
            <div
              key={sauce.name}
              className="flex items-center gap-5 rounded-[20px] border-[1.5px] border-[#FFF9F2]/25 bg-[#FFF9F2]/8 p-7"
            >
              <svg viewBox="0 0 64 78" className="h-[78px] w-16 shrink-0">
                <rect
                  x="10"
                  y="20"
                  width="44"
                  height="52"
                  rx="10"
                  fill={sauce.color}
                  stroke="#FFF9F2"
                  strokeWidth="2"
                />
                <rect x="18" y="8" width="28" height="16" rx="4" fill="#FFF9F2" />
              </svg>
              <div>
                <h3 className="font-heading text-xl font-bold">{sauce.name}</h3>
                <p className="mb-2.5 mt-1.5 text-sm leading-[1.5] text-[#DCEFEF]">
                  {sauce.description}
                </p>
                <div className="flex items-center gap-3">
                  <div className="font-mono font-semibold">{sauce.price}</div>
                  <a
                    href={sauce.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-marigold px-3.5! py-1.5! text-[12px]!"
                  >
                    Order →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
