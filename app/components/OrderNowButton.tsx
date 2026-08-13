"use client";

import { useState } from "react";
import Modal from "@/app/components/Modal";
import { PHONE_DISPLAY, PHONE_HREF, UBER_EATS_URL } from "@/app/lib/constants";

export default function OrderNowButton({
  className,
  onOpen,
}: {
  className?: string;
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
        className={className}
      >
        Order Now
      </button>

      <Modal open={open} onClose={() => setOpen(false)} titleId="order-now-title">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 id="order-now-title" className="font-heading text-xl font-bold">
            How would you like to order?
          </h3>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper hover:text-ink"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <a href={PHONE_HREF} className="btn btn-chili w-full justify-center">
            Call to Order — {PHONE_DISPLAY}
          </a>
          <a
            href={UBER_EATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-teal w-full justify-center"
          >
            Order on Uber Eats
          </a>
        </div>
      </Modal>
    </>
  );
}
