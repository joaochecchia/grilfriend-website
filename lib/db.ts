// Funções simuladas para interação com PostgreSQL
// Em produção, você conectaria ao banco real

export interface Photo {
  id: number
  url: string
  title?: string
  description?: string
  date?: string
  created_at: string
}

export interface Letter {
  id: number
  title: string
  content: string
  date?: string
  created_at: string
}

export interface Playlist {
  id: number
  name: string
  description?: string
  spotify_url?: string
  date?: string
  created_at: string
}

export interface Song {
  id: number
  title: string
  artist: string
  spotify_url?: string
  description?: string
  date?: string
  created_at: string
}

export interface Moment {
  id: number
  title: string
  description: string
  date: string
  created_at: string
}

// Simulação de dados (em produção, viria do PostgreSQL)
let mockPhotos: Photo[] = []
let mockLetters: Letter[] = []
let mockPlaylists: Playlist[] = []
let mockSongs: Song[] = []
let mockMoments: Moment[] = []

// Funções de consulta (estrutura para PostgreSQL)
export async function getPhotos(): Promise<Photo[]> {
  // Em produção: SELECT * FROM photos ORDER BY date DESC, created_at DESC
  return mockPhotos
}

export async function getLetters(): Promise<Letter[]> {
  // Em produção: SELECT * FROM letters ORDER BY date DESC, created_at DESC
  return mockLetters
}

export async function getPlaylists(): Promise<Playlist[]> {
  // Em produção: SELECT * FROM playlists ORDER BY created_at DESC
  return mockPlaylists
}

export async function getSongs(): Promise<Song[]> {
  // Em produção: SELECT * FROM songs ORDER BY created_at DESC
  return mockSongs
}

export async function getMoments(): Promise<Moment[]> {
  // Em produção: SELECT * FROM moments ORDER BY date DESC
  return mockMoments
}

// Funções de inserção (estrutura para PostgreSQL)
export async function addPhoto(photo: Omit<Photo, "id" | "created_at">): Promise<Photo> {
  // Em produção: INSERT INTO photos (url, title, description, date) VALUES ($1, $2, $3, $4) RETURNING *
  const newPhoto: Photo = {
    ...photo,
    id: mockPhotos.length + 1,
    created_at: new Date().toISOString(),
  }
  mockPhotos.push(newPhoto)
  return newPhoto
}

export async function addLetter(letter: Omit<Letter, "id" | "created_at">): Promise<Letter> {
  // Em produção: INSERT INTO letters (title, content, date) VALUES ($1, $2, $3) RETURNING *
  const newLetter: Letter = {
    ...letter,
    id: mockLetters.length + 1,
    created_at: new Date().toISOString(),
  }
  mockLetters.push(newLetter)
  return newLetter
}

export async function addPlaylist(playlist: Omit<Playlist, "id" | "created_at">): Promise<Playlist> {
  // Em produção: INSERT INTO playlists (name, description, spotify_url, date) VALUES ($1, $2, $3, $4) RETURNING *
  const newPlaylist: Playlist = {
    ...playlist,
    id: mockPlaylists.length + 1,
    created_at: new Date().toISOString(),
  }
  mockPlaylists.push(newPlaylist)
  return newPlaylist
}

export async function addSong(song: Omit<Song, "id" | "created_at">): Promise<Song> {
  // Em produção: INSERT INTO songs (title, artist, spotify_url, description, date) VALUES ($1, $2, $3, $4, $5) RETURNING *
  const newSong: Song = {
    ...song,
    id: mockSongs.length + 1,
    created_at: new Date().toISOString(),
  }
  mockSongs.push(newSong)
  return newSong
}

export async function addMoment(moment: Omit<Moment, "id" | "created_at">): Promise<Moment> {
  // Em produção: INSERT INTO moments (title, description, date) VALUES ($1, $2, $3) RETURNING *
  const newMoment: Moment = {
    ...moment,
    id: mockMoments.length + 1,
    created_at: new Date().toISOString(),
  }
  mockMoments.push(newMoment)
  return newMoment
}

// Funções de deleção
export async function deletePhoto(id: number): Promise<void> {
  // Em produção: DELETE FROM photos WHERE id = $1
  mockPhotos = mockPhotos.filter((p) => p.id !== id)
}

export async function deleteLetter(id: number): Promise<void> {
  // Em produção: DELETE FROM letters WHERE id = $1
  mockLetters = mockLetters.filter((l) => l.id !== id)
}

export async function deletePlaylist(id: number): Promise<void> {
  // Em produção: DELETE FROM playlists WHERE id = $1
  mockPlaylists = mockPlaylists.filter((p) => p.id !== id)
}

export async function deleteSong(id: number): Promise<void> {
  // Em produção: DELETE FROM songs WHERE id = $1
  mockSongs = mockSongs.filter((s) => s.id !== id)
}

export async function deleteMoment(id: number): Promise<void> {
  // Em produção: DELETE FROM moments WHERE id = $1
  mockMoments = mockMoments.filter((m) => m.id !== id)
}
