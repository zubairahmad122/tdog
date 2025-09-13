// components/Footer.tsx
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#0B0B0B] text-white px-3 sm:px-6 lg:px-8 pb-3 pt-10">
            <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-8">

                {/* Left logo + socials */}
                <div className="flex flex-col items-center md:items-start gap-4">
                    {/* Logo */}
                    <div className="">
                        <Image
                            src="/images/logo-white.svg"
                            alt="TDOG Logo"
                            width={145}
                            height={145}
                        />

                    </div>

                    {/* Socials */}
                    <div className="flex flex-col items-start gap-5">
                        <Link href="https://t.me/yourchannel" className="flex items-center justify-center gap-5">
                            <Image src="/icons/telegram.svg" alt="Twitter" width={48} height={48} />
                            <p className="text-white text-sm font-normal">Telegram</p>
                        </Link>
                        <Link href="https://twitter.com/yourprofile" className="flex items-center justify-center gap-5">
                            <Image src="/icons/x.svg" alt="Twitter" width={48} height={48} />
                            <p className="text-white text-sm font-normal">Twitter</p>
                        </Link>
                    </div>
                </div>

                {/* Right nav links */}
                <ul className="flex flex-col text-white gap-8 text-sm font-light">
                    <li><Link href="/home">Home</Link></li>
                    <li><Link href="/about">About us</Link></li>
                    <li><Link href="/roadmap">Roadmap</Link></li>
                    <li><Link href="/contact">Contact us</Link></li>
                </ul>
            </div>

            {/* Bottom line */}
            <div className="mt-10 text-center text-xs text-[#FFFFFF80]">
                © All Rights Reserved. TetheDOG, 2025
            </div>
        </footer>
    );
}
