import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { projects } from '@/data/portfolio'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) notFound()

  return (
    <main className="min-h-screen bg-[#070707] text-[#e9e9e9]" aria-label={`${project.title} project page`}>
      <div className="mx-auto max-w-[1160px] px-6 py-10 sm:px-10 lg:px-0 lg:py-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-[#999999] transition-colors hover:text-[#8FADFF]"
        >
          <ArrowLeft className="size-4" />
          Back to work
        </Link>

        <header className="mt-12">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8FADFF]">
            Project {project.number} · {project.category}
          </p>
          <h1 className="mt-4 font-display text-5xl tracking-[-0.04em] text-[#f4f4f4] sm:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#a8a8a8]">
            {project.summary}
          </p>
        </header>

        {project.image && (
          <section className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-3 sm:p-5">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              className="w-full rounded-xl object-contain"
            />
          </section>
        )}

        <section className="grid gap-10 border-t border-white/10 py-12 mt-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#777777]">
              Overview
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#999999]">
              {project.summary}
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#777777]">
              Process
            </h2>
            <ol className="mt-5 space-y-4">
              {project.process.map((step, index) => (
                <li key={step} className="flex gap-4 text-sm leading-relaxed text-[#999999]">
                  <span className="font-mono text-xs text-[#8FADFF]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </main>
  )
}
