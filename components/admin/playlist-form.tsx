"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addPlaylist, getPlaylists, deletePlaylist, type Playlist } from "@/lib/db"
import { Plus, Trash2, Calendar, ListMusic } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function PlaylistForm() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [spotifyUrl, setSpotifyUrl] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = async () => {
    const data = await getPlaylists()
    setPlaylists(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name) {
      toast({ title: "Erro", description: "Nome da playlist é obrigatório", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      await addPlaylist({
        name,
        description,
        spotify_url: spotifyUrl || undefined,
        date: date || undefined,
      })
      toast({ title: "Sucesso!", description: "Playlist adicionada com sucesso" })
      setName("")
      setDescription("")
      setSpotifyUrl("")
      setDate("")
      loadPlaylists()
    } catch (error) {
      toast({ title: "Erro", description: "Falha ao adicionar playlist", variant: "destructive" })
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta playlist?")) {
      await deletePlaylist(id)
      toast({ title: "Sucesso!", description: "Playlist deletada" })
      loadPlaylists()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Adicionar Nova Playlist</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="playlist-name" className="text-rose-900">
                Nome da Playlist *
              </Label>
              <Input
                id="playlist-name"
                placeholder="Ex: Nossas músicas favoritas"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="playlist-description" className="text-rose-900">
                Descrição
              </Label>
              <Textarea
                id="playlist-description"
                placeholder="Descreva a playlist..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-rose-200 min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="playlist-spotify" className="text-rose-900">
                Link do Spotify
              </Label>
              <Input
                id="playlist-spotify"
                type="url"
                placeholder="https://open.spotify.com/playlist/..."
                value={spotifyUrl}
                onChange={(e) => setSpotifyUrl(e.target.value)}
                className="border-rose-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="playlist-date" className="text-rose-900">
                Data
              </Label>
              <Input
                id="playlist-date"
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
              {isSubmitting ? "Adicionando..." : "Adicionar Playlist"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Playlists Cadastradas ({playlists.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {playlists.length === 0 ? (
            <p className="text-rose-700 text-center py-8">Nenhuma playlist cadastrada ainda</p>
          ) : (
            <div className="space-y-4">
              {playlists.map((playlist) => (
                <div key={playlist.id} className="border border-rose-200 rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-rose-900 mb-1">{playlist.name}</h4>
                      {playlist.date && (
                        <div className="flex items-center gap-2 text-sm text-rose-600">
                          <Calendar className="w-4 h-4" />
                          {new Date(playlist.date).toLocaleDateString("pt-BR")}
                        </div>
                      )}
                    </div>
                    <ListMusic className="w-5 h-5 text-rose-400" />
                  </div>
                  {playlist.description && <p className="text-sm text-rose-700">{playlist.description}</p>}
                  {playlist.spotify_url && (
                    <a
                      href={playlist.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-rose-600 hover:underline block"
                    >
                      Ver no Spotify
                    </a>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(playlist.id)}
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
