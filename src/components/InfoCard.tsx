'use client'

import Image from "next/image";

interface InfoCardProps {
  text: string;
  image: string;
  classNameImg?: string;
  reverse?: boolean;
}

export default function InfoCard({
                                   text,
                                   image,
                                   classNameImg,
                                   reverse = false,
                                 }: InfoCardProps) {
  return (
      <div
          className={`mx-auto flex flex-col-reverse justify-center items-center lg:flex-row gap-5 sm:gap-[86px] xl:gap-[100px] ${
              reverse ? "lg:flex-row-reverse" : ""
          }`}
      >
        {/* Card */}
        <div className="relative max-md:px-10">
          <div
              className={`card-effect px-5 ssm:px-6 sm:px-8 md:px-12 py-6 max-w-[309px] sm:max-w-[556px] ${
                  reverse ? "reverse" : ""
              }`}
          >
            <div className="absolute top-0 left-0 flex items-center w-full px-5 py-1.5 max-h-[22px] bg-[#B2E1FF] rounded-tl-[20px] rounded-tr-[20px] gap-2">
              {[1, 2, 3].map((item) => (
                  <Image
                      key={item}
                      src="/pet-leg.svg"
                      alt="pet leg"
                      width={12}
                      height={12}
                  />
              ))}
            </div>

            <p className="mt-5 font-normal leading-[140%] text-black ssm:text-lg sm:text-2xl md:pl-3 md:border-l-[3px] md:border-[#B2E1FF]">
              {text}
            </p>
          </div>
        </div>

        {/* Illustration */}
        <div className="flex-shrink-0">
          <div className="relative max-w-[399px]">
            <Image
                src={image}
                alt="illustration"
                width={1000}
                height={1000}
                className={`w-auto ${classNameImg || ""}`}
            />
          </div>
        </div>
      </div>
  );
}
