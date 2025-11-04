"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("authenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
    } else {
      router.push("/")
    }
  }, [router])

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}
