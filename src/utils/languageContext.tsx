import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface LanguageContextProps {
    language: string;
    isLoading: boolean;
    globalConfig: typeof defaultConfigVal;
    setLanguage: (lang: string) => void;
    setIsLoading: (loading: boolean) => void;
    setGlobalConfig: (config: typeof defaultConfigVal) => void;
}

const defaultConfigVal = {};

export const LanguageContext = createContext<LanguageContextProps>({
    language: "en",
    isLoading: false,
    globalConfig: defaultConfigVal,
    setLanguage: () => { },
    setIsLoading: () => { },
    setGlobalConfig: () => { },
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<string>("en");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [globalConfig, setGlobalConfig] = useState(defaultConfigVal);

    const fetchStoredLanguage = async () => {
        try {
            const storedLang = await AsyncStorage.getItem('language');
            if (storedLang) {
                setLanguage(storedLang);
            }
        } catch (error) {
            console.error("Error fetching language from AsyncStorage", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStoredLanguage();
    }, []);

    const value = {
        language,
        isLoading,
        globalConfig,
        setLanguage,
        setIsLoading,
        setGlobalConfig,
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
