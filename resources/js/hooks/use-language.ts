import { useState, useEffect, useCallback } from 'react';
import { translations, Language, TranslationKeys } from '@/i18n/translations';

function getNestedValue(obj: any, path: string): string {
    return path.split('.').reduce((acc, part) => acc?.[part], obj) ?? path;
}

function detectLanguage(): Language {
    // Check localStorage first
    const stored = localStorage.getItem('cognitive_language');
    if (stored === 'ja' || stored === 'en') {
        return stored;
    }

    // Detect from browser
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('ja')) {
        return 'ja';
    }
    return 'en';
}

export function useLanguage() {
    const [language, setLanguageState] = useState<Language>('en');
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        const detected = detectLanguage();
        setLanguageState(detected);
        setIsInitialized(true);
    }, []);

    const setLanguage = useCallback((lang: Language) => {
        localStorage.setItem('cognitive_language', lang);
        setLanguageState(lang);
    }, []);

    const toggleLanguage = useCallback(() => {
        const newLang = language === 'en' ? 'ja' : 'en';
        setLanguage(newLang);
    }, [language, setLanguage]);

    const t = useCallback(
        (key: string, params?: Record<string, string | number>): string => {
            let text = getNestedValue(translations[language], key);

            if (params) {
                Object.entries(params).forEach(([paramKey, value]) => {
                    text = text.replace(`{${paramKey}}`, String(value));
                });
            }

            return text;
        },
        [language]
    );

    return {
        language,
        setLanguage,
        toggleLanguage,
        t,
        isInitialized,
    };
}
