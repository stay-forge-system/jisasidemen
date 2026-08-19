// features/menu/MenuPage.tsx
// Font Fira Sans di-load langsung di file ini — tidak perlu konfigurasi di layout.tsx

"use client"; // Required in Next.js App Router for button interaction (onClick)

import React from "react";
import { Fira_Sans } from "next/font/google";
import JisaLogo1 from "@/shared/icons/jisahijau.svg";

/* ─── Font ───────────────────────────────────────────────────── */
const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fira",
});

/* ─── Data ───────────────────────────────────────────────────── */
const menus = [
  {
    id: "american",
    title: "American",
    items: [
      "Fresh Sliced Fruits",
      "Plain omelette or fried eggs (with grilled tomatoes, bacon and sausages)",
      "Slice toast",
      "Fresh Juice",
      "Black coffee / Tea",
    ],
  },
  {
    id: "continental",
    title: "Continental",
    items: [
      "Fresh Sliced Fruits",
      "French toasted",
      "Banana and Granola Topping",
      "Fresh Juice",
      "Black coffee / Tea",
    ],
  },
  {
    id: "indonesia",
    title: "Indonesia",
    items: [
      "Fresh Sliced Fruits",
      "Fried Rice / Fried noodles (with single fried egg)",
      "Fresh Juice",
      "Black coffee / Tea",
    ],
  },
  {
    id: "healthybowl",
    title: "Healthy Bowl",
    items: [
      "Fresh Sliced Fruits",
      "Smoothie Bowl with Chia Seed Yoghurt",
      "Granola Topping",
      "Fresh Juice",
      "Black coffee / Tea",
    ],
  },
];

/* ─── Divider ────────────────────────────────────────────────── */
function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 my-3">
      <div className="flex-1 h-px bg-[#1a3a2e] opacity-40" />
      {label && (
        <span className="text-[0.58rem] font-semibold tracking-[0.22em] uppercase text-[#1a3a2e]">
          {label}
        </span>
      )}
      <div className="flex-1 h-px bg-[#1a3a2e] opacity-40" />
    </div>
  );
}

/* ─── Menu Column ────────────────────────────────────────────── */
function MenuColumn({
  title,
  items,
  isLast,
}: {
  title: string;
  items: string[];
  isLast: boolean;
}) {
  const handleWhatsappOrder = () => {
    // Mengambil nomor WhatsApp secara aman dari environment variable
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

    if (!phoneNumber) {
      console.error("WhatsApp number is not configured in environment variables.");
      alert("System error: WhatsApp configuration is missing.");
      return;
    }

    const menuDetails = items.map((item) => `- ${item}`).join("\n");
    const message = `Hello Jisa, I would like to order breakfast:\n\n*Name:* [ Fill your name here ]\n*Room Number:* [ Fill room number here ]\n\n*Package: ${title}*\n${menuDetails}\n\nThank you!`;
    const encodedMessage = encodeURIComponent(message);

    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div
      className={[
        "px-4 py-2 flex flex-col justify-between h-full",
        !isLast
          ? "border-b border-[#1a3a2e]/15 pb-6 md:border-b-0 md:border-r md:pb-2"
          : "pb-6 md:pb-2",
      ].join(" ")}
    >
      <div>
        <h2 className="text-[0.85rem] font-bold italic tracking-[0.14em] uppercase text-[#1a3a2e] text-center mb-4 pb-2 relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-px after:bg-[#1a3a2e] after:opacity-40">
          {title}
        </h2>

        <ul className="space-y-2.5 mb-6">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-[0.38rem] w-1 h-1 rounded-full bg-[#1a3a2e] opacity-50 shrink-0" />
              <span className="text-[0.72rem] font-normal leading-[1.55] tracking-[0.02em] text-[#1a3a2e]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Order Button */}
      <button
        onClick={handleWhatsappOrder}
        className="mt-auto w-full py-2.5 px-4 bg-[#1a3a2e] hover:bg-[#122820] text-[#f5f0e8] text-[0.68rem] font-semibold tracking-[0.15em] uppercase transition-all duration-200 rounded-[2px] shadow-sm hover:shadow active:scale-[0.99]"
      >
        Order {title} via WA
      </button>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function MenuPage() {
  return (
    <main
      className={`${firaSans.variable} font-[family-name:var(--font-fira)] min-h-screen bg-[#004030] flex items-center justify-center p-6 sm:p-10`}
    >
      <div
        className="relative w-full max-w-[1200px] bg-[#f5f0e8] shadow-[0_8px_60px_rgba(0,0,0,0.45),0_2px_12px_rgba(0,0,0,0.2)] px-8 py-10 sm:px-14 sm:py-12"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E")`,
        }}
      >
        {/* Inner frame border */}
        <div className="pointer-events-none absolute inset-[10px] border border-[#1a3a2e] opacity-20 rounded-[1px]" />

        {/* ── HEADER ── */}
        <header className="flex justify-center text-center md:text-left">
          <div className="flex flex-col items-center gap-1 order-1 md:order-2">
            <div className="flex flex-col items-center text-center">
              <JisaLogo1 className="w-28 h-28 sm:w-28 md:w-28" />
            </div>
          </div>
        </header>

        {/* ── DIVIDER ── */}
        <Divider label="BREAKFAST ORDER" />

        {/* ── MENU GRID ── */}
        <section
          className="grid grid-cols-1 md:grid-cols-5 border-t border-b border-[#1a3a2e]/30 py-6 my-2 gap-y-2 md:gap-y-0"
          aria-label="Breakfast menus and Add-ons"
        >
          {menus.map((menu, idx) => (
            <MenuColumn
              key={menu.id}
              title={menu.title}
              items={menu.items}
              isLast={false}
            />
          ))}

          {/* ── ADD ON COLUMN ── */}
          <div className="px-4 py-2 flex flex-col justify-between h-full pb-6 md:pb-2">
            <div>
              <h2 className="text-[0.85rem] font-bold italic tracking-[0.14em] uppercase text-[#1a3a2e] text-center mb-4 pb-2 relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-px after:bg-[#1a3a2e] after:opacity-40">
                ADD ON
              </h2>
              <ul className="space-y-2.5 mb-6">
                {[
                  { name: "Large Bintang", price: "45k" },
                  { name: "Small Bintang", price: "35k" },
                  { name: "Aqua Large", price: "20K" },
                  { name: "Aqua Small", price: "10k" },
                  { name: "Coca cola / sprite", price: "20k" },
                ].map((addon, i) => (
                  <li key={i} className="flex justify-between items-start gap-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-[0.38rem] w-1 h-1 rounded-full bg-[#1a3a2e] opacity-50 shrink-0" />
                      <span className="text-[0.72rem] font-normal leading-[1.55] tracking-[0.02em] text-[#1a3a2e]">
                        {addon.name}
                      </span>
                    </div>
                    <span className="text-[0.72rem] font-normal text-[#1a3a2e] shrink-0 mt-[0.05rem]">
                      {addon.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Action Order Button */}
            <button
              onClick={() => {
                const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
                if (!phoneNumber) {
                  alert("System error: WhatsApp configuration is missing.");
                  return;
                }
                const addonList = [
                  "- Large Bintang (45k)",
                  "- Small Bintang (35k)",
                  "- Aqua Large (20K)",
                  "- Aqua Small (10k)",
                  "- Coca cola / sprite (20k)",
                ].join("\n");
                const message = `Hello Jisa, I would like to order Add-on:\n\n*Name:* [ Fill your name here ]\n*Room Number:* [ Fill room number here ]\n\n*I want to order:*\n[ Please specify the item and quantity you want ]\n\n*Available Add-ons:*\n${addonList}\n\nThank you!`;
                const encodedMessage = encodeURIComponent(message);
                window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
              }}
              className="mt-auto w-full py-2.5 px-4 bg-[#1a3a2e] hover:bg-[#122820] text-[#f5f0e8] text-[0.68rem] font-semibold tracking-[0.15em] uppercase transition-all duration-200 rounded-[2px] shadow-sm hover:shadow active:scale-[0.99]"
            >
              Order Add On via WA
            </button>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="mt-6 text-center space-y-4">
          <h3 className="text-[0.82rem] font-bold italic tracking-[0.18em] uppercase text-[#1a3a2e]">
            All Packages Include
          </h3>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              { label: "Fresh Sliced Fruits", sub: "· Daily Fresh" },
              { label: "Fresh Juice", sub: "· Papaya, Watermelon, Pineapple or Ask Our Team for Today’s Selection" },
              { label: "Beverage", sub: "· Black Coffee / Tea" },
            ].map((s) => (
              <span
                key={s.label}
                className="text-[0.68rem] font-semibold tracking-[0.1em] uppercase text-[#1a3a2e]"
              >
                {s.label}{" "}
                <span className="font-normal normal-case tracking-normal opacity-70">
                  {s.sub}
                </span>
              </span>
            ))}
          </div>

          <p className="text-[0.7rem] italic text-[#2d5a47] leading-[1.75] opacity-80 max-w-lg mx-auto">
            Please inform us of any dietary requirements or allergies.<br />
            We are happy to accommodate your needs with care and love.
          </p>
        </footer>
      </div>
    </main>
  );
}