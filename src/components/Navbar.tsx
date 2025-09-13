// components/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { NAV_ITEMS } from "@/constants";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const lenis = useLenis();

    const handleScrollTo = (id?: string) => {
        if (id && lenis) lenis.scrollTo(`#${id}`);
        setIsOpen(false);
    };


    return (
        <header
            className={`w-full border-b gradient-bottom-border transition-colors duration-300 ${
                isOpen ? "bg-white/70 rounded-b-[20px]" : "bg-white"
            }`}
        >
            <div className="flex mx-auto max-w-7xl items-center justify-between px-4 sm:px-[28px] xl:px-0 h-[105px]">
                <a
                    onClick={() => lenis?.scrollTo("top")}
                    className="cursor-pointer flex items-center gap-2"
                >
                    <Image
                        src="/images/logo.svg"
                        alt="TDOG logo"
                        width={158}
                        height={100}
                        className="max-w-[158px] h-auto"
                        priority
                    />
                </a>

                {/* Desktop nav */}
                <nav className="hidden md:flex gap-4 lg:gap-10">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            onClick={() => handleScrollTo(item.id)}
                            className="cursor-pointer text-sm font-normal text-black hover:text-[#1477B5] transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Desktop button */}
                <Link
                    href="/buy-tdog"
                    className="hidden md:inline-block rounded-full border max-h-[48px] max-w-[147px] border-primary bg-white px-3.5 py-3 text-[16px] font-normal text-black shadow-primary transition"
                >
                    BUY $TDOG
                </Link>

                {/* Mobile toggle */}
                <button
                    className="relative md:hidden flex items-center justify-center w-10 h-10"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
          <span
              className={`absolute transition-all duration-300 ${
                  isOpen
                      ? "opacity-0 rotate-90 scale-75"
                      : "opacity-100 scale-100"
              }`}
          >
            <Menu size={26} />
          </span>
                    <span
                        className={`absolute transition-all duration-300 ${
                            isOpen
                                ? "opacity-100 rotate-0 scale-100"
                                : "opacity-0 -rotate-90 scale-75"
                        }`}
                    >
            <X size={26} />
          </span>
                </button>
            </div>

            {/* Mobile nav */}
            <div
                className={`fixed top-[105px] left-0 right-0 z-50 md:hidden transition-all duration-500 ${
                    isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-5 pointer-events-none"
                }`}
            >
                <nav className="border-t gradient-bottom-border bg-white/70 backdrop-blur-xl px-4 py-6 shadow-lg rounded-b-[20px]">
                    <ul className="flex flex-col items-center justify-center gap-8">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.id}>
                                <a
                                    onClick={() => handleScrollTo(item.id)}
                                    className="block text-base font-medium text-black hover:text-[#1477B5] transition-colors cursor-pointer"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/buy-tdog"
                                className="block rounded-full max-w-[147px] border border-[#B2E1FF] bg-white px-5 py-2 text-center text-sm font-medium text-black shadow-[0px_0px_14px_0px_#56B6F2B2] hover:bg-[#B2E1FF] hover:text-white transition"
                            >
                                BUY TDOG
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
