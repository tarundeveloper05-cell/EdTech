"use client"

import { useCallback } from "react"
import { Hero } from "@/components/hero"
import { Sections } from "@/components/sections"

export default function Page() {
  const navigate = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <Hero onNavigate={navigate} />
      <Sections onNavigate={navigate} />
    </main>
  )
}
