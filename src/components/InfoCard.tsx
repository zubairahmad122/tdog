// components/InfoCard.tsx
import Image from "next/image";

interface InfoCardProps {
  text: string;
  image: string;
  imgSize: number;
  reverse?: boolean;
}

export default function InfoCard({
  text,
  image,
  imgSize,
  reverse = false,
}: InfoCardProps) {
  return (
    <div
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-[153px] py-[20px] flex flex-col justify-between lg:flex-row items-center gap-10 ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      {/* Card */}
      <div className="relative">
        <div
          className={`card-effect px-12 py-6 max-w-[540px] ${
            reverse ? "reverse" : ""
          }`}
        >
          {/* Top bar with paw icons */}
          <div className="absolute top-0 left-0 px-5 py-1.5 max-h-[22px] flex items-center bg-[#B2E1FF] w-full rounded-tl-[20px] rounded-tr-[20px] gap-2">
            {[1, 2, 3].map((item: number) => (
              <Image
                key={item}
                src="/pet-leg.svg"
                alt="pet leg"
                width={12}
                height={12}
              />
            ))}
          </div>

          <p className="text-2xl border-l-[3px] border-[#B2E1FF] pl-3 font-normal mt-5 text-black leading-[140%]">
            {text}
          </p>
        </div>
      </div>

      {/* Illustration */}
      <div className="flex-shrink-0">
        <Image
          src={image}
          alt="illustration"
          width={imgSize}
          height={200}
          className={`max-w-${imgSize} h-auto`}
        />
      </div>
    </div>
  );
}
