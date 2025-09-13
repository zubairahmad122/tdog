// components/Footer.tsx
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#1E262B] text-white px-3 sm:px-6 lg:px-8 pb-3 pt-10 overflow-hidden">
            <div className="max-w-[920px] mx-auto flex flex-row items-center justify-between gap-8">

                {/* Left logo + socials */}
                <div className="flex flex-col items-center md:items-start gap-3">
                    {/* Logo */}
                    <div className="">
                        <Image
                            src="/images/logo-white.svg"
                            alt="TDOG Logo"
                            width={145}
                            height={145}
                            className="w-full max-w-[145px]"
                        />

                    </div>

                    {/* Socials */}
                    <div className="flex flex-col items-start gap-2">
                        <Link href="https://t.me/yourchannel" target="_blank" className="flex items-center justify-center gap-5  sm:-translate-x-2.5">
                            <Image src="/icons/telegram.svg" alt="Twitter" width={48} height={48} className="w-full max-w-[70px]" />
                            <p className="text-white text-sm font-normal">Telegram</p>
                        </Link>
                        <Link href="http://x.com/tethedog" target="_blank" className="flex items-center justify-center gap-5 sm:-translate-x-2.5">
                            <Image src="/icons/x.svg" alt="Twitter" width={48} height={48} className="w-full max-w-[70px] " />
                            <p className="text-white text-sm font-normal">Twitter</p>
                        </Link>
                    </div>
                </div>

                {/* Right nav links */}
                <ul className="flex flex-col text-white gap-8 text-sm items-end font-light">
                    <li><Link href="/#home">Home</Link></li>
                    <li><Link href="/#about">About us</Link></li>
                    <li><Link href="/#roadmap">Roadmap</Link></li>
                    <li><Link href="/#contact">Contact us</Link></li>
                </ul>
            </div>

            {/* Bottom line */}
            <div className="mt-10 text-center text-xs text-[#FFFFFF80]">
                © All Rights Reserved. TetheDOG, 2025
            </div>
        </footer>
    );
}
