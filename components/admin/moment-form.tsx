"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addMoment, getMoments, deleteMoment, type Moment } from "@/lib/db"
import { Plus, Trash2, Calendar, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function MomentForm() {
  const [moments, setMoments] = useState<Moment[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadMoments()
  }, [])

  const loadMoments = async () => {
    const data = await getMoments()
    setMoments(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !description || !date) {
      toast({ title: "Erro", description: "Todos os campos são obrigatórios", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      await addMoment({ title, description, date })
      toast({ title: "Sucesso!", description: "Momento adicionado com sucesso" })
      setTitle("")
      setDescription("")
      setDate("")
      loadMoments()
    } catch (error) {
      toast({ title: "Erro", description: "Falha ao adicionar momento", variant: "destructive" })
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este momento?")) {
      await deleteMoment(id)
      toast({ title: "Sucesso!", description: "Momento deletado" })
      loadMoments()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Adicionar Novo Momento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="moment-title" className="text-rose-900">
                Título *
              </Label>
              <Input
                id="moment-title"
                placeholder="Ex: Nosso primeiro beijo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="moment-description" className="text-rose-900">
                Descrição *
              </Label>
              <Textarea
                id="moment-description"
                placeholder="Conte sobre este momento especial..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-rose-200 min-h-32"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="moment-date" className="text-rose-900">
                Data *
              </Label>
              <Input
                id="moment-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
              disabled={isSubmitting}
            >
              <Plus className="w-4 h-4 mr-2" />
              {isSubmitting ? "Adicionando..." : "Adicionar Momento"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Momentos Cadastrados ({moments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {moments.length === 0 ? (
            <p className="text-rose-700 text-center py-8">Nenhum momento cadastrado ainda</p>
          ) : (
            <div className="space-y-4">
              {moments.map((moment) => (
                <div key={moment.id} className="border border-rose-200 rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-rose-900 mb-1">{moment.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-rose-600">
                        <Calendar className="w-4 h-4" />
                        {new Date(moment.date).toLocaleDateString("pt-BR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                    <Sparkles className="w-5 h-5 text-rose-400" />
                  </div>
                  <p className="text-sm text-rose-700">{moment.description}</p>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(moment.id)}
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
