// components/StepCard.tsx
import Image from "next/image";

interface StepCardProps {
    title: string;
    date: string;
    list: string[];
}

export function StepCard({ title, date, list }: StepCardProps) {
    return (
        <div className="relative bg-white border w-full border-primary flex flex-col items-center justify-center rounded-[20px] shadow-sm overflow-hidden">
            {/* Top bar with paw icons */}
            <div className="absolute top-0 left-0 px-4 py-1.5 flex items-center bg-[#B2E1FF] w-full rounded-t-[20px] gap-2">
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
            <div className="pt-10 flex flex-col h-full items-center text-center px-3 pb-5">
                <h3 className="text-lg font-normal text-black">{title}</h3>
                <p className="text-xs font-light  text-[#777777] mt-2 mb-2">{date}</p>

                <ul className="list-disc font-light px-4  text-left space-y-3 text-black text-[14px]">
                    {list.map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
