import { Banner, RowTech, SectionAbout, SectionPortfolio } from "@/components";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const Home = () => {
  return (
    <>
      <Banner />
      <div className="container mx-auto">
        <div className="p-4">
          <div className="pt-12">
            <SectionAbout />
          </div>
          <div className="flex justify-center flex-wrap pt-12">
            <RowTech />
          </div>
          <div className="pt-12">
            <SectionPortfolio />
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;