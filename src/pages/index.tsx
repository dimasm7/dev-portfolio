import { Banner, RowTech, SectionAbout } from "@/components";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <Banner />
      <div className="container mx-auto">
        <div className="p-4">
          <div className="pt-5">
            <SectionAbout />
          </div>
          <div className="flex justify-center flex-wrap">
            <RowTech />
          </div>
        </div>
      </div>
    </>
  );
}
