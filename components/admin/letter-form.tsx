"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addLetter, getLetters, deleteLetter, type Letter } from "@/lib/db"
import { Plus, Trash2, Calendar, Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function LetterForm() {
  const [letters, setLetters] = useState<Letter[]>([])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadLetters()
  }, [])

  const loadLetters = async () => {
    const data = await getLetters()
    setLetters(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !content) {
      toast({ title: "Erro", description: "Título e conteúdo são obrigatórios", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      await addLetter({ title, content, date: date || undefined })
      toast({ title: "Sucesso!", description: "Carta adicionada com sucesso" })
      setTitle("")
      setContent("")
      setDate("")
      loadLetters()
    } catch (error) {
      toast({ title: "Erro", description: "Falha ao adicionar carta", variant: "destructive" })
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta carta?")) {
      await deleteLetter(id)
      toast({ title: "Sucesso!", description: "Carta deletada" })
      loadLetters()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Escrever Nova Carta</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="letter-title" className="text-rose-900">
                Título *
              </Label>
              <Input
                id="letter-title"
                placeholder="Ex: Para você, com amor"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="letter-content" className="text-rose-900">
                Conteúdo *
              </Label>
              <Textarea
                id="letter-content"
                placeholder="Escreva sua carta aqui..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border-rose-200 min-h-48"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="letter-date" className="text-rose-900">
                Data
              </Label>
              <Input
                id="letter-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border-rose-200"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
              disabled={isSubmitting}
            >
              <Plus className="w-4 h-4 mr-2" />
              {isSubmitting ? "Adicionando..." : "Adicionar Carta"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Cartas Cadastradas ({letters.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {letters.length === 0 ? (
            <p className="text-rose-700 text-center py-8">Nenhuma carta cadastrada ainda</p>
          ) : (
            <div className="space-y-4">
              {letters.map((letter) => (
                <div key={letter.id} className="border border-rose-200 rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-rose-900 mb-1">{letter.title}</h4>
                      {letter.date && (
                        <div className="flex items-center gap-2 text-sm text-rose-600">
                          <Calendar className="w-4 h-4" />
                          {new Date(letter.date).toLocaleDateString("pt-BR")}
                        </div>
                      )}
                    </div>
                    <Mail className="w-5 h-5 text-rose-400" />
                  </div>
                  <p className="text-sm text-rose-700 line-clamp-3">{letter.content}</p>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(letter.id)}
                    className="w-full bg-red-500 hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Deletar
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
