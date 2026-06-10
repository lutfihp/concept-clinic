import { articles, type Article } from '@/data/articles'

describe('articles', () => {
  it('has exactly 3 articles', () => {
    expect(articles).toHaveLength(3)
  })

  it('each article has required fields', () => {
    const requiredKeys: (keyof Article)[] = ['slug', 'date', 'readingTime', 'image', 'category', 'title', 'excerpt', 'content']
    articles.forEach(a => {
      requiredKeys.forEach(k => {
        expect(a).toHaveProperty(k)
      })
      expect(a.title.id.length).toBeGreaterThan(0)
      expect(a.title.en.length).toBeGreaterThan(0)
      expect(a.excerpt.id.length).toBeGreaterThan(0)
      expect(a.excerpt.en.length).toBeGreaterThan(0)
      expect(a.content.id.length).toBeGreaterThan(0)
      expect(a.content.en.length).toBeGreaterThan(0)
    })
  })

  it('has the expected slugs', () => {
    const slugs = articles.map(a => a.slug)
    expect(slugs).toContain('kulit-sehat-musim-hujan')
    expect(slugs).toContain('spkk-vs-dokter-umum')
    expect(slugs).toContain('mengenal-chemical-peel')
  })
})
