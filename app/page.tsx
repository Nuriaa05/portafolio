"use client"

import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import { SkillBadge } from "@/components/skill-badge"
import { Timeline } from "@/components/timeline"
import { ContactForm } from "@/components/contact-form"
import { CreativeHero } from "@/components/creative-hero"
import { FloatingNav } from "@/components/floating-nav"
import { ScrollProgress } from "@/components/scroll-progress"
import { SectionHeading } from "@/components/section-heading"
import { GlassmorphicCard } from "@/components/glassmorphic-card"
import { useLanguage } from "@/components/language-provider"

const contactInfo = {
  email: "nurym.gonza@gmail.com",
  githubUrl: "https://github.com/Nuriaa05",
  githubDisplay: "github.com/Nuriaa05",
  linkedinUrl: "https://www.linkedin.com/in/nuria-maitena-gonzalez",
  linkedinDisplay: "linkedin.com/in/nuria-maitena-gonzalez",
}

const skills = [
  { name: "JavaScript", image: "/skills/javascript.png" },
  { name: "TypeScript", image: "/skills/typescript.png" },
  { name: "React", image: "/skills/react.png" },
  { name: "Next.js", image: "/skills/nextjs.png" },
  { name: "Node.js", image: "/skills/nodejs.png" },
  { name: "Express", image: "/skills/express.svg" },
  { name: "NestJS", image: "/skills/nestjs.svg" },
  { name: "APIs REST", image: "/skills/rest-api.svg" },
  { name: "Socket.IO", image: "/skills/socket-io.svg" },
  { name: "Swagger", image: "/skills/swagger.svg" },
  { name: "HTML5 / CSS3", image: "/skills/htmlcss.png" },
  { name: "Vite", image: "/skills/vite.svg" },
  { name: "Tailwind CSS", image: "/skills/tailwind.png" },
  { name: "Astro", image: "/skills/astro.svg" },
  { name: "MySQL", image: "/skills/mysql.svg" },
  { name: "SQLite", image: "/skills/sqlite.svg" },
  { name: "PostgreSQL", image: "/skills/postgresql.png" },
  { name: "TypeORM", image: "/skills/typeorm.svg" },
  { name: "Sequelize", image: "/skills/sequelize.svg" },
  { name: "React Native", image: "/skills/react-native.svg" },
  { name: "Docker", image: "/skills/docker.png" },
  { name: "Git", image: "/skills/git.png" },
  { name: "GitHub", image: "/skills/github.svg" },
]

const projectMeta: Array<{
  tags: string[]
  image?: string
  demoUrl?: string
  showDemoButton?: boolean
}> = [
  {
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Radix UI", "Vitest"],
    image: "/projects/dr-masedo-portada.jpeg",
    demoUrl: "https://dr-masedo.vercel.app/",
  },
  {
    tags: ["Astro", "TypeScript", "Tailwind CSS", "SEO", "Performance"],
    image: "/projects/chaco-implantes-portada.jpeg",
    demoUrl: "https://chaco-implantes.vercel.app/",
  },
  {
    tags: ["React", "TypeScript", "Tailwind CSS", "NestJS", "SQLite"],
    image: "/projects/vapesociety-portada.jpeg",
    demoUrl: "https://vape-society-y356.vercel.app/",
  },
  {
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Meta Pixel"],
    image: "/projects/codebalance-portada.jpeg",
    demoUrl: "https://www.code-balance.tech/",
  },
]

export default function Portfolio() {
  const { t } = useLanguage()
  const name = "Nuria Maitena Gonzalez"

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white overflow-hidden">
      <ScrollProgress />
      <FloatingNav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4 mt-4">
                <span className="relative z-10">{t.hero.badge}</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block">{t.hero.greeting}</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                {name}
              </span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-[600px]">{t.hero.description}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                asChild
                className="relative overflow-hidden group bg-gradient-to-r from-purple-500 to-pink-500 border-0"
              >
                <Link href="#projects">
                  <span className="relative z-10 flex items-center">
                    {t.hero.viewProjects}{" "}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-zinc-700 text-pink-500 hover:text-pink-700 hover:border-zinc-500"
              >
                <Link href="#contact">{t.hero.contactMe}</Link>
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </Link>
              <Link href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </Link>
              <Link href={`mailto:${contactInfo.email}`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <CreativeHero />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center items-start p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl opacity-70"></div>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-zinc-800 md:aspect-[3/4]">
                <img
                  src="/about/nuria-maitena-gonzalez.jpeg"
                  alt={name}
                  className="w-full h-full object-cover object-[center_38%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">{t.about.available}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <GlassmorphicCard>
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg text-zinc-300 [&+&]:mt-4">
                    {paragraph}
                  </p>
                ))}

                <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2">
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm text-zinc-500">{t.about.nameLabel}</div>
                    <div className="font-medium break-words">{name}</div>
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm text-zinc-500">{t.about.emailLabel}</div>
                    <div className="font-medium break-words">{contactInfo.email}</div>
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm text-zinc-500">{t.about.locationLabel}</div>
                    <div className="font-medium break-words">{t.about.locationValue}</div>
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm text-zinc-500">{t.about.availabilityLabel}</div>
                    <div className="font-medium text-green-500 break-words">{t.about.availabilityValue}</div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button asChild className="bg-zinc-800 hover:bg-zinc-700 text-white">
                    <Link href="/documents/CV-Nuria-Gonzalez.pdf" download>
                      {t.about.downloadResume}
                    </Link>
                  </Button>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">
            {skills.map((skill) => (
              <SkillBadge key={skill.name} name={skill.name} image={skill.image} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {t.projects.items.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={projectMeta[index].tags}
                image={projectMeta[index].image}
                demoUrl={projectMeta[index].demoUrl}
                showDemoButton={projectMeta[index].showDemoButton}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title={t.experience.title} subtitle={t.experience.subtitle} />

          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <GlassmorphicCard>
              <h3 className="text-2xl font-bold mb-6">{t.contact.infoTitle}</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-zinc-500">{t.contact.emailLabel}</div>
                    <div className="font-medium break-words">{contactInfo.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Linkedin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-zinc-500">{t.contact.linkedinLabel}</div>
                    <div className="font-medium break-words">{contactInfo.linkedinDisplay}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Github className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-zinc-500">{t.contact.githubLabel}</div>
                    <div className="font-medium break-words">{contactInfo.githubDisplay}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <h4 className="text-lg font-medium mb-4">{t.contact.currentStatus}</h4>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span>{t.contact.statusText}</span>
                </div>
              </div>
            </GlassmorphicCard>

            <ContactForm recipientEmail={contactInfo.email} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="inline-flex h-12 w-12 items-center justify-center" aria-label="Nuria MG">
              <img src="/icon/svg-color.svg" alt="" className="h-10 w-10" />
            </Link>
            <p className="text-sm text-zinc-500 mt-2">
              © {new Date().getFullYear()} {name}. {t.footer.rights}
            </p>
          </div>
          <div className="flex gap-4">
            <Link href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <Link href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href={`mailto:${contactInfo.email}`}>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
