# Internationalization (i18n) Guide

This application supports **English**, **Nepali**, and **Japanese** with a complete internationalization system powered by i18next.

## 🌍 Supported Languages

- **English (EN)** - Default language
- **Nepali (नेपाली)** - Full Devanagari script support
- **Japanese (日本語)** - Complete Japanese character support

## 🚀 Features

✅ Automatic browser language detection  
✅ Language persistence in localStorage  
✅ Smooth transition animations  
✅ Responsive language switcher  
✅ Unicode font support for all languages  
✅ SEO-friendly implementation  
✅ Accessibility compliant  
✅ Easy to extend with new languages  

## 📁 File Structure

```
src/
├── locales/                    # Translation files
│   ├── en.json                # English translations
│   ├── np.json                # Nepali translations
│   └── ja.json                # Japanese translations
├── i18n/
│   └── config.ts              # i18n configuration
├── app/
│   └── components/
│       └── LanguageSwitcher.tsx  # Language selector UI
└── styles/
    └── fonts.css              # Multilingual font imports
```

## 🔧 How to Use Translations in Components

### Basic Usage

```tsx
import { useTranslation } from 'react-i18next';

export function MyComponent() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('mySection.title')}</h1>
      <p>{t('mySection.description')}</p>
    </div>
  );
}
```

### Translation Keys

All translations follow a hierarchical structure:

```json
{
  "section": {
    "subsection": {
      "key": "Translated text"
    }
  }
}
```

Example:
```tsx
{t('header.nav.home')}  // Accesses: header → nav → home
```

## ➕ How to Add a New Language

### Step 1: Create Translation File

Create a new JSON file in `/src/locales/` with your language code:

```bash
src/locales/hi.json  # For Hindi
src/locales/es.json  # For Spanish
src/locales/fr.json  # For French
```

### Step 2: Copy Translation Structure

Copy the structure from `en.json` and translate all values:

```json
{
  "header": {
    "title": "Tu traducción aquí",
    "subtitle": "Your translation here"
  }
  // ... rest of translations
}
```

### Step 3: Update i18n Config

Edit `/src/i18n/config.ts`:

```typescript
// 1. Import the translation file
import hi from '../locales/hi.json';

// 2. Add to supportedLanguages array
export const supportedLanguages = ['en', 'np', 'ja', 'hi'] as const;

// 3. Add language configuration
export const languageConfig = {
  // ... existing languages
  hi: {
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    dir: 'ltr' as const  // Use 'rtl' for right-to-left languages
  }
};

// 4. Add to resources
i18n.init({
  resources: {
    en: { translation: en },
    np: { translation: np },
    ja: { translation: ja },
    hi: { translation: hi }  // Add new language
  },
  // ... rest of config
});
```

### Step 4: Add Font Support (if needed)

If your language requires special fonts, update `/src/styles/fonts.css`:

```css
/* For Hindi (Devanagari script already included) */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');

/* For Arabic */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap');
```

### Step 5: Update Font Stack (if needed)

Add font family to `/src/styles/theme.css`:

```css
body {
  font-family: 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans JP', 'Noto Sans Arabic', sans-serif;
}
```

### Step 6: Test Your Language

1. Open the application
2. Click the language switcher
3. Select your new language
4. Verify all text translates correctly
5. Check that fonts render properly

## 🎨 Customizing the Language Switcher

The language switcher component is located at:
`/src/app/components/LanguageSwitcher.tsx`

You can customize:
- Appearance and styling
- Animation duration
- Dropdown position
- Flag emojis or icons
- Display format

## 🔍 Browser Language Detection

The app automatically detects the user's browser language on first visit:

```typescript
// Detection order:
1. localStorage (if user previously selected)
2. Browser navigator language
3. HTML lang attribute
4. Fallback to English
```

To change the default fallback language, edit `/src/i18n/config.ts`:

```typescript
const DEFAULT_LANGUAGE: SupportedLanguage = 'en'; // Change to 'np' or 'ja'
```

## 💾 LocalStorage Persistence

Selected language is automatically saved to `localStorage` with key:
```javascript
localStorage.getItem('i18nextLng')
```

This ensures the language preference persists across:
- Page refreshes
- Browser sessions
- Different tabs

## 🌐 RTL (Right-to-Left) Support

The system supports RTL languages. To add an RTL language:

1. Set `dir: 'rtl'` in languageConfig:
```typescript
ar: {
  name: 'Arabic',
  nativeName: 'العربية',
  flag: '🇸🇦',
  dir: 'rtl' as const
}
```

2. The component automatically updates `document.documentElement.dir`

## 🎯 Best Practices

### DO ✅
- Keep translation keys consistent across all language files
- Use descriptive key names (e.g., `contact.form.email` not `cf.e`)
- Group related translations together
- Test all languages after adding new content
- Use Unicode-safe fonts for all languages

### DON'T ❌
- Hardcode text directly in components
- Use language-specific logic in components
- Forget to translate error messages and placeholders
- Mix translation keys with hardcoded strings
- Assume all languages have the same text length

## 🐛 Troubleshooting

### Language not appearing?
- Check that the language code is added to `supportedLanguages`
- Verify the translation file is properly imported
- Clear localStorage and test again

### Fonts not rendering correctly?
- Ensure font import URL is correct
- Check font family is added to CSS
- Verify font supports your language's character set

### Translation key not found?
- Check spelling of the translation key
- Verify the key exists in all language files
- Look for typos in nested object paths

## 📚 Additional Resources

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)
- [Google Fonts](https://fonts.google.com/) - For additional language fonts
- [Unicode Character Table](https://unicode-table.com/) - For character support info

## 🤝 Contributing

When adding content:
1. Add English translation first in `en.json`
2. Add corresponding translations in all other language files
3. Test the new content in all languages
4. Ensure fonts render correctly

## 📞 Support

For issues or questions about internationalization:
- Check this guide first
- Review the i18next documentation
- Test in multiple browsers
- Verify font support for your language

---

**Note**: This i18n system is designed to be scalable. You can add as many languages as needed following the steps above.
