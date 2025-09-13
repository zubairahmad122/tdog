import Image from "next/image";
import { FeatureCard2 } from "./feature-card-2";

export default function IdealTool() {
    return (
        <section
            id="services"
            className="flex items-center justify-center w-full px-[16px] sm:px-8 xl:px-0"
        >
            <div className="w-full max-w-7xl mx-auto py-[20px] sm:py-[30px] xl:py-[50px]">
                <div className="flex flex-col items-center text-center gap-3 mb-5 sm:mb-10">
                    <h2 className="text-black text-center text-[26px] sm:text-[32px] font-medium leading-[120%]">
                        Ideal tool for transfers and payments
                    </h2>
                </div>

                <div className="flex items-stretch gap-10 lg:justify-center max-lg:overflow-x-auto scrollbar-hide snap-x snap-mandatory">
                    <FeatureCard2
                        title="Instant transfers - BSC speed - settlement in seconds"
                        classNameOnText="max-w-[240px]"
                    >
                        <Image
                            src="/images/home/$1.png"
                            alt="Dollar"
                            width={130}
                            height={200}
                            className="max-w-full py-10"
                        />
                    </FeatureCard2>

                    <FeatureCard2
                        title="A stable and secure token backed by dollar peg"
                        classNameOnText="max-w-[240px]"
                    >
                        <Image
                            src="/images/home/tokens.png"
                            alt="tokens"
                            width={285}
                            height={200}
                            className="max-w-full py-10"
                        />
                    </FeatureCard2>

                    <FeatureCard2
                        title="Wallet support – MetaMask, Trust Wallet, and others"
                        classNameOnText="max-w-[260px] text-start"
                    >
                        <Image
                            src="/images/home/grids3.png"
                            alt="investment chart"
                            width={400}
                            height={200}
                            className="max-w-full pb-5 pt-10"
                        />
                    </FeatureCard2>
                </div>
            </div>
        </section>
    );
}
