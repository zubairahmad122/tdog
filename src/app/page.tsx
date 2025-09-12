import Image from "next/image";
import InfoCard from "@/components/InfoCard";
import WhyTdog from "@/components/WhyTdog";
// import IdealTool from "@/components/IdealTool";

export default function Home() {
  return (
    <>
      <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover bg-center  min-h-[629px] ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-[95px] lg:px-8">
          <div className="flex items-center justify-center gap-11 ">
            <div>
              <Image
                src="/images/home/monet1.png"
                alt={"Home"}
                width={480}
                height={400}
                className="max-w-[480px] h-auto"
              />
            </div>
            <div className="flex-1 flex items-center justify-center flex-col text-center">
              <h1 className="text-gradient text-[130px]  font-normal">
                TetheDog{" "}
              </h1>
              <h5 className="text-black text-4xl leading-[120%] font-normal my-6 ">
                A Smart Hybrid of Token, Yield and Dollar Peg Economy
              </h5>
              <div className="hidden md:inline-block rounded-full border  border-primary bg-white px-10 py-4  text-[16px] font-normal text-black shadow-primary transition">
                OFFICIAL LISTING $TDOG SOON
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover mt-2 bg-center ">
        <h2 className="text-black text-center text-[32px] font-medium leading-[120%] mb-5">
          Stability. Yield. Exclusive.
        </h2>
        <InfoCard
          text="TetheDOG (TDOG) is an innovative token on the Binance Smart Chain that merges USD peg, fixed income, and a growing reward system."
          image="/images/home/dog.png"
          imgSize={294}
        />

        <InfoCard
          text="Over time, the token “unlocks yield”, opening the way for passive income and exclusive earning programs."
          image="/images/home/laptop.png"
          imgSize={399}
          reverse
        />
      </section>

        <WhyTdog />
   
    </>
  );
}
