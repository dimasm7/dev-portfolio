import { Reveal } from "@/components/atoms"
import { skill_groups } from "@/config"

const SectionSkills = () => {
  return (
    <section id="skills">
      <Reveal>
        <h2 className="section-title">Skills</h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-4">
        {skill_groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 100}>
            <div className="glass rounded-2xl p-6 h-full">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <span className="text-xs text-slate-500">{group.note}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default SectionSkills
