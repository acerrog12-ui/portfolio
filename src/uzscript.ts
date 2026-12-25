// New alphabet -> usual Latin. Capitals become SH/CH inside all-caps words, Sh/Ch otherwise.
const pairs: Record<string, [string, string]> = { ş: ['sh', 'Sh'], ç: ['ch', 'Ch'], ō: ['o‘', 'O‘'], ğ: ['g‘', 'G‘'] }
export function toClassic(text: string): string {
  if (!/[şçōğŞÇŌĞ]/.test(text)) return text
  return text.replace(/[\p{L}ʻʼ'‘]+/gu, (w) => {
    if (!/[şçōğŞÇŌĞ]/.test(w)) return w
    const caps = w.length > 1 && w === w.toUpperCase()
    return w.replace(/[şçōğŞÇŌĞ]/g, (ch) => {
      const lower = ch.toLowerCase()
      const [lo, cap] = pairs[lower]
      if (ch === lower) return lo
      return caps ? cap.toUpperCase() : cap
    })
  })
}
