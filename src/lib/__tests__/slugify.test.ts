import { describe, expect, it } from 'vitest'
import { slugify } from '../slugify'

describe('slugify', () => {
  it('convierte tildes y espacios a guiones en minúscula', () => {
    expect(slugify('Túneles de congelación')).toBe('tuneles-de-congelacion')
  })

  it('colapsa caracteres no alfanuméricos consecutivos en un solo guión', () => {
    expect(slugify('Frío & Refrigeración!!')).toBe('frio-refrigeracion')
  })

  it('quita guiones al inicio y al final', () => {
    expect(slugify('  -Construcción-  ')).toBe('construccion')
  })

  it('devuelve string vacío para entradas vacías', () => {
    expect(slugify('')).toBe('')
  })
})
