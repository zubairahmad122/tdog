// components/WhyTdog.tsx
import Image from "next/image";
import { FeatureCard } from "./FeatureCard";

export default function WhyTdog() {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            {/* Section heading */}
            <div className="flex flex-col items-center text-center gap-3 mb-12">
                <h2 className='text-black text-center text-[32px] font-medium leading-[120%]'>Why is TDOG a breakthrough?</h2>
                <p className='text-[16px] leading-[120%] font-light'>TDOG unites stability, yield, and flexibility, giving the ideal solution for:</p>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard title="The safest peg to USD">
                    <Image
                        src="/images/home/iphone.png"
                        alt="phone illustration"
                        width={280}
                        height={200}
                        className='max-w-full pb-0 '
                    />

                </FeatureCard>

                <FeatureCard title="Investments and staking income">
                    <Image
                        src="/images/home/chart.png"
                        alt="investment chart"
                        width={285}
                        height={200}
                        className='max-w-full py-10'
                    />
                </FeatureCard>

                <FeatureCard title="Joining future campaigns">
                    <Image
                        src="/images/home/grids4.png"
                        alt="investment chart"
                        width={400}
                        height={200}
                        className='max-w-full pb-5 pt-10'
                    />
                </FeatureCard>
            </div>
        </section>
    );
}
