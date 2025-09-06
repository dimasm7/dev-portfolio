import { portfolios } from "@/config";
import Image from "next/image";
import Link from "next/link";

const Portfolios = () => {
  return (
    <div className="p-4">
        <div className="container mx-auto py-[3rem]">
            <h1 className="text-center text-2xl lg:text-3xl font-semibold mb-8">Portfolios</h1>
            <div className="flex flex-wrap justify-center">
                {
                    portfolios.map((portfolio, index) => {
                        return (
                            <div key={index} className={[
                                "w-1/2 md:w-1/3 xl:w-1/4 flex-initial pb-4 md:pb-6", 
                                index % 4 == 0 ? (
                                    index == portfolios.length - 1 ? "xl:px-1.5" : (
                                        portfolios.length - index == 3 ? "xl:pl-0.5 xl:pr-2.5" : (
                                            portfolios.length - index == 2 ? "xl:pr-2 xl:pl-1": "xl:pr-3 xl:pl-0"
                                        )
                                    )
                                ) : (
                                    index % 4 == 1 ? (
                                        index == portfolios.length - 1 ? "xl:pl-2 xl:pr-1" : (
                                            portfolios.length - index == 2 ? "xl:px-1.5" : "xl:px-2 xl:pl-1"
                                        )
                                    ) : (
                                        index % 4 == 2 ?(
                                            index == portfolios.length - 1 ? "xl:pr-0.5 xl:pl-2.5" : "xl:pl-2 xl:pr-1"
                                        ) : "xl:pl-3 xl:pr-0"
                                    )
                                ),
                                index % 3 == 0 && index != portfolios.length - 1 ? "md:pr-4 md:pl-0" : (
                                    index % 3 == 2 || index == portfolios.length - 1 && index % 3 != 0 ? "md:pl-4 md:pr-0" : "md:px-2"
                                ),
                                index % 2 == 0 ? (index == portfolios.length - 1 ? "px-1" : "pr-2") : "pl-2"
                                ].join(" ")}>

                                <Link href={"portfolios/" + portfolio.slug} className="rounded-xl block overflow-hidden">
                                    <Image src={portfolio.img_src} className="w-full" width={500} height={500} alt="portfolio-df" />
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default Portfolios