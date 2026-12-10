import { Reveal, TiltCard } from "@/components/atoms";
import { projects } from "@/config";
import Image from "next/image";
import Link from "next/link";

const SectionPortfolio = () => {
  return (
    <section id="portfolio">
      <Reveal>
        <h2 className="section-title">Selected projects</h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          const href = project.slug ? `/portfolios/${project.slug}` : project.url;
          const external = !project.slug;
          return (
            <Reveal key={project.title} delay={(index % 3) * 120}>
              <TiltCard className="glass rounded-2xl overflow-hidden h-full">
                <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="block h-full">
                  <div className="aspect-video overflow-hidden">
                    {project.img_src ? (
                      <Image src={project.img_src} width={500} height={300} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                    ) : (
                      <div className={["w-full h-full flex items-center justify-center bg-gradient-to-br", project.gradient].join(" ")}>
                        <span className="text-5xl font-bold text-white/90">{project.title.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-[#FF2E89] mb-1">{project.type}</p>
                    <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                    <p className="text-sm text-slate-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md bg-black/5 border border-black/10">{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  )
}

export default SectionPortfolio
