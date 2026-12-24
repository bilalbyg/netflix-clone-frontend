import { createI18n } from './createI18n'

function browserPrefers(...languages: string[]) {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
}

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('createI18n', () => {
  it('should fall back to English when the browser language is not supported', () => {
    // Given
    browserPrefers('de-DE')

    // When
    const i18n = createI18n()

    // Then
    expect(i18n.t('components.Header.home')).toBe('Home')
  })

  it.each([
    ['fr-FR', 'Accueil'],
    ['en-US', 'Home'],
  ])('should use the browser language %s', (language, expected) => {
    // Given
    browserPrefers(language)

    // When
    const i18n = createI18n()

    // Then
    expect(i18n.t('components.Header.home')).toBe(expected)
  })

  it('should prefer the language chosen earlier over the browser language', async () => {
    // Given
    browserPrefers('en-US')
    await createI18n().changeLanguage('fr')

    // When
    const i18n = createI18n()

    // Then
    expect(i18n.t('components.Header.home')).toBe('Accueil')
  })

  it('should keep the page language in step with the chosen language', async () => {
    // Given
    browserPrefers('en-US')

    // When
    const i18n = createI18n()

    // Then
    expect(document.documentElement.lang).toBe('en')

    // When
    await i18n.changeLanguage('fr')

    // Then
    expect(document.documentElement.lang).toBe('fr')
  })

  it('should still work when the browser blocks site storage', async () => {
    // Given
    browserPrefers('fr-FR')
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)

    // When
    const i18n = createI18n()
    await i18n.changeLanguage('en')

    // Then
    expect(i18n.t('components.Header.home')).toBe('Home')
    expect(document.documentElement.lang).toBe('en')
  })
})
