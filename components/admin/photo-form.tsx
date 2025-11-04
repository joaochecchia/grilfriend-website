"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addPhoto, getPhotos, deletePhoto, type Photo } from "@/lib/db"
import { Plus, Trash2, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

export function PhotoForm() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadPhotos()
  }, [])

  const loadPhotos = async () => {
    const data = await getPhotos()
    setPhotos(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) {
      toast({ title: "Erro", description: "URL da foto é obrigatória", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      await addPhoto({ url, title, description, date: date || undefined })
      toast({ title: "Sucesso!", description: "Foto adicionada com sucesso" })
      setUrl("")
      setTitle("")
      setDescription("")
      setDate("")
      loadPhotos()
    } catch (error) {
      toast({ title: "Erro", description: "Falha ao adicionar foto", variant: "destructive" })
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta foto?")) {
      await deletePhoto(id)
      toast({ title: "Sucesso!", description: "Foto deletada" })
      loadPhotos()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Adicionar Nova Foto</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="photo-url" className="text-rose-900">
                URL da Foto *
              </Label>
              <Input
                id="photo-url"
                type="url"
                placeholder="https://exemplo.com/foto.jpg"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo-title" className="text-rose-900">
                Título
              </Label>
              <Input
                id="photo-title"
                placeholder="Ex: Nosso primeiro encontro"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-rose-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo-description" className="text-rose-900">
                Descrição
              </Label>
              <Textarea
                id="photo-description"
                placeholder="Conte a história desta foto..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-rose-200 min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo-date" className="text-rose-900">
                Data
              </Label>
              <Input
                id="photo-date"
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
              {isSubmitting ? "Adicionando..." : "Adicionar Foto"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Fotos Cadastradas ({photos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {photos.length === 0 ? (
            <p className="text-rose-700 text-center py-8">Nenhuma foto cadastrada ainda</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {photos.map((photo) => (
                <div key={photo.id} className="border border-rose-200 rounded-lg p-4 space-y-3">
                  <div className="relative aspect-video bg-rose-100 rounded-lg overflow-hidden">
                    <Image
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.title || "Foto"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {photo.title && <h4 className="font-serif text-rose-900">{photo.title}</h4>}
                  {photo.date && (
                    <div className="flex items-center gap-2 text-sm text-rose-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(photo.date).toLocaleDateString("pt-BR")}
                    </div>
                  )}
                  {photo.description && <p className="text-sm text-rose-700 line-clamp-2">{photo.description}</p>}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(photo.id)}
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
