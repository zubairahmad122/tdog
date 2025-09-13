import Image from "next/image";
import InfoCard from "@/components/InfoCard";
import WhyTdog from "@/components/WhyTdog";
import IdealTool from "@/components/IdealTool";
import RoadMap from "@/components/RoadMap";
import DoggySection from "@/components/DoggySection";
// import IdealTool from "@/components/IdealTool";

export default function Home() {
  return (
    <>
      {/* <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover bg-center bg-red-500 flex items-center justify-center px-5"> */}
      <section className=" bg-no-repeat bg-cover bg-center flex items-center justify-center px-[22px]">
        <div className="max-w-7xl mx-auto pt-[35px] xl:pt-[95px] pb-[20px] sm:pb-[30px] xl:pb-[50px]">
          <div className="flex items-center max-lgg:flex-col justify-center gap-2.5 xl:gap-11 ">
            <div className="w-full max-w-[480px]">
              <Image
                src="/images/home/monet1.png"
                alt={"Home"}
                width={480}
                height={400}
                className="w-full aspect-square"
              />
            </div>
            <div className="flex-1 max-xl:max-w-[628px] flex items-center justify-center flex-col text-center w-fit">
              <h1 className="text-gradient !leading-[1.1] text-6xl sm:text-7xl md:text-[110px] xl:text-[130px]  font-normal">
                TetheDog{" "}
              </h1>
              <h5 className="text-black  text-xl sm:text-4xl leading-[120%] font-normal mt-6 xl:mt-2.5 pb-4 xl:pb-6 ">
                A Smart Hybrid of Token, Yield and Dollar Peg Economy
              </h5>
              <div className=" rounded-full border max-sm:w-full  border-primary max-h-12 flex items-center justify-center bg-white px-3 sm:px-10 py-4  text-[16px] font-normal text-black shadow-primary transition">
                OFFICIAL LISTING $TDOG SOON
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover mt-2 bg-center ">
        <h2 className="text-black text-center px-4 text-[32px] font-medium leading-[120%] mb-5">
          Stability. Yield. Exclusive.
        </h2>
        <InfoCard
          text="TetheDOG (TDOG) is an innovative token on the Binance Smart Chain that merges USD peg, fixed income, and a growing reward system."
          image="/images/home/dog.png"


        />

        <InfoCard
          text="Over time, the token “unlocks yield”, opening the way for passive income and exclusive earning programs."
          image="/images/home/laptop.png"

          reverse
        />
      </section>

      <WhyTdog />

      <IdealTool />
      <RoadMap />
      <section className=" bg-section  px-[16px] sm:px-6 lg:px-8  pt-10 pb-10 md:py-20">
        <div className='max-w-7xl mx-auto'>
          <div className='bg-card max-w-[938px] mx-auto shadow-card rounded-[20px] py-5 px-3 sm:px-10'>

            <h2 className="text-black text-center px-4 text-[26px] smm:text-[32px] font-medium leading-[120%] mb-5">
              Unique features of TDOG
            </h2>

            <div className='flex max-md:flex-col max-md:items-center justify-center gap-2 lgg:gap-[60px]'>
              <div>
                <Image src='/images/home/diamond.png' alt="diamond" width={400} height={300} className="max-w-[430px] object-cover h-auto" />
              </div>

              <div className='pt-10'>

                <div className='flex items-center  gap-3'>
                  <div className='min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center'>
                    <p className='text-gradient'>1</p>
                  </div>
                  <p className='font-light text-black'>Value fixed from one US dollar</p>
                </div>
                <div className='flex items-center my-3 md:my-6 gap-3'>
                  <div className='min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center'>
                    <p className='text-gradient'>2</p>
                  </div>
                  <p className='font-light text-black'>VYield ecosystem – exclusive reward pools for holders</p>
                </div>
                <div className='flex items-center gap-3'>
                  <div className='min-w-8 min-h-8 rounded-full bg-white shadow-primary flex items-center justify-center'>
                    <p className='text-gradient'>1</p>
                  </div>
                  <p className='font-light text-black'>BSC benefits – fast speed, low fees</p>
                </div>
              </div>

            </div>

          </div>


        </div>
      </section>

      <DoggySection />

    </>
  );
}
