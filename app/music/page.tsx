"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getPlaylists, getSongs, type Playlist, type Song } from "@/lib/db"
import { Calendar, Music, ListMusic, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function MusicPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [songs, setSongs] = useState<Song[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const [playlistsData, songsData] = await Promise.all([getPlaylists(), getSongs()])
    setPlaylists(playlistsData)
    setSongs(songsData)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-serif text-rose-900 mb-2">Nossa Trilha Sonora</h1>
            <p className="text-rose-700">Músicas que marcam nossa história</p>
          </div>

          <Tabs defaultValue="playlists" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
              <TabsTrigger value="playlists">Playlists</TabsTrigger>
              <TabsTrigger value="songs">Músicas</TabsTrigger>
            </TabsList>

            <TabsContent value="playlists">
              {playlists.length === 0 ? (
                <Card className="border-rose-200">
                  <CardContent className="py-12 text-center">
                    <ListMusic className="w-12 h-12 text-rose-300 mx-auto mb-4" />
                    <p className="text-rose-700">Nenhuma playlist ainda. Use o painel admin para adicionar!</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {playlists.map((playlist) => (
                    <Card key={playlist.id} className="border-rose-200 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="font-serif text-rose-900 flex items-start justify-between">
                          <span>{playlist.name}</span>
                          <ListMusic className="w-5 h-5 text-rose-400 flex-shrink-0" />
                        </CardTitle>
                        {playlist.date && (
                          <div className="flex items-center gap-2 text-sm text-rose-600">
                            <Calendar className="w-4 h-4" />
                            {new Date(playlist.date).toLocaleDateString("pt-BR")}
                          </div>
                        )}
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {playlist.description && <p className="text-rose-700 text-sm">{playlist.description}</p>}
                        {playlist.spotify_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-rose-300 text-rose-700 hover:bg-rose-50 bg-transparent"
                            asChild
                          >
                            <a href={playlist.spotify_url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Abrir no Spotify
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="songs">
              {songs.length === 0 ? (
                <Card className="border-rose-200">
                  <CardContent className="py-12 text-center">
                    <Music className="w-12 h-12 text-rose-300 mx-auto mb-4" />
                    <p className="text-rose-700">Nenhuma música ainda. Use o painel admin para adicionar!</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {songs.map((song) => (
                    <Card key={song.id} className="border-rose-200 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="font-serif text-rose-900 flex items-start justify-between">
                          <div>
                            <div>{song.title}</div>
                            <div className="text-sm font-normal text-rose-600 mt-1">{song.artist}</div>
                          </div>
                          <Music className="w-5 h-5 text-rose-400 flex-shrink-0" />
                        </CardTitle>
                        {song.date && (
                          <div className="flex items-center gap-2 text-sm text-rose-600">
                            <Calendar className="w-4 h-4" />
                            {new Date(song.date).toLocaleDateString("pt-BR")}
                          </div>
                        )}
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {song.description && <p className="text-rose-700 text-sm">{song.description}</p>}
                        {song.spotify_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-rose-300 text-rose-700 hover:bg-rose-50 bg-transparent"
                            asChild
                          >
                            <a href={song.spotify_url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Ouvir no Spotify
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
