"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Heart, ImageIcon, Mail, Music, Calendar, LogOut, Shield } from "lucide-react"
import { getDaysTogether } from "@/lib/auth"

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const daysTogether = getDaysTogether()

  const handleLogout = () => {
    localStorage.removeItem("authenticated")
    router.push("/")
  }

  const navItems = [
    { href: "/gallery", icon: ImageIcon, label: "Fotos" },
    { href: "/letters", icon: Mail, label: "Cartas" },
    { href: "/music", icon: Music, label: "Músicas" },
    { href: "/moments", icon: Calendar, label: "Momentos" },
    { href: "/admin", icon: Shield, label: "Admin" },
  ]

  return (
    <nav className="bg-white border-b border-rose-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <span className="font-serif text-xl text-rose-900">Nosso Cantinho</span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={
                      isActive
                        ? "bg-rose-500 hover:bg-rose-600 text-white"
                        : "text-rose-700 hover:text-rose-900 hover:bg-rose-50"
                    }
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-rose-700 font-medium">{daysTogether} dias juntos</div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-rose-700 hover:text-rose-900 hover:bg-rose-50"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="md:hidden flex gap-1 pb-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className={
                    isActive
                      ? "bg-rose-500 hover:bg-rose-600 text-white"
                      : "text-rose-700 hover:text-rose-900 hover:bg-rose-50"
                  }
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
