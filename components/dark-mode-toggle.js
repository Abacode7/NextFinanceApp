'use client'

import useDarkMode from "@/hooks/use-dark-mode";
import Button from "./button";
import {Moon, Sun} from 'lucide-react'

export default function DarkModeToggle(){
    const [theme, toggleTheme] = useDarkMode()

    return (
        <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {theme === 'light' && <Moon className="w-4 h-4" />}
            {theme === 'dark' && <Sun className="w-4 h-4" />}
        </Button>
    )
}