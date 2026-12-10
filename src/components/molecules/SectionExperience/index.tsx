import { Reveal } from "@/components/atoms";
import { education, experiences } from "@/config";

const SectionExperience = () => {
  return (
    <section id="experience">
      <Reveal>
        <h2 className="section-title">Experience</h2>
      </Reveal>
      <div className="relative pl-8 md:pl-10">
        <div className="timeline-line absolute left-[11px] md:left-[15px] top-2 bottom-0 w-0.5" />
        {experiences.map((exp, index) => (
          <Reveal key={exp.company} delay={index * 80} from="left" className="relative mb-10">
            <span className={["absolute -left-[29px] md:-left-[33px] top-2 w-3 h-3 rounded-full bg-[#FF2E89]", exp.current ? "pulse-dot" : ""].join(" ")} />
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <span className="text-sm text-[#FF2E89]">{exp.period}</span>
              </div>
              <p className="text-slate-600 mb-3">{exp.company}</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                {exp.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {exp.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h2 className="section-title mt-6">Education</h2>
        <div className="glass rounded-2xl p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold">{education.school}</h3>
            <span className="text-sm text-[#FF2E89]">{education.period}</span>
          </div>
          <p className="text-slate-600">{education.degree} (GPA: {education.gpa})</p>
          <ul className="list-disc pl-5 mt-3 space-y-1 text-sm text-slate-700">
            {education.courses.map((course) => <li key={course.name}>{course.name} ({course.year})</li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

export default SectionExperience;
