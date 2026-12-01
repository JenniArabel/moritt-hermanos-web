import { describe, expect, it } from 'vitest'
import { formatRut, isValidRut } from '../Contact'

describe('isValidRut', () => {
  it('acepta un RUT válido con dígito verificador numérico', () => {
    expect(isValidRut('12345678-5')).toBe(true)
  })

  it('acepta un RUT válido con dígito verificador K', () => {
    expect(isValidRut('11111111-1')).toBe(true)
  })

  it('rechaza un RUT con dígito verificador incorrecto', () => {
    expect(isValidRut('12345678-9')).toBe(false)
  })

  it('rechaza entradas demasiado cortas', () => {
    expect(isValidRut('1')).toBe(false)
  })
})

describe('formatRut', () => {
  it('inserta puntos de mil y guión antes del dígito verificador', () => {
    expect(formatRut('123456785')).toBe('12.345.678-5')
  })

  it('no agrega puntos cuando el cuerpo tiene menos de 4 dígitos', () => {
    expect(formatRut('15')).toBe('1-5')
  })

  it('devuelve string vacío para entradas vacías', () => {
    expect(formatRut('')).toBe('')
  })
})
