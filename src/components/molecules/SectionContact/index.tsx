import { IconSocialMedia, Reveal } from "@/components/atoms"
import { profile, social_media } from "@/config"

const SectionContact = () => {
  return (
    <section id="contact">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass p-8 md:p-14 text-center">
          <div className="hero-blob w-60 h-60 bg-[#FF2E89] -top-20 -left-10 opacity-30" />
          <div className="hero-blob w-60 h-60 bg-[#D2D2D7] -bottom-20 -right-10 opacity-30" style={{ animationDelay: "-6s" }} />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold">Let&apos;s build something <span className="text-gradient">great</span> together</h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">Have a project, a question or just want to say hi? My inbox is always open.</p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <a href={`mailto:${profile.email}`} className="btn-primary">Email me</a>
              <a href="https://www.linkedin.com/in/dimasmaulana7" target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn</a>
            </div>
            <div className="mt-8 text-2xl">
              {social_media.map((media, key) => (
                <IconSocialMedia key={key} name={media.icon} link={media.link} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default SectionContact
