
'use client'
import { NAV_ITEMS } from "@/constants/index";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full border-b gradient-bottom-border  bg-white">
            <div className="flex mx-auto max-w-7xl items-center justify-between px-4 max-h-[105px] py-5">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/">

               <Image src={'/images/logo.svg'} alt="TDOG" width={158} height={100} className="max-w-[158px] h-auto" />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden gap-10 md:flex">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-normal text-black hover:text-[#1477B5] transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <Link
                    href="/"
                    className="hidden md:inline-block rounded-full border max-h-[48px] max-w-[147px] border-primary bg-white px-3.5 py-3  text-[16px] font-normal text-black shadow-primary transition "
                >
                    BUY $TDOG
                </Link>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <nav className="md:hidden border-t border-[#B2E1FF] bg-white px-4 py-3">
                    <ul className="flex flex-col gap-4">
                        {NAV_ITEMS.map((item : any) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="block text-sm font-medium text-black hover:text-[#1477B5] transition-colors"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link href="/"
                                className="block rounded-full border border-[#B2E1FF] bg-white px-5 py-2 text-center text-sm font-medium text-black shadow-[0px_0px_14px_0px_#56B6F2B2] hover:bg-[#B2E1FF] hover:text-white transition"
>
                                BUY TDOG
                            </Link>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
