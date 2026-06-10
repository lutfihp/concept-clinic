import { strings } from '@/data/strings'

const idKeys = Object.keys(strings.id)
const enKeys = Object.keys(strings.en)

describe('strings', () => {
  it('id and en have the same keys', () => {
    expect(idKeys.sort()).toEqual(enKeys.sort())
  })

  it('has required nav keys', () => {
    const required = ['nav.about', 'nav.services', 'nav.doctors', 'nav.articles', 'nav.contact', 'nav.cta']
    required.forEach(k => expect(Object.keys(strings.id)).toContain(k))
  })

  it('has no empty values', () => {
    idKeys.forEach(k => expect(strings.id[k].length).toBeGreaterThan(0))
    enKeys.forEach(k => expect(strings.en[k].length).toBeGreaterThan(0))
  })
})
