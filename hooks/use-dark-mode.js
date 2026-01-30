'use client'

import { useState } from "react";

const useDarkMode = (defaultTheme = 'light') => {
    const [theme, setTheme] = useState(defaultTheme)

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark'
        setTheme(newTheme)
        document.documentElement.classList.remove('dark', 'light')
        document.documentElement.classList.add(newTheme)
    }

    return [theme, toggleTheme]
}

export default useDarkMode