import Image from "next/image";
import InfoCard from "@/components/InfoCard";
import WhyTdog from "@/components/WhyTdog";
import IdealTool from "@/components/IdealTool";
import RoadMap from "@/components/RoadMap";
import DoggySection from "@/components/DoggySection";

export default function Home() {
  return (
      <>
        <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover bg-center flex items-center justify-center px-[22px]">
          <div className="max-w-7xl mx-auto pt-[35px] xl:pt-[95px] pb-[20px] sm:pb-[30px] xl:pb-[50px]">
            <div className="flex items-center max-lgg:flex-col justify-center gap-2.5 xl:gap-11">
              <div className="w-full max-w-[480px]">
                <Image
                    src="/images/home/monet1.png"
                    alt="Home"
                    width={480}
                    height={400}
                    className="w-full aspect-square"
                />
              </div>
              <div className="flex-1 max-xl:max-w-[628px] flex items-center justify-center flex-col text-center w-fit">
                <h1 className="text-gradient !leading-[1.1] text-6xl sm:text-7xl md:text-[110px] xl:text-[130px] font-normal">
                  TetheDog
                </h1>
                <h5 className="text-black text-xl sm:text-4xl leading-[120%] font-normal mt-6 xl:mt-2.5 pb-4 xl:pb-6">
                  A Smart Hybrid of Token, Yield and Dollar Peg Economy
                </h5>
                <div className="rounded-full border max-sm:w-full border-primary max-h-12 flex items-center justify-center bg-white px-3 sm:px-10 py-4 text-[16px] font-normal text-black shadow-primary transition">
                  OFFICIAL LISTING $TDOG SOON
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="scroll-mt-10 bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover px-4 lg:px-8 xl:px-4 py-[20px] sm:py-[30px] xl:py-[50px] bg-center">
          <h2 className="text-black text-center text-[32px] font-medium leading-[120%]">
            Stability. Yield. Exclusive.
          </h2>
          <div className="w-full max-w-7xl flex flex-col gap-5 mt-5 mx-auto">
            <InfoCard
                text="TetheDOG (TDOG) is an innovative token on the Binance Smart Chain that merges USD peg, fixed income, and a growing reward system."
                image="/images/home/dog.png"
                classNameImg="max-sm:max-w-[229px]"
            />
            <InfoCard
                text="Over time, the token “unlocks yield”, opening the way for passive income and exclusive earning programs."
                image="/images/home/laptop.png"
                reverse
                classNameImg="max-sm:max-w-[286px]"
            />
          </div>
        </section>

        <WhyTdog />
        <IdealTool />
        <RoadMap />

        <div className="flex items-center justify-center w-full py-[20px] sm:py-[30px] xl:py-[50px]">
          <section className="w-full bg-section px-[16px] sm:px-8 xl:px-0 py-[40px] sm:py-[30px] xl:py-[50px]">
            <div className="max-w-7xl mx-auto w-full">
              <div className="bg-card max-w-[860px] xl:max-w-[938px] w-full mx-auto shadow-card rounded-[20px] py-5 px-3 sm:px-10">
                <h2 className="text-black text-center sm:px-4 text-[26px] smm:text-[32px] max-sm:tracking-tighter font-medium leading-[120%] mb-4 sm:mb-0 xl:mb-5">
                  Unique features of TDOG
                </h2>

                <div className="flex max-md:flex-col max-md:items-center justify-center gap-2 lg:gap-0 xl:gap-[60px]">
                  <div>
                    <Image
                        src="/images/home/diamond.png"
                        alt="diamond"
                        width={400}
                        height={300}
                        className="max-w-[380px] sm:max-w-[400px] object-cover h-auto"
                    />
                  </div>

                  <div className="flex flex-col items-start max-sm:mt-5 gap-3 justify-center">
                    <div className="flex items-center gap-3">
                      <div className="min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center">
                        <p className="text-gradient">1</p>
                      </div>
                      <p className="font-light text-black">
                        Value fixed from one US dollar
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center">
                        <p className="text-gradient">2</p>
                      </div>
                      <p className="font-light text-black">
                        VYield ecosystem – exclusive reward pools for holders
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center">
                        <p className="text-gradient">1</p>
                      </div>
                      <p className="font-light text-black">
                        BSC benefits – fast speed, low fees
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <DoggySection />
      </>
  );
}
