import Image from "next/image"
import Link from "next/link"
import styles from "./banner.module.css"
import { Reveal, Typewriter } from "@/components/atoms"
import { profile } from "@/config"

const Banner = () => {
    return (
        <div className="relative overflow-hidden">
            <div className="hero-grid" />
            <div className="hero-blob w-72 h-72 bg-[#FF2E89] -top-10 -left-10" />
            <div className="hero-blob w-80 h-80 bg-[#D2D2D7] top-1/3 right-0" style={{ animationDelay: "-5s" }} />
            <div className="hero-blob w-64 h-64 bg-[#FF2E89] bottom-0 left-1/3" style={{ animationDelay: "-9s" }} />

            <div className="container mx-auto relative">
                <div className={["grid grid-flow-row lg:grid-cols-2 gap-8 p-4 pb-0", styles.screen].join(' ')}>
                    <div className="flex items-end lg:items-center pt-10 lg:pt-0">
                        <div className="text-center lg:text-left w-full">
                            <Reveal>
                                <p className="inline-block glass rounded-full px-4 py-1 text-sm mb-5">
                                    <span className="inline-block w-2 h-2 rounded-full bg-[#FF2E89] mr-2 animate-pulse" />
                                    Based in {profile.location}
                                </p>
                            </Reveal>
                            <Reveal delay={100}>
                                <h1 className={styles.title}>
                                    Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
                                </h1>
                            </Reveal>
                            <Reveal delay={200}>
                                <p className="text-xl md:text-2xl tx-primary mt-3 min-h-[2.2rem]">
                                    <Typewriter words={profile.roles} />
                                </p>
                            </Reveal>
                            <Reveal delay={300}>
                                <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-slate-600">{profile.tagline}</p>
                            </Reveal>
                            <Reveal delay={400}>
                                <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                                    <Link href="/portfolios" className="btn-primary">View my work</Link>
                                    <Link href="/#contact" className="btn-ghost">Get in touch</Link>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                    <div className="flex items-end justify-center pt-12">
                        <Reveal from="right" className="relative w-full max-w-md">
                            <div className="absolute inset-x-6 bottom-0 top-10 rounded-full avatar-ring opacity-60 blur-md" />
                            <Image src="/dummy/profile-fix.png" className="relative w-full float-slow" width={500} height={500} alt="Profile" priority />
                            <span className="absolute top-12 -left-2 glass rounded-xl px-3 py-2 text-sm tx-primary float-slower">Laravel</span>
                            <span className="absolute top-1/3 -right-2 glass rounded-xl px-3 py-2 text-sm tx-primary float-slow">Next.js</span>
                            <span className="absolute bottom-24 -left-4 glass rounded-xl px-3 py-2 text-sm tx-primary float-slow">ASP.NET</span>
                        </Reveal>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner
