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
      <section className="bg-[url('/images/home/hero-section-bg.png')] bg-no-repeat bg-cover bg-center  sm:min-h-[629px] ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-[35px] pb-10 sm:pb-[60px] lgg:pb-[100px] lgg:pt-[95px] lg:px-8">
          <div className="flex items-center max-lgg:flex-col justify-center gap-5 xll::gap-11 ">
            <div>
              <Image
                src="/images/home/monet1.png"
                alt={"Home"}
                width={480}
                height={400}
                className=" max-w-[304px] sm:max-w-[400px] xll:max-w-[480px] h-auto"
              />
            </div>
            <div className="flex-1 flex max-lgg:max-w-[600px] items-center justify-center flex-col text-center">
              <h1 className="text-gradient text-6xl sm:text-7xl md:text-8xl xl:text-[130px]  font-normal">
                TetheDog{" "}
              </h1>
              <h5 className="text-black  text-xl sm:text-4xl leading-[120%] font-normal my-6 ">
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
          imgSize={294}
          imgSmSize={228}

        />

        <InfoCard
          text="Over time, the token “unlocks yield”, opening the way for passive income and exclusive earning programs."
          image="/images/home/laptop.png"
          imgSize={399}
          imgSmSize={286}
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
