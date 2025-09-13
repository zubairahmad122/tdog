'use client'
import Image from "next/image";

interface InfoCardProps {
  text: string;
  image: string;
  imgSize: number;     // Desktop size (px)
  reverse?: boolean;
  imgSmSize?: number;  // Mobile size (px)
}

export default function InfoCard({
                                   text,
                                   image,
                                   imgSize,
                                   imgSmSize,
                                   reverse = false,
                                 }: InfoCardProps) {
  return (
      <div
          className={`max-w-7xl mx-auto px-4 sm:px-10 lgg:px-[153px] py-1 sm:py-5 flex flex-col-reverse justify-between lg:flex-row items-center gap-5 sm:gap-10 ${
              reverse ? "lg:flex-row-reverse" : ""
          }`}
      >
        {/* Card */}
        <div className="relative max-md:px-10">
          <div
              className={`card-effect px-5 ssm:px-6 sm:px-8 md:px-12 py-6 max-w-[540px] ${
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

            <p className="ssm:text-lg sm:text-2xl md:border-l-[3px] md:border-[#B2E1FF] md:pl-3 font-normal mt-5 text-black leading-[140%]">
              {text}
            </p>
          </div>
        </div>

        {/* Illustration */}
        <div className="flex-shrink-0">
            <div className="relative max-w-[399px] overflow-hidden]">

          <Image
              src={image}
              alt="illustration"
              width={1000}
              height={1000}
              className={`w-auto`}

          />

        </div>

        </div>
      </div>
  );
}
