import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { sideQuests } from '@/data/portfolio'

export function generateStaticParams() {
  return sideQuests.map((quest) => ({ slug: quest.id }))
}

export default async function SideQuestPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const quest = sideQuests.find((item) => item.id === slug)

  if (!quest) notFound()

  return (
    <main className="min-h-screen bg-[#070707] text-[#e9e9e9]">
      <div className="mx-auto max-w-[1160px] px-6 py-10 sm:px-10 lg:px-0 lg:py-16">
        <Link
          href="/#side-quests"
          className="inline-flex items-center gap-2 text-sm text-[#999999] transition-colors hover:text-[#8FADFF]"
        >
          <ArrowLeft className="size-4" />
          Back to side quests
        </Link>

        <header className="mt-12 border-b border-white/10 pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8FADFF]">
            Side Quest {quest.number} · {quest.tag}
          </p>
          <h1 className="mt-4 font-display text-5xl tracking-[-0.04em] text-[#f4f4f4] sm:text-7xl">
            {quest.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a8a8a8]">
            {quest.summary}
          </p>
        </header>

        <section className="grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden rounded-2xl bg-[#141414] p-4">
            {quest.image ? (
              <img
                src={quest.image}
                alt={quest.alt}
                className="max-h-[620px] w-full rounded-xl object-contain"
              />
            ) : (
              <div className="flex min-h-[420px] items-center justify-center font-mono text-xs tracking-[0.2em] text-[#555555]">
                {quest.placeholderLabel}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#777777]">
              Exploration Notes
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#999999]">
              {quest.notes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="text-[#8FADFF]">—</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-white/10 py-12">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#777777]">
            Process
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {quest.gallery && quest.gallery.length > 0 ? (
              quest.gallery.map((item) => (
                <figure key={item.src} className="overflow-hidden rounded-2xl bg-[#141414] p-4">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="max-h-[420px] w-full rounded-xl object-contain"
                  />
                  <figcaption className="mt-3 text-xs leading-relaxed text-[#8c8c8c]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))
            ) : (
              <>
                <div className="flex min-h-64 items-center justify-center rounded-2xl bg-[#141414] font-mono text-xs tracking-[0.2em] text-[#555555]">
                  ADDITIONAL STUDY FRAME
                </div>
                <div className="flex min-h-64 items-center justify-center rounded-2xl bg-[#141414] font-mono text-xs tracking-[0.2em] text-[#555555]">
                  PROCESS / VARIATION FRAME
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
