import Image from "next/image";
import { FeatureCard } from "./FeatureCard";

export default function WhyTdog() {
  return (
      <section
          id="about"
          className="w-full px-4 sm:px-8 xl:px-0 flex flex-col items-center justify-center"
      >
        <div className="w-full max-w-7xl mx-auto py-[20px] sm:py-[30px] xl:py-[50px]">
          <div className="flex flex-col items-center text-center gap-3 mb-10">
            <h2 className="text-black text-center text-[26px] smm:text-[32px] font-medium leading-[120%]">
              Why is TDOG a breakthrough?
            </h2>
            <p className="text-[16px] font-light leading-[120%]">
              TDOG unites stability, yield, and flexibility, giving the ideal
              solution for:
            </p>
          </div>

          <div className="flex items-stretch gap-5 xl:gap-10 lg:justify-center max-xl:overflow-x-auto scrollbar-hide snap-x snap-mandatory">
            <FeatureCard title="The safest peg to USD">
              <Image
                  src="/images/home/iphone.png"
                  alt="phone illustration"
                  width={280}
                  height={200}
                  className="relative h-full max-w-full object-cover pb-0"
              />
            </FeatureCard>

            <FeatureCard title="Investments and staking income">
              <Image
                  src="/images/home/chart.png"
                  alt="investment chart"
                  width={285}
                  height={200}
                  className="max-w-full pt-10 pb-4"
              />
            </FeatureCard>

            <FeatureCard title="Joining future campaigns">
              <Image
                  src="/images/home/grids4.png"
                  alt="investment chart"
                  width={400}
                  height={200}
                  className="max-w-full pt-10 pb-4"
              />
            </FeatureCard>
          </div>
        </div>
      </section>
  );
}
