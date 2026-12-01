import { describe, expect, it } from 'vitest'
import { validate, type FormState } from '../Contact'

const validForm: FormState = {
  name: 'Jane Doe',
  rut: '12345678-5',
  email: 'jane@example.com',
  phone: '+56912345678',
  company: '',
  message: 'Necesito una cotización.',
}

describe('validate', () => {
  it('no devuelve errores cuando todos los campos requeridos son válidos', () => {
    expect(validate(validForm)).toEqual({})
  })

  it('marca error cuando el nombre está vacío', () => {
    expect(validate({ ...validForm, name: '  ' })).toHaveProperty('name')
  })

  it('marca error cuando el RUT está vacío', () => {
    expect(validate({ ...validForm, rut: '' })).toHaveProperty('rut')
  })

  it('marca error cuando el RUT es inválido', () => {
    expect(validate({ ...validForm, rut: '12345678-9' })).toHaveProperty('rut')
  })

  it('marca error cuando el correo no tiene formato válido', () => {
    expect(validate({ ...validForm, email: 'no-es-un-correo' })).toHaveProperty('email')
  })

  it('marca error cuando el teléfono está vacío', () => {
    expect(validate({ ...validForm, phone: '' })).toHaveProperty('phone')
  })

  it('marca error cuando el mensaje está vacío', () => {
    expect(validate({ ...validForm, message: '   ' })).toHaveProperty('message')
  })

  it('la empresa es opcional y no genera error', () => {
    expect(validate({ ...validForm, company: '' })).not.toHaveProperty('company')
  })
})
