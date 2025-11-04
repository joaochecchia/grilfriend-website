"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"
import { validatePassword } from "@/lib/auth"

export default function LoginPage() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simula um pequeno delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (validatePassword(password)) {
      localStorage.setItem("authenticated", "true")
      router.push("/gallery")
    } else {
      setError("Senha incorreta. Dica: quantos dias estamos juntos?")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-4">
      <Card className="w-full max-w-md border-rose-200 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
              <Heart className="w-10 h-10 text-white fill-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-serif text-rose-900">Nosso Cantinho</CardTitle>
          <CardDescription className="text-base text-rose-700">Um lugar especial para nossas memórias</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-rose-900">
                Senha
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Quantos dias estamos juntos?"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                disabled={isLoading}
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <p className="text-xs text-rose-600">Dica: A senha muda todos os dias</p>
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white"
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
