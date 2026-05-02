import { createContext, useState, useEffect } from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    // Default city from localstorage or fallback to Mumbai
    const [city, setCity] = useState(localStorage.getItem('selectedCity') || 'Mumbai');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        localStorage.setItem('selectedCity', city);
    }, [city]);

    return (
        <GlobalContext.Provider value={{ city, setCity, searchQuery, setSearchQuery }}>
            {children}
        </GlobalContext.Provider>
    );
};
