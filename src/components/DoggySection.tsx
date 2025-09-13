import Image from "next/image";

export default function DoggySection() {
    return (
        <section className="w-full px-4 sm:px-8 xl:px-0 pt-[20px] pb-[40px] sm:pt-[30px] sm:pb-[60px] xl:pt-[50px] xl:pb-[100px]">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-[30px] xl:gap-10">

                <div className="flex-1 max-w-[560px]">
                    <h2 className="text-black text-[28px] max-sm:tracking-tighter sm:text-[36px] font-medium leading-[120%]">
                        Join the TDOG revolution!
                    </h2>
                    <p className="sm:text-lg font-thin text-[#777777] leading-[140%] my-5">
                        TetheDog is not just a token, but a platform at the edge of stability, income and innovation.
                    </p>

                    <div className="relative flex flex-col items-center justify-center w-full bg-white border border-primary rounded-[20px] shadow-sm overflow-hidden">
                        <div className="absolute top-0 left-0 flex items-center w-full px-4 py-1.5 bg-[#B2E1FF] rounded-t-[20px] gap-2">
                            {[1, 2, 3].map((item) => (
                                <Image key={item} src="/pet-leg.svg" alt="pet icon" width={12} height={12} />
                            ))}
                        </div>

                        <div className="flex flex-col items-center w-full h-full text-center pt-10 px-3 pb-5">
                            <ul className="px-4 text-left list-disc space-y-3 text-[14px] font-light text-black">
                                {[
                                    "Buy TDOG – for fast and reliable transfers",
                                    "Stake and join exclusive reward campaigns",
                                    "Become part of the system – shape the future together!"
                                ].map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center">
                    <Image
                        src="/images/home/doggy.png"
                        alt="TDOG puppy"
                        width={464}
                        height={464}
                        className="max-w-full sm:max-w-[464px] h-auto"
                    />
                    <div className="max-w-[447px] mt-2 rounded-full border border-primary flex items-center justify-center bg-white px-3 sm:px-10 py-4 max-sm:w-full text-xs smm:text-[16px] font-normal text-black shadow-primary transition">
                        The system is ready to grow. Are you?
                    </div>
                </div>

            </div>
        </section>
    );
}
