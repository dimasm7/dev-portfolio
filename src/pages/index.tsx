import { Banner, RowTech, SectionAbout, SectionContact, SectionExperience, SectionPortfolio, SectionSkills } from "@/components";

const Home = () => {
  return (
    <>
      <Banner />
      <div className="container mx-auto">
        <div className="p-4">
          <div className="pt-16">
            <SectionAbout />
          </div>
          <div className="flex justify-center flex-wrap pt-8">
            <RowTech />
          </div>
          <div className="pt-12">
            <SectionSkills />
          </div>
          <div className="pt-16">
            <SectionPortfolio />
          </div>
          <div className="pt-16">
            <SectionExperience />
          </div>
          <div className="pt-16 pb-16">
            <SectionContact />
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;
