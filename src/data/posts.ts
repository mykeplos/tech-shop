import { placeholderImage } from '../lib/placeholderImage'
import type { Post } from '../types/post'
import { ARTICLES } from './articles'

const POST_ENTRIES: Omit<Post, 'image'>[] = [
  {
    id: 'guia-notebook-2027',
    title: 'Cómo elegir tu notebook ideal en 2027',
    excerpt:
      'Procesador, RAM, pantalla y batería: lo que de verdad importa según si estudias, trabajas o juegas, y en qué no vale la pena gastar de más.',
    category: 'buying-guide',
    readingMinutes: 8,
    date: '2026-12-08',
    fallbackImage: placeholderImage('laptops'),
    featured: true,
  },
  {
    id: 'cuidar-bateria',
    title: '7 hábitos para cuidar la batería de tu celular',
    excerpt: 'Carga inteligente, temperatura y ajustes clave para que tu batería dure años.',
    category: 'tips',
    readingMinutes: 5,
    date: '2026-12-03',
    fallbackImage: placeholderImage('phones'),
  },
  {
    id: 'elegir-audifonos',
    title: 'Audífonos: in-ear, on-ear u over-ear',
    excerpt: 'Comodidad, aislamiento y cancelación de ruido: cuál formato va contigo.',
    category: 'comparison',
    readingMinutes: 6,
    date: '2026-11-27',
    fallbackImage: placeholderImage('audio'),
  },
  {
    id: 'cargadores-gan',
    title: 'Cargadores GaN: por qué conviene dar el salto',
    excerpt: 'Más potencia en menos tamaño. Te explicamos qué mirar antes de comprar uno.',
    category: 'buying-guide',
    readingMinutes: 4,
    date: '2026-11-20',
    fallbackImage: placeholderImage('accessories'),
  },
  {
    id: 'notebook-vs-tablet',
    title: 'Notebook vs. tablet para estudiar',
    excerpt: 'Ventajas, límites y la combinación que recomendamos según tu carrera.',
    category: 'comparison',
    readingMinutes: 7,
    date: '2026-11-14',
    fallbackImage: placeholderImage('laptops'),
  },
  {
    id: 'limpiar-equipos',
    title: 'Cómo limpiar tus equipos sin dañarlos',
    excerpt: 'Pantallas, teclados y puertos: productos seguros y errores comunes.',
    category: 'tips',
    readingMinutes: 4,
    date: '2026-11-06',
    fallbackImage: placeholderImage('accessories'),
  },
]

export const POSTS: Post[] = POST_ENTRIES.map((post) => ({
  ...post,
  image: `/posts/${post.id}.webp`,
  // Posts with article content get their own page; others keep their manual href (or none)
  href: post.id in ARTICLES ? `/tips/${post.id}` : post.href,
}))

export function findPost(slug: string | undefined): Post | undefined {
  return POSTS.find((post) => post.id === slug)
}
