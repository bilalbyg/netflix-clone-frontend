import en from './locales/en.json'
import fr from './locales/fr.json'
import tr from './locales/tr.json'

function keysOf(value: object, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'string' ? [prefix + key] : keysOf(child, `${prefix}${key}.`),
  )
}

const componentFiles = Object.keys(import.meta.glob(['../components/*.tsx', '../features/*/*.tsx']))

describe('locale files', () => {
  it.each([
    ['en', en],
    ['fr', fr],
  ])('should have the same keys in %s as in tr', (_, locale) => {
    // Given / When / Then
    expect(keysOf(locale).sort()).toEqual(keysOf(tr).sort())
  })

  it('should name every section after an existing folder and component', () => {
    // Given: everything except the shared texts is grouped as folder.Component
    const { common: _, ...folders } = tr as Record<string, object>

    // When
    const missing = Object.entries(folders).flatMap(([folder, sections]) => {
      const path = folder === 'components' ? '../components' : `../features/${folder}`
      return Object.keys(sections)
        .filter((component) => !componentFiles.includes(`${path}/${component}.tsx`))
        .map((component) => `${folder}.${component}`)
    })

    // Then
    expect(missing).toEqual([])
  })
})
