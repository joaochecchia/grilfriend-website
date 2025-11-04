"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addSong, getSongs, deleteSong, type Song } from "@/lib/db"
import { Plus, Trash2, Calendar, Music } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SongForm() {
  const [songs, setSongs] = useState<Song[]>([])
  const [title, setTitle] = useState("")
  const [artist, setArtist] = useState("")
  const [description, setDescription] = useState("")
  const [spotifyUrl, setSpotifyUrl] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadSongs()
  }, [])

  const loadSongs = async () => {
    const data = await getSongs()
    setSongs(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !artist) {
      toast({ title: "Erro", description: "Título e artista são obrigatórios", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      await addSong({
        title,
        artist,
        description,
        spotify_url: spotifyUrl || undefined,
        date: date || undefined,
      })
      toast({ title: "Sucesso!", description: "Música adicionada com sucesso" })
      setTitle("")
      setArtist("")
      setDescription("")
      setSpotifyUrl("")
      setDate("")
      loadSongs()
    } catch (error) {
      toast({ title: "Erro", description: "Falha ao adicionar música", variant: "destructive" })
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta música?")) {
      await deleteSong(id)
      toast({ title: "Sucesso!", description: "Música deletada" })
      loadSongs()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Adicionar Nova Música</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="song-title" className="text-rose-900">
                Título da Música *
              </Label>
              <Input
                id="song-title"
                placeholder="Ex: Perfect"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="song-artist" className="text-rose-900">
                Artista *
              </Label>
              <Input
                id="song-artist"
                placeholder="Ex: Ed Sheeran"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="border-rose-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="song-description" className="text-rose-900">
                Descrição
              </Label>
              <Textarea
                id="song-description"
                placeholder="Por que esta música é especial..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-rose-200 min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="song-spotify" className="text-rose-900">
                Link do Spotify
              </Label>
              <Input
                id="song-spotify"
                type="url"
                placeholder="https://open.spotify.com/track/..."
                value={spotifyUrl}
                onChange={(e) => setSpotifyUrl(e.target.value)}
                className="border-rose-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="song-date" className="text-rose-900">
                Data
              </Label>
              <Input
                id="song-date"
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
              {isSubmitting ? "Adicionando..." : "Adicionar Música"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-rose-200">
        <CardHeader>
          <CardTitle className="text-rose-900">Músicas Cadastradas ({songs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {songs.length === 0 ? (
            <p className="text-rose-700 text-center py-8">Nenhuma música cadastrada ainda</p>
          ) : (
            <div className="space-y-4">
              {songs.map((song) => (
                <div key={song.id} className="border border-rose-200 rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-rose-900">{song.title}</h4>
                      <p className="text-sm text-rose-600">{song.artist}</p>
                      {song.date && (
                        <div className="flex items-center gap-2 text-sm text-rose-600 mt-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(song.date).toLocaleDateString("pt-BR")}
                        </div>
                      )}
                    </div>
                    <Music className="w-5 h-5 text-rose-400" />
                  </div>
                  {song.description && <p className="text-sm text-rose-700">{song.description}</p>}
                  {song.spotify_url && (
                    <a
                      href={song.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-rose-600 hover:underline block"
                    >
                      Ouvir no Spotify
                    </a>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(song.id)}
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
