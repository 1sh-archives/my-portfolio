'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import SideQuestCard from '@/components/SideQuestCard'
import SideQuestModal from '@/components/SideQuestModal'
import LandingPreloader from '@/components/LandingPreloader'
import IntroTransition from '@/components/IntroTransition'
import { projects, sideQuests, type SideQuest } from '@/data/portfolio'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const AeroShards = dynamic(() => import('@/components/AeroShards'), { ssr: false })
const TechText = dynamic(() => import('@/components/TechText'), { ssr: false })
const Lanyard = dynamic(() => import('@/components/Lanyard'), { ssr: false })

interface ActiveSideQuest {
  quest: SideQuest
  originRect: DOMRect
  triggerEl: HTMLButtonElement
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [navScrolled, setNavScrolled] = useState(false)
  const [activeProject, setActiveProject] = useState(0)
  const [selectedSideQuest, setSelectedSideQuest] = useState<ActiveSideQuest | null>(null)
  const [prepareLanding, setPrepareLanding] = useState(false)
  const [aeroReady, setAeroReady] = useState(false)
  const [techReady, setTechReady] = useState(false)
  const [lanyardReady, setLanyardReady] = useState(false)
  const [imagesReady, setImagesReady] = useState(false)
  const [fontsReady, setFontsReady] = useState(false)
  const [introReady, setIntroReady] = useState(false)
  const [landingStarted, setLandingStarted] = useState(false)
  const projectRefs = useRef<(HTMLElement | null)[]>([])
  const handleIntroComplete = useCallback(() => setIntroReady(true), [])
  const handleLandingStart = useCallback(() => setLandingStarted(true), [])
  const handleLoadingStart = useCallback(() => {
    setPrepareLanding(true)
  }, [])
  const handleAeroReady = useCallback(() => setAeroReady(true), [])
  const handleTechReady = useCallback(() => setTechReady(true), [])
  const handleLanyardReady = useCallback(() => setLanyardReady(true), [])
  const loadingProgress = useMemo(
    () =>
      (Number(aeroReady) * 35 +
        Number(techReady) * 25 +
        Number(lanyardReady) * 25 +
        Number(imagesReady) * 10 +
        Number(fontsReady) * 5) /
      100,
    [aeroReady, techReady, lanyardReady, imagesReady, fontsReady],
  )

  useEffect(() => {
    const updatePageScroll = () => {
      setNavScrolled(window.scrollY > 72)

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0

      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`)
    }

    updatePageScroll()
    window.addEventListener('scroll', updatePageScroll, { passive: true })
    window.addEventListener('resize', updatePageScroll)

    return () => {
      window.removeEventListener('scroll', updatePageScroll)
      window.removeEventListener('resize', updatePageScroll)
    }
  }, [])

  useEffect(() => {
    if (!prepareLanding) return

    const imageSources = [
      '/monogram-chrome.webp',
      '/me.webp',
      '/lanyard-back.webp',
      ...projects.flatMap((project) => (project.image ? [project.image] : [])),
      ...sideQuests.flatMap((quest) => [
        ...(quest.image ? [quest.image] : []),
        ...(quest.gallery?.[0]?.src ? [quest.gallery[0].src] : []),
      ]),
    ]

    Promise.allSettled(
      [...new Set(imageSources)].map(
        (src) =>
          new Promise<void>((resolve) => {
            const image = new Image()
            image.onload = () => resolve()
            image.onerror = () => resolve()
            image.src = src
            image.decode?.().catch(() => {})
          }),
      ),
    ).then(() => setImagesReady(true))

    if (document.fonts) {
      document.fonts.ready.then(() => setFontsReady(true), () => setFontsReady(true))
    } else {
      setFontsReady(true)
    }
  }, [prepareLanding])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleProject = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleProject) {
          const index = Number(visibleProject.target.getAttribute('data-project-index'))
          setActiveProject(index)
        }
      },
      { threshold: [0.35, 0.65], rootMargin: '-15% 0px -25% 0px' },
    )

    projectRefs.current.forEach((projectRef) => projectRef && observer.observe(projectRef))

    return () => observer.disconnect()
  }, [])

  return (
    <IntroTransition
      ready={introReady}
      onReveal={handleLandingStart}
      intro={
        <LandingPreloader
          onComplete={handleIntroComplete}
          onLoadingStart={handleLoadingStart}
          loadingProgress={loadingProgress}
        />
      }
    >
      <main className="min-h-screen bg-[#070707] text-[#e9e9e9]">
        <header className="sticky top-0 z-40 mx-auto flex max-w-[1160px] items-center px-6 py-6 sm:px-10 lg:px-0">
          <nav
            className={`nav-shell hidden w-full items-center justify-between text-sm text-[#a2a2a2] md:flex ${navScrolled ? 'nav-shell-scrolled' : ''}`}
            aria-label="Main navigation"
          >
            <a className="px-[0.35rem] py-[0.2rem] transition-colors hover:text-[#8FADFF]" href="#work">Work</a>
            <a className="px-[0.35rem] py-[0.2rem] transition-colors hover:text-[#8FADFF]" href="#about">About</a>
            <a className="px-[0.35rem] py-[0.2rem] transition-colors hover:text-[#8FADFF]" href="#contact">Contact</a>
          </nav>

          <button
            className="relative z-20 flex size-9 items-center justify-center border border-white/20 text-[#a2a2a2] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X data-icon="inline-start" /> : <Menu data-icon="inline-start" />}
          </button>

          {menuOpen && (
            <nav
              className="fixed inset-0 z-10 flex flex-col items-center justify-center gap-7 bg-[#070707] text-4xl font-medium md:hidden"
              aria-label="Mobile navigation"
            >
              <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>
          )}
        </header>

        <section
          id="top"
          className="relative isolate z-0 mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-[1440px] flex-col items-center justify-center px-6 pb-12 pt-6 text-center sm:px-10 lg:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[84px] bottom-0 left-1/2 z-0 w-screen -translate-x-1/2"
          >
            {prepareLanding && (
              <AeroShards
                shardColor="#8FADFF"
                accentColor="#8FADFF"
                placement="right"
                material="glass"
                markers="plus"
                count={700}
                shardSize={0.7}
                depthOfField={0.9}
                glow={0.2}
                vignette={0.4}
                mouseInteraction
                pulseOnClick
                holdToGather
                spread={1.2}
                speed={0.5}
                dpr={1.5}
                started={landingStarted}
                onReady={handleAeroReady}
                onError={(error: Error) => {
                  console.error('AeroShards failed to initialize:', error)
                  handleAeroReady()
                }}
              />
            )}
          </div>

          <div className="relative z-10 mb-10 sm:mb-12">
            <img
              src="/monogram-chrome.webp"
              alt="Silver chrome 1sh monogram"
              className="aspect-square w-[min(72vw,300px)] object-contain"
            />
          </div>

          <div className="relative z-10 lg:translate-y-10">
            <p className="mb-1 text-lg tracking-[0.14em] text-[#ACACAC] sm:text-xl">Hi! I’m Vansh.</p>

            <h1
              aria-label="Interaction Designer"
              className="mx-auto mt-1 h-28 w-full max-w-[640px] -translate-y-2"
            >
              {prepareLanding && (
                <TechText
                  text="Interaction Designer"
                  fontStyle="italic"
                  fontWeight={500}
                  fontSize={64}
                  letterSpacing={-0.04}
                  align="center"
                  color="#8FADFF"
                  accentColor="#8FADFF"
                  reveal="area"
                  dashLength={4}
                  dashGap={2}
                  specks={0}
                  intro="type"
                  introDuration={1.4}
                  started={landingStarted}
                  onReady={handleTechReady}
                  clickKick
                  guides={false}
                  reach={240}
                  softness={0.85}
                  lineStyle="solid"
                  strokeWidth={1}
                  labels={false}
                />
              )}
            </h1>

            <p className="hero-description -mt-2 -translate-y-2 font-display italic tracking-[0.02em] text-[clamp(1.5rem,2.7vw,2rem)] leading-tight text-[#f0f0f0]">
              Finding elegance in complexity and clarity in every interaction.
            </p>

            <p className="mt-8 font-mono text-xs uppercase tracking-[0.32em] text-[#6f6f6f]">
              Ahmedabad, India
            </p>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 border border-white/15 bg-[#0b0b0b]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,1fr)_minmax(0,3fr)]">
            <aside className="border-b border-white/15 bg-[#0b0b0b] sm:px-0 lg:border-b-0 lg:border-r">
              <div className="px-6 py-12 sm:px-10 lg:sticky lg:top-28 lg:h-fit lg:px-8 lg:py-16">
                <h2
                  id="work-heading"
                  className="whitespace-nowrap font-display text-[clamp(2.25rem,3.4vw,2.7rem)] tracking-[-0.04em] text-[#d6d6d6]"
                >
                  My Best Works
                </h2>

                <ol className="mt-7 flex flex-col gap-3">
                  {projects.map((item, index) => (
                    <li key={item.number}>
                      <button
                        type="button"
                        aria-current={index === activeProject ? 'true' : undefined}
                        onClick={() =>
                          projectRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                        }
                        className="group flex w-full items-center gap-5 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <span
                          aria-hidden="true"
                          className={`flex size-14 shrink-0 items-center justify-center rounded-full border text-sm transition-colors ${
                            index === activeProject
                              ? 'border-white/75 text-white'
                              : 'border-white/45 text-[#b5b5b5] group-hover:border-white/75 group-hover:text-white'
                          }`}
                        >
                          {item.number}
                        </span>

                        <span
                          className={`text-[17px] tracking-[-0.035em] transition-colors ${
                            index === activeProject ? 'text-[#f4f4f4]' : 'text-[#b5b5b5] group-hover:text-white'
                          }`}
                        >
                          {item.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="bg-[#0b0b0b] flex flex-col gap-4 px-4 py-8 sm:gap-4 sm:px-6 sm:py-10 lg:gap-4 lg:px-12 lg:py-14">
              {projects.map((item, index) => (
                <article
                  key={item.number}
                  ref={(element) => {
                    projectRefs.current[index] = element
                  }}
                  data-project-index={index}
                >
                  <Link
                    href={`/work/${item.slug}`}
                    aria-label={`Open ${item.title} project`}
                    className="project-tile-link block focus-visible:outline-none"
                  >
                    <div className="project-card relative aspect-[2.65/1] overflow-hidden">
                      {item.image && (
                        <img src={item.image} alt="" className="size-full object-contain opacity-100" />
                      )}
                    </div>
                  </Link>
                  <div className="pt-4" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="side-quests" className="border-y border-white/10 bg-[#101010]">
          <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="mb-14 text-center">
              <h2 className="font-display text-5xl tracking-[-0.04em] text-[#d6d6d6] sm:text-6xl">
                Side quests
              </h2>

              <p className="mt-4 text-sm text-[#777777]">
                More works, explorations and things I create just for fun.
              </p>
            </div>

            <div className="mx-auto grid w-full max-w-[960px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sideQuests.map((quest) => (
                <article key={quest.id} className="group">
                  <SideQuestCard
                    quest={quest}
                    isHidden={selectedSideQuest?.quest.id === quest.id}
                    onSelect={(selected, originRect, triggerEl) =>
                      setSelectedSideQuest({ quest: selected, originRect, triggerEl })
                    }
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="relative min-h-[520px] overflow-hidden border-b border-white/10 bg-[#101010] lg:min-h-[680px]">
          <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:flex lg:min-h-[680px] lg:items-center lg:px-16 lg:py-24">
            <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="relative z-10">
                <h2 className="font-display text-5xl tracking-[-0.04em] text-[#d6d6d6] sm:text-6xl">
                  About Me.
                </h2>

                <p className="mt-8 max-w-xl text-base leading-[1.9] text-[#999999]">
                  Hey! I&apos;m Vansh, an interaction designer
                  passionate about creating meaningful digital experiences.
                </p>

                <p className="mt-5 max-w-xl text-base leading-[1.9] text-[#999999]">
                  I enjoy exploring the intersection of design, technology and
                  creativity.
                </p>

                <p className="mt-5 max-w-xl text-base leading-[1.9] text-[#999999]">
                  Outside of design, I&apos;m always seeking new experiences, experimenting with new
                  ideas and finding inspiration in the world around me.
                </p>

              </div>

              <div className="hidden lg:block" aria-hidden="true" />
            </div>
          </div>

          <div className="relative h-[520px] w-full lg:absolute lg:left-1/2 lg:top-1/2 lg:h-[680px] lg:w-1/2 lg:-translate-y-1/2">
            {prepareLanding && (
              <Lanyard
                frontImage="/me.webp"
                backImage="/lanyard-back.webp"
                cardColor="#cecece"
                strapColor="#202020"
                anchor="center"
                size={0.68}
                strapLength={0.11}
                finish="glossy"
                metal="silver"
                cornerRadius={0.3}
                interactive
                intro
                started={landingStarted}
                onReady={handleLanyardReady}
              />
            )}
          </div>
        </section>

        <footer id="contact" className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="border-b border-white/10 pb-16 text-center sm:pb-20">
            <h2 className="font-display text-5xl tracking-[-0.04em] text-[#d6d6d6] sm:text-7xl">
              Contact
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-5 text-sm text-[#8c8c8c] sm:flex-row sm:gap-10">
              <a
                href="mailto:vanshsingh.design@gmail.com"
                className="group flex items-center gap-2 transition-colors hover:text-[#8FADFF]"
              >
                Email{' '}
                <ArrowUpRight
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://linkedin.com/in/vanshsingh74"
                className="group flex items-center gap-2 transition-colors hover:text-[#8FADFF]"
              >
                LinkedIn{' '}
                <ArrowUpRight
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://instagram.com/1sh.archives?xtok=MXJmNDliZ2JndW90Mw=="
                className="group flex items-center gap-2 transition-colors hover:text-[#8FADFF]"
              >
                Instagram{' '}
                <ArrowUpRight
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                href="/soras-playground"
                prefetch={false}
                className="group inline-flex items-center gap-2.5 border border-white/15 bg-[#101010] px-5 py-2.5 text-sm text-[#d6d6d6] transition-colors hover:border-[#8FADFF]/60 hover:text-[#8FADFF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Sora&apos;s Playground</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6 text-xs text-[#6f6f6f] sm:flex-row sm:justify-between">
            <p>© 2026 Vansh</p>
            <a href="#top" className="transition-colors hover:text-[#8FADFF]">
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>

      <SideQuestModal
        quest={selectedSideQuest?.quest ?? null}
        originRect={selectedSideQuest?.originRect ?? null}
        triggerEl={selectedSideQuest?.triggerEl ?? null}
        onClose={() => {
          const trigger = selectedSideQuest?.triggerEl
          setSelectedSideQuest(null)
          trigger?.focus({ preventScroll: true })
        }}
      />
    </IntroTransition>
  )
}