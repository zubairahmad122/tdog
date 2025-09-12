// components/FeatureCard.tsx
import Image from "next/image";
import  {PropsWithChildren} from "react";

interface FeatureCardProps {
    title: string;
    ideal?: boolean;
}

export function FeatureCard({ title, ideal = false, children }: PropsWithChildren<FeatureCardProps>) {
    {
        return (
            <div
                className="relative bg-white border border-primary flex flex-col items-center justify-center rounded-[20px] shadow-sm overflow-hidden">
                {/* Top bar with paw icons */}
                <div
                    className="absolute top-0 left-0 px-4 py-1.5 flex items-center bg-[#B2E1FF] w-full rounded-t-[20px] gap-2">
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

                {/* Card content */}
                <div className="pt-10 flex flex-col   items-center text-center px-4">
                    <h3 className="text-lg font-normal text-black">{title}</h3>
                    <div>{children}</div>
                </div>
            </div>
        );
    }
}