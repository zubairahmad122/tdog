import Image from "next/image";
import { PropsWithChildren } from "react";

interface FeatureCardProps {
    title: string;
    classNameOnText?: string;
}

export function FeatureCard2({
                                 title,
                                 children,
                                 classNameOnText,
                             }: PropsWithChildren<FeatureCardProps>) {
    return (
        <div className="relative flex flex-col items-center justify-center flex-1 min-w-[310px] bg-white border border-primary rounded-[20px] shadow-sm overflow-hidden">
            <div className="absolute top-0 left-0 flex items-center w-full px-4 py-1.5 bg-[#B2E1FF] rounded-t-[20px] gap-2">
                {[1, 2, 3].map((item) => (
                    <Image
                        key={item}
                        src="/pet-leg.svg"
                        alt="pet icon"
                        width={12}
                        height={12}
                    />
                ))}
            </div>

            <div className="flex flex-col items-center h-full px-0 pt-10 text-center">
                <h3 className={`text-lg font-normal text-black ${classNameOnText || ""}`}>
                    {title}
                </h3>
                <div className="h-full">{children}</div>
            </div>
        </div>
    );
}
