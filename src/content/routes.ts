import { solutions } from './solutions'

export const staticRoutes = [
  '/',
  '/soluciones',
  ...solutions.map((solution) => `/soluciones/${solution.slug}`),
  '/nosotros',
  '/contacto',
  '/preguntas-frecuentes',
]
