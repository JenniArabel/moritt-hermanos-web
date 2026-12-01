import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from '../Footer'
import { siteInfo, socialLinks } from '../../content/site'

describe('Footer', () => {
  it('muestra el email y los teléfonos desde siteInfo', () => {
    render(<Footer />)
    expect(screen.getByText(siteInfo.email)).toBeInTheDocument()
    siteInfo.phones.forEach((item) => {
      expect(screen.getByText(item.phone)).toBeInTheDocument()
    })
  })

  it('muestra las direcciones desde siteInfo', () => {
    render(<Footer />)
    siteInfo.addresses.forEach((item) => {
      expect(screen.getByText(item.address)).toBeInTheDocument()
    })
  })

  it('renderiza un link por cada red social con su href correcto', () => {
    render(<Footer />)
    socialLinks.forEach((item) => {
      expect(screen.getByRole('link', { name: item.label })).toHaveAttribute('href', item.href)
    })
  })
})
