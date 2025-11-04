"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { getPhotos, type Photo } from "@/lib/db"
import { Calendar } from "lucide-react"
import Image from "next/image"

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  useEffect(() => {
    loadPhotos()
  }, [])

  const loadPhotos = async () => {
    const data = await getPhotos()
    setPhotos(data)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-serif text-rose-900 mb-2">Nossa Galeria</h1>
            <p className="text-rose-700">Momentos especiais capturados</p>
          </div>

          {photos.length === 0 ? (
            <Card className="border-rose-200">
              <CardContent className="py-12 text-center">
                <p className="text-rose-700">Nenhuma foto ainda. Use o painel admin para adicionar memórias!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <Card
                  key={photo.id}
                  className="border-rose-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <div className="relative aspect-square bg-rose-100">
                    <Image
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.title || "Foto"}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {(photo.title || photo.date) && (
                    <CardContent className="p-4">
                      {photo.title && <h3 className="font-serif text-lg text-rose-900 mb-1">{photo.title}</h3>}
                      {photo.date && (
                        <div className="flex items-center gap-2 text-sm text-rose-600">
                          <Calendar className="w-4 h-4" />
                          {new Date(photo.date).toLocaleDateString("pt-BR")}
                        </div>
                      )}
                      {photo.description && (
                        <p className="text-sm text-rose-700 mt-2 line-clamp-2">{photo.description}</p>
                      )}
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}

          {selectedPhoto && (
            <div
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <div
                className="max-w-4xl w-full bg-white rounded-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-video bg-rose-100">
                  <Image
                    src={selectedPhoto.url || "/placeholder.svg"}
                    alt={selectedPhoto.title || "Foto"}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-6">
                  {selectedPhoto.title && (
                    <h2 className="font-serif text-2xl text-rose-900 mb-2">{selectedPhoto.title}</h2>
                  )}
                  {selectedPhoto.date && (
                    <div className="flex items-center gap-2 text-rose-600 mb-3">
                      <Calendar className="w-4 h-4" />
                      {new Date(selectedPhoto.date).toLocaleDateString("pt-BR")}
                    </div>
                  )}
                  {selectedPhoto.description && <p className="text-rose-700">{selectedPhoto.description}</p>}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
