// Calcula quantos dias desde 9 de maio de 2025
export function getDaysTogether(): number {
  const startDate = new Date("2025-05-09")
  const today = new Date()
  const diffTime = Math.abs(today.getTime() - startDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Verifica se a senha está correta
export function validatePassword(password: string): boolean {
  const correctPassword = getDaysTogether().toString()
  return password === correctPassword
}
