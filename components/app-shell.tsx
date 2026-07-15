"use client"

import * as Avatar from "@radix-ui/react-avatar"
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import * as Separator from "@radix-ui/react-separator"
import { Bell, BookOpen, CalendarDays, ChevronDown, GraduationCap, LayoutDashboard, LogOut, Settings, Users } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

const links = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "#students", icon: Users },
  { label: "Academics", href: "#academics", icon: BookOpen },
  { label: "Calendar", href: "#calendar", icon: CalendarDays },
]

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return <div className="min-h-screen bg-[#070b1b] text-slate-100">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-white/10 bg-[#0b1025] p-5 lg:block">
      <Link href="/" className="flex items-center gap-3 px-2"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/25"><GraduationCap className="h-5 w-5" /></span><span><strong className="block text-sm">Campusly</strong><small className="text-xs text-slate-400">School workspace</small></span></Link>
      <Separator.Root className="my-7 h-px bg-white/10" />
      <nav className="space-y-1">{links.map(({ label, href, icon: Icon }) => <Link key={label} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${pathname === href ? "bg-indigo-500/15 text-white shadow-inner shadow-indigo-300/10" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon className="h-4 w-4" />{label}</Link>)}</nav>
      <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-indigo-400/15 bg-indigo-500/10 p-4"><p className="text-xs font-semibold">Need a hand?</p><p className="mt-1 text-xs leading-5 text-slate-400">Our school success team is here for you.</p><button className="mt-3 text-xs font-semibold text-indigo-300">Contact support →</button></div>
    </aside>
    <main className="lg:pl-64"><header className="sticky top-0 z-10 flex h-18 items-center justify-between border-b border-white/10 bg-[#070b1b]/80 px-5 py-4 backdrop-blur-xl sm:px-8"><div><p className="text-xs text-slate-400">Monday, 14 July</p><p className="text-sm font-medium sm:hidden">Campusly</p></div><div className="flex items-center gap-4"><button className="relative rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:bg-white/10"><Bell className="h-4 w-4" /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400" /></button><DropdownMenu.Root><DropdownMenu.Trigger className="flex items-center gap-2 rounded-xl p-1 text-left hover:bg-white/5"><Avatar.Root className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-xs font-bold"><Avatar.Fallback>AS</Avatar.Fallback></Avatar.Root><span className="hidden sm:block"><span className="block text-sm font-medium">Aarav Sharma</span><span className="block text-xs text-slate-400">Principal</span></span><ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" /></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="z-50 mt-2 w-44 rounded-xl border border-white/10 bg-[#111832] p-1.5 shadow-2xl"><DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm outline-none hover:bg-white/10"><Settings className="h-4 w-4" />Settings</DropdownMenu.Item><DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-rose-300 outline-none hover:bg-rose-400/10"><LogOut className="h-4 w-4" />Sign out</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root></div></header>{children}</main>
  </div>
}
