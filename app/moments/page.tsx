"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getMoments, type Moment } from "@/lib/db"
import { Calendar, Sparkles } from "lucide-react"

export default function MomentsPage() {
  const [moments, setMoments] = useState<Moment[]>([])

  useEffect(() => {
    loadMoments()
  }, [])

  const loadMoments = async () => {
    const data = await getMoments()
    setMoments(data)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-serif text-rose-900 mb-2">Momentos Especiais</h1>
            <p className="text-rose-700">Datas que marcaram nossa história</p>
          </div>

          {moments.length === 0 ? (
            <Card className="border-rose-200">
              <CardContent className="py-12 text-center">
                <Sparkles className="w-12 h-12 text-rose-300 mx-auto mb-4" />
                <p className="text-rose-700">Nenhum momento registrado ainda. Use o painel admin para adicionar!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {moments.map((moment, index) => (
                <Card key={moment.id} className="border-rose-200 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-serif text-2xl text-rose-900 mb-2">{moment.title}</CardTitle>
                        <div className="flex items-center gap-2 text-rose-600">
                          <Calendar className="w-4 h-4" />
                          {new Date(moment.date).toLocaleDateString("pt-BR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-rose-700 leading-relaxed">{moment.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
