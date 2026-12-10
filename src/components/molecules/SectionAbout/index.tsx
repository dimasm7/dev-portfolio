import { CountUp, Reveal } from "@/components/atoms"
import { profile, stats } from "@/config"

const SectionAbout = () => {
  return (
    <section id="about">
      <Reveal>
        <h2 className="section-title">About me</h2>
      </Reveal>
      <div className="grid lg:grid-cols-5 gap-8">
        <Reveal className="lg:col-span-3">
          {profile.summary.map((text, index) => (
            <p key={index} className="mb-4 leading-relaxed text-slate-700">{text}</p>
          ))}
        </Reveal>
        <div className="lg:col-span-2 grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 120}>
              <div className="glass rounded-2xl p-4 text-center h-full">
                <div className="text-3xl md:text-4xl font-bold text-gradient">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm mt-1 text-slate-600">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionAbout
