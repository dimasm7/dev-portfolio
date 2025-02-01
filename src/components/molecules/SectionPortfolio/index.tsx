import { portfolios } from "@/config";
import Image from "next/image";

const SectionPortfolio = () => {
  return (
    <>
        <h2 className="text-2xl lg:text-3xl font-semibold mb-4">PortFolio</h2>
        <div className="flex flex-wrap justify-center">
            {
            portfolios.map((portfolio, index) => {
                return (
                    <div key={index} className={[
                        "w-1/2 md:w-1/3 flex-initial pb-4", 
                        index % 3 == 0 ? "md:pr-2 md:pl-0" : (
                        index % 3 == 2 || index == portfolios.length - 1 ? "md:pl-2 md:pr-0" : "md:px-1"
                        ),
                        index % 2 == 0 && index != portfolios.length - 1  ? "pr-2" : (
                        index == portfolios.length - 1 ? "pr-0" : "pl-2"
                        )
                        ].join(" ")}>
                    <div className="rounded-xl overflow-hidden">
                        <Image src={portfolio.img_src} className="w-full" width={500} height={500} alt="portfolio-df" />
                    </div>
                    </div>
                )
            })
            }
        </div>
    </>
  )
}

export default SectionPortfolio