import Image from "next/image";

interface StepCardProps {
    title: string;
    date: string;
    list: string[];
}

export function StepCard({ title, date, list }: StepCardProps) {
    return (
        <div className="relative flex flex-col items-center justify-center w-full bg-white border border-primary rounded-[20px] shadow-sm overflow-hidden">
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

            <div className="flex flex-col items-center w-full h-full px-3 pt-10 pb-5 text-center">
                <h3 className="text-lg font-normal text-black">{title}</h3>
                <p className="mt-2 mb-2 text-xs font-light text-[#777777]">{date}</p>

                <ul className="px-4 text-left list-disc space-y-3 text-[14px] font-light text-black">
                    {list.map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
