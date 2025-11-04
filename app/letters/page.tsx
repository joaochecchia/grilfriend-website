"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getLetters, type Letter } from "@/lib/db"
import { Calendar, Mail } from "lucide-react"

export default function LettersPage() {
  const [letters, setLetters] = useState<Letter[]>([])
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null)

  useEffect(() => {
    loadLetters()
  }, [])

  const loadLetters = async () => {
    const data = await getLetters()
    setLetters(data)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-serif text-rose-900 mb-2">Nossas Cartas</h1>
            <p className="text-rose-700">Palavras do coração</p>
          </div>

          {letters.length === 0 ? (
            <Card className="border-rose-200">
              <CardContent className="py-12 text-center">
                <Mail className="w-12 h-12 text-rose-300 mx-auto mb-4" />
                <p className="text-rose-700">Nenhuma carta ainda. Use o painel admin para escrever!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {letters.map((letter) => (
                <Card
                  key={letter.id}
                  className="border-rose-200 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedLetter(letter)}
                >
                  <CardHeader>
                    <CardTitle className="font-serif text-rose-900 flex items-start justify-between">
                      <span>{letter.title}</span>
                      <Mail className="w-5 h-5 text-rose-400 flex-shrink-0" />
                    </CardTitle>
                    {letter.date && (
                      <div className="flex items-center gap-2 text-sm text-rose-600">
                        <Calendar className="w-4 h-4" />
                        {new Date(letter.date).toLocaleDateString("pt-BR")}
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-rose-700 line-clamp-3">{letter.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {selectedLetter && (
            <div
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedLetter(null)}
            >
              <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl text-rose-900">{selectedLetter.title}</CardTitle>
                  {selectedLetter.date && (
                    <div className="flex items-center gap-2 text-rose-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(selectedLetter.date).toLocaleDateString("pt-BR")}
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-rose-700 whitespace-pre-wrap leading-relaxed">{selectedLetter.content}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
