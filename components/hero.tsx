"use client"

import Image from "next/image"

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section id="home" className="relative isolate w-full overflow-hidden bg-[#060b22]">
      <Image
        src="/images/landing-page-reference.png"
        alt="EdTech smart campus platform overview"
        width={1720}
        height={918}
        priority
        className="h-auto w-full"
      />
      <button aria-label="Request a demo" onClick={() => onNavigate("contact")} className="absolute left-[4.5%] top-[53%] h-[6%] w-[13%] rounded-full" />
      <button aria-label="Explore platform features" onClick={() => onNavigate("features")} className="absolute left-[18.5%] top-[53%] h-[6%] w-[15%] rounded-full" />
      <button aria-label="Return to home" onClick={() => onNavigate("home")} className="absolute left-[3%] top-[2%] h-[8%] w-[15%]" />
      <button aria-label="Home" onClick={() => onNavigate("home")} className="absolute left-[30%] top-[2.5%] h-[7%] w-[5%]" />
      <button aria-label="Features" onClick={() => onNavigate("features")} className="absolute left-[35.5%] top-[2.5%] h-[7%] w-[7%]" />
      <button aria-label="Solutions" onClick={() => onNavigate("solutions")} className="absolute left-[42.5%] top-[2.5%] h-[7%] w-[7%]" />
      <button aria-label="Modules" onClick={() => onNavigate("modules")} className="absolute left-[49.5%] top-[2.5%] h-[7%] w-[7%]" />
      <button aria-label="Pricing" onClick={() => onNavigate("pricing")} className="absolute left-[56.5%] top-[2.5%] h-[7%] w-[6%]" />
      <button aria-label="Contact" onClick={() => onNavigate("contact")} className="absolute left-[62.5%] top-[2.5%] h-[7%] w-[7%]" />
      <button aria-label="Request a demo" onClick={() => onNavigate("contact")} className="absolute right-[4%] top-[2%] h-[7%] w-[13%] rounded-full" />
    </section>
  )
}
