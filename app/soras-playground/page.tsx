import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import AboutPet from '@/components/AboutPet'
import './soras-playground.css'

export const metadata: Metadata = {
  title: "Sora's Playground - Vansh Singh",
  description: "Interactive playground featuring Sora.",
}

export default function SorasPlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#e9e9e9]">
      <section
        id="soras-playground"
        className="flex min-h-screen flex-col bg-[#070707]"
      >
        <header className="mx-auto flex w-full max-w-[1440px] items-center px-6 py-6 sm:px-10 lg:px-16">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-[0.35rem] py-[0.2rem] text-sm text-[#a2a2a2] transition-colors hover:text-[#8FADFF]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back</span>
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-6 pb-24 pt-8 sm:px-10 lg:px-16">
          <div className="mb-14 text-center">
            <h1 className="sora-playground-heading text-5xl text-[#d6d6d6] sm:text-6xl">
              Sora&apos;s Playground
            </h1>
          </div>

          <div className="flex w-full justify-center">
            <AboutPet />
          </div>
        </div>
      </section>
    </main>
  )
}
