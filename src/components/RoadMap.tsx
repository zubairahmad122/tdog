import { StepCard } from "./StepCard";
import { ROADMAP_DATA } from "@/constants";

export default function RoadMap() {
    return (
        <section className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8  py-10 md:pb-20 md:pt-[20px]">
            {/* Section heading */}
            <div className="flex flex-col items-center text-center gap-3 mb-10 sm:mb-10">
                <h2 className="text-black text-center text-[25px] sm:text-[32px] font-medium leading-[120%]">
                    Roadmap: From Stability to Yield
                </h2>
            </div>

            <div className="relative mb-10 max-sm:hidden flex items-center justify-between max-w-[920px] mx-auto">

                <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-[2px] bg-[#B2E1FF] z-0" />

                {[1, 2, 3].map((step) => (
                    <div
                        key={step}
                        className="relative w-[80px] h-[80px] rounded-full flex items-center justify-center text-[55px] font-normal bg-white z-10 shadow-primary"
                    >
                        <h3 className='text-gradient'> {step}</h3>
                    </div>
                ))}
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-10">
                {ROADMAP_DATA.map((data, index) => (
                    <div key={index} className='flex items-stretch justify-center gap-5'>
                        <StepCard

                            title={data.title}
                            date={data.data}
                            list={data.list}
                        />

                        <div

                            className="relative sm:hidden min-w-16 min-h-16 ssm:min-w-[80px] my-auto ssm:min-h-[80px] max-w-16 max-h-16 ssm:max-h-[80px] rounded-full flex items-center justify-center text-4xl ssm:text-[55px] font-normal bg-white z-10 shadow-primary"
                        >
                            <h3 className='text-gradient'> {data.step}</h3>
                        </div>


                    </div>
                ))}
            </div>
        </section>
    );
}
