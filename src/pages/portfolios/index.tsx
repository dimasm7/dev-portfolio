import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TiltCard } from "@/components/atoms";
import { projects } from "@/config";

const types = ["All", ...Array.from(new Set(projects.map((p) => p.type)))];

const Portfolios = () => {
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <div className="relative overflow-hidden">
      <div className="hero-grid" />
      <div className="hero-blob w-72 h-72 bg-[#FF2E89] -top-16 -left-16" />
      <div className="hero-blob w-72 h-72 bg-[#D2D2D7] top-40 right-0" style={{ animationDelay: "-6s" }} />

      <div className="container mx-auto relative px-4 py-[4rem]">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.3em] text-[#FF2E89] mb-3">Portfolio</p>
          <h1 className="text-center text-3xl lg:text-5xl font-bold mb-4">
            Things I&apos;ve <span className="text-gradient">built</span>
          </h1>
          <p className="text-center text-slate-600 max-w-xl mx-auto mb-10">
            Enterprise systems, SSO services and corporate websites delivered across {projects.length} projects.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActive(type)}
                className={[
                  "px-4 py-2 rounded-full text-sm border transition-all duration-300",
                  active === type
                    ? "bg-[#FF2E89] border-[#FF2E89] text-white shadow-lg -translate-y-0.5"
                    : "bg-white border-black/10 hover:border-[#FF2E89] hover:text-[#FF2E89]",
                ].join(" ")}
              >
                {type}
              </button>
            ))}
          </div>
        </Reveal>

        {/* key forces the cards to re-run their entrance animation on every filter change */}
        <div key={active} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((project, index) => {
            const href = project.slug ? `/portfolios/${project.slug}` : project.url;
            const external = !project.slug;
            return (
              <Reveal key={project.title} delay={(index % 3) * 120}>
                <TiltCard className="glass rounded-2xl overflow-hidden h-full group">
                  <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="block">
                    <div className="relative aspect-video overflow-hidden">
                      {project.img_src ? (
                        <Image src={project.img_src} width={500} height={300} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className={["w-full h-full flex items-center justify-center bg-gradient-to-br transition-transform duration-700 group-hover:scale-110", project.gradient].join(" ")}>
                          <span className="text-6xl font-bold text-white/90">{project.title.charAt(0)}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="m-4 text-white text-sm translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                          {external ? "Visit website" : "View details"} &rarr;
                        </span>
                      </div>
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
      </div>
    </div>
  )
}

export default Portfolios
