"use client"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PhotoForm } from "@/components/admin/photo-form"
import { LetterForm } from "@/components/admin/letter-form"
import { PlaylistForm } from "@/components/admin/playlist-form"
import { SongForm } from "@/components/admin/song-form"
import { MomentForm } from "@/components/admin/moment-form"

export default function AdminPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-serif text-rose-900 mb-2">Painel Admin</h1>
            <p className="text-rose-700">Gerencie todas as memórias</p>
          </div>

          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
              <TabsTrigger value="photos">Fotos</TabsTrigger>
              <TabsTrigger value="letters">Cartas</TabsTrigger>
              <TabsTrigger value="playlists">Playlists</TabsTrigger>
              <TabsTrigger value="songs">Músicas</TabsTrigger>
              <TabsTrigger value="moments">Momentos</TabsTrigger>
            </TabsList>

            <TabsContent value="photos">
              <PhotoForm />
            </TabsContent>

            <TabsContent value="letters">
              <LetterForm />
            </TabsContent>

            <TabsContent value="playlists">
              <PlaylistForm />
            </TabsContent>

            <TabsContent value="songs">
              <SongForm />
            </TabsContent>

            <TabsContent value="moments">
              <MomentForm />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
