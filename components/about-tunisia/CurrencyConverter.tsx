"use client";

import { useState } from "react";
import Image from "next/image";

const USD_TO_TND_RATE = 3.07;

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(1);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const tndAmount = parseFloat((amount * USD_TO_TND_RATE).toFixed(2));

  return (
    <section className="bg-dark h-screen flex justify-center items-center p-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6 text-white">
          <h2 className="text-4xl font-bold">
            Say Hi to the Tunisian Dinar 👋
          </h2>

          <p className="text-lg font-medium">
            The national currency is the Tunisian dinar, denoted by the symbol
            "دينار" or "DT" (ISO code: TND).
          </p>
          <h2 className="text-2xl font-bold">Convert USD to TND</h2>
          <div className="flex items-center justify-between gap-4">
            <div className="relative w-full">
              <div
                className={`bg-transparent border rounded-lg flex items-center overflow-hidden ${
                  isInputFocused
                    ? "border-2 border-primary100"
                    : "border border-[#4E3E5A]"
                }`}
              >
                <input
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) =>
                    setAmount(Number.parseFloat(e.target.value) || 0)
                  }
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  className="w-1/2 py-3 px-5 text-center text-white font-medium bg-transparent outline-none"
                />
                <div className="w-1/2 py-3 px-5 text-center text-white font-medium flex items-center justify-center">
                  USD
                </div>
              </div>
            </div>

            <div className="flex justify-center items-center">
              <span className="text-primary100 font-bold">=</span>
            </div>

            <div className="relative w-full">
              <div className="bg-transparent border border-[#4E3E5A] rounded-lg flex items-center overflow-hidden">
                <input
                  type="number"
                  value={tndAmount}
                  readOnly
                  className="w-1/2 py-3 px-5 text-center text-white font-medium bg-transparent outline-none"
                />
                <div className="w-1/2 py-3 px-5 text-center text-white font-medium flex items-center justify-center">
                  TND
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center max-h-100">
          <Image
            src="/images/tunisian-dinar-pattern.png"
            alt="Tunisian Dinar Pattern"
            width={600}
            height={400}
            className="object-fill"
          />
        </div>
      </div>
    </section>
  );
};

export default CurrencyConverter;
