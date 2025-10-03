// FIX: Import React to make its types available.
import React, { useState, useEffect } from 'react';

// A custom hook to synchronize state with localStorage.
export function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
    // Get from local storage then parse stored json or return initialValue
    const readValue = (): T => {
        // Prevent build errors from server-side rendering
        if (typeof window === 'undefined') {
            return initialValue;
        }

        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key “${key}”:`, error);
            return initialValue;
        }
    };

    // State to store our value
    // Pass initial state function to useState so logic is only executed once
    const [storedValue, setStoredValue] = useState<T>(readValue);

    // Return a wrapped version of useState's setter function that ...
    // ... persists the new value to localStorage.
    const setValue: React.Dispatch<React.SetStateAction<T>> = (value) => {
        // Prevent build errors from server-side rendering
        if (typeof window === 'undefined') {
            console.warn(
                `Tried setting localStorage key “${key}” even though environment is not a client`,
            );
        }

        try {
            // Allow value to be a function so we have same API as useState
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            // Save state
            setStoredValue(valueToStore);
            // Save to local storage
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.warn(`Error setting localStorage key “${key}”:`, error);
        }
    };
    
    useEffect(() => {
        setStoredValue(readValue());
    }, []);
    
    // Listen to storage changes from other tabs
    useEffect(() => {
        const handleStorageChange = () => {
             setStoredValue(readValue());
        }
        window.addEventListener('storage', handleStorageChange)
        return () => {
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])


    return [storedValue, setValue];
}
