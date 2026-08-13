"use client";

import { useState, type FormEvent } from "react";
import Modal from "@/app/components/Modal";
import { EMAIL } from "@/app/lib/constants";

export default function Catering() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const close = () => {
    setOpen(false);
    setSent(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Event date: ${data.get("eventDate")}`,
      `Estimated guest count: ${data.get("guestCount")}`,
      "",
      "Message:",
      `${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Catering Request")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="catering" className="bg-ink py-20 text-center text-paper-2 sm:py-[92px]">
      <div className="mx-auto max-w-[1180px] px-6 sm:px-7">
        <div className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#D8C9BC]">
          For your next event
        </div>
        <h2 className="font-heading mx-auto mt-4 max-w-[18ch] text-[30px] font-extrabold sm:text-[46px]">
          Empanadas by the tray, for any occasion.
        </h2>
        <p className="mx-auto mb-[30px] mt-4 max-w-[46ch] text-base leading-[1.6] text-[#D8C9BC]">
          Office lunches, parties, weddings — we&rsquo;ll build a custom box
          for your group.
        </p>
        <button type="button" onClick={() => setOpen(true)} className="btn btn-marigold">
          Request Catering →
        </button>
      </div>

      <Modal open={open} onClose={close} titleId="catering-title">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="catering-title" className="font-heading text-xl font-bold">
              Request Catering
            </h3>
            <p className="mt-1 text-[13.5px] text-ink-soft">
              Tell us about your event and we&rsquo;ll get back to you.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper hover:text-ink"
          >
            ✕
          </button>
        </div>

        {sent ? (
          <div>
            <p className="text-[14.5px] leading-[1.6] text-ink-soft">
              Your email app should now be open with your request filled in —
              just hit send! If nothing opened, email us directly at{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-chili">
                {EMAIL}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={close}
              className="btn btn-marigold mt-5 w-full justify-center"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <label className="text-[13px] font-semibold text-ink">
              Name
              <input
                name="name"
                type="text"
                required
                className="mt-1 w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
              />
            </label>
            <label className="text-[13px] font-semibold text-ink">
              Email
              <input
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
              />
            </label>
            <label className="text-[13px] font-semibold text-ink">
              Phone
              <input
                name="phone"
                type="tel"
                className="mt-1 w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-[13px] font-semibold text-ink">
                Event date
                <input
                  name="eventDate"
                  type="date"
                  className="mt-1 w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
                />
              </label>
              <label className="text-[13px] font-semibold text-ink">
                Guest count
                <input
                  name="guestCount"
                  type="number"
                  min="1"
                  className="mt-1 w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
                />
              </label>
            </div>
            <label className="text-[13px] font-semibold text-ink">
              Message
              <textarea
                name="message"
                rows={3}
                className="mt-1 w-full resize-none rounded-[10px] border-[1.5px] border-line bg-paper px-3 py-2 text-[14px] text-ink outline-none focus:border-chili"
              />
            </label>
            <button type="submit" className="btn btn-marigold mt-1.5 w-full justify-center">
              Send Request →
            </button>
            <p className="text-center text-[11.5px] text-ink-soft">
              This opens your email app with the details filled in.
            </p>
          </form>
        )}
      </Modal>
    </section>
  );
}
