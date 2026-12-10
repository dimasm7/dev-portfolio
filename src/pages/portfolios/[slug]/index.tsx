import type { GetStaticPaths, GetStaticProps } from "next";
import { projects } from "@/config";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/atoms";

const Portfolio = ({ slug }: { slug: string }) => {
    const index = projects.findIndex(item => item.slug === slug);
    const project = index >= 0 ? projects[index] : undefined;
    const linked = projects.filter((p) => p.slug);
    const linkedIndex = linked.findIndex((p) => p.slug === project?.slug);
    const next = linked[(linkedIndex + 1) % linked.length];

    return (
        <div className="relative overflow-hidden">
            <div className="hero-grid" />
            <div className="hero-blob w-72 h-72 bg-[#FF2E89] -top-10 -right-10" />
            <div className="hero-blob w-64 h-64 bg-[#D2D2D7] bottom-0 -left-10" style={{ animationDelay: "-7s" }} />

            <div className="container mx-auto relative px-8 py-[60px] min-h-[calc(100vh-60px)]">
                <Reveal>
                    <Link href="/portfolios" className="inline-flex items-center gap-2 mb-8 text-slate-600 hover:text-[#FF2E89] transition-colors">
                        <span aria-hidden="true">&larr;</span> All projects
                    </Link>
                </Reveal>

                {project ? (
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <Reveal from="left">
                            <div className="relative">
                                <div className="absolute -inset-3 rounded-3xl bg-[#FF2E89]/20 blur-xl float-slow" />
                                <div className="relative glass rounded-2xl overflow-hidden">
                                    {project.img_src ? (
                                        <Image src={project.img_src} width={900} height={560} alt={project.title} className="w-full h-auto" priority />
                                    ) : (
                                        <div className={["aspect-video flex items-center justify-center bg-gradient-to-br", project.gradient].join(" ")}>
                                            <span className="text-8xl font-bold text-white/90">{project.title.charAt(0)}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Reveal>

                        <div>
                            <Reveal delay={100}>
                                <p className="text-sm uppercase tracking-[0.25em] text-[#FF2E89] mb-3">{project.type}</p>
                            </Reveal>
                            <Reveal delay={200}>
                                <h1 className="text-4xl lg:text-5xl font-bold mb-2">{project.title}</h1>
                                <p className="text-slate-600 mb-6">{project.client}</p>
                            </Reveal>
                            <Reveal delay={300}>
                                <p className="mb-8 leading-relaxed text-slate-700">{project.description}</p>
                            </Reveal>
                            <Reveal delay={400}>
                                <div className="flex flex-wrap gap-2 mb-10">
                                    {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                                </div>
                            </Reveal>
                            <Reveal delay={500}>
                                <div className="flex flex-wrap gap-4">
                                    <Link href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary">Visit website &rarr;</Link>
                                    {next && next.slug !== project.slug && (
                                        <Link href={`/portfolios/${next.slug}`} className="btn-ghost">Next: {next.title} &rarr;</Link>
                                    )}
                                </div>
                            </Reveal>
                        </div>
                    </div>
                ) : (
                    <p className="text-red-500">Portfolio not found</p>
                )}
            </div>
        </div>
    )
}
export const getStaticPaths: GetStaticPaths = () => ({
    paths: projects.filter((p) => p.slug).map((p) => ({ params: { slug: p.slug as string } })),
    fallback: false,
})

export const getStaticProps: GetStaticProps = ({ params }) => ({
    props: { slug: String(params?.slug) },
})

export default Portfolio
