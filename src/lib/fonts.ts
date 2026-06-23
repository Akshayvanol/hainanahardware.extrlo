export interface FontOption {
  name: string
  category: string
}

export const fontOptions: FontOption[] = [
  { name: 'Noto Serif Display', category: 'Serif' },
  { name: 'Playfair Display', category: 'Serif' },
  { name: 'Cormorant Garamond', category: 'Serif' },
  { name: 'Lora', category: 'Serif' },
  { name: 'Merriweather', category: 'Serif' },
  { name: 'Libre Baskerville', category: 'Serif' },
  { name: 'EB Garamond', category: 'Serif' },
  { name: 'DM Serif Display', category: 'Serif' },
  { name: 'Bodoni Moda', category: 'Serif' },
  { name: 'Alegreya', category: 'Serif' },
  { name: 'Fraunces', category: 'Serif' },
  { name: 'Prata', category: 'Serif' },
  { name: 'Baskervville', category: 'Serif' },
  { name: 'Spectral', category: 'Serif' },
  { name: 'Literata', category: 'Serif' },
  { name: 'Cardo', category: 'Serif' },
  { name: 'Taviraj', category: 'Serif' },
  { name: 'Montserrat Alternates', category: 'Sans-Serif' },
  { name: 'Cinzel', category: 'Serif' },
  { name: 'Julius Sans One', category: 'Sans-Serif' },
  { name: 'Philosopher', category: 'Sans-Serif' },
  { name: 'Raleway', category: 'Sans-Serif' },
  { name: 'Osvald', category: 'Sans-Serif' },
  { name: 'Bellefair', category: 'Serif' },
  { name: 'Marcellus', category: 'Serif' },
  { name: 'Gilda Display', category: 'Serif' },
  { name: 'Alice', category: 'Serif' },
  { name: 'Josefin Slab', category: 'Serif' },
  { name: 'Zilla Slab', category: 'Serif' },
  { name: 'Crimson Text', category: 'Serif' },
  { name: 'Petrona', category: 'Serif' },
  { name: 'Sofia', category: 'Serif' },
  { name: 'Kaisei Decol', category: 'Serif' },
  { name: 'Zen Antique', category: 'Serif' },
  { name: 'Lustria', category: 'Serif' },
  { name: 'Enriqueta', category: 'Serif' },
  { name: 'Chonburi', category: 'Serif' },
  { name: 'BioRhyme', category: 'Serif' },
  { name: 'Mate', category: 'Serif' },
  { name: 'Rokkitt', category: 'Serif' },
  { name: 'Arvo', category: 'Serif' },
  { name: 'Caveat', category: 'Handwriting' },
  { name: 'Dancing Script', category: 'Handwriting' },
  { name: 'Pacifico', category: 'Handwriting' },
  { name: 'Great Vibes', category: 'Handwriting' },
  { name: 'Tangerine', category: 'Handwriting' },
]

export const defaultFont = 'Noto Serif Display'

export function getGoogleFontUrl(fontName: string): string {
  const encoded = fontName.replace(/\s+/g, '+')
  return `https://fonts.googleapis.com/css2?family=${encoded}:wght@400;500;600;700&display=swap`
}
