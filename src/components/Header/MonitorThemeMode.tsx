'use client'
import React, {useEffect} from 'react';

type props = {
    isActive?: boolean
}
const MonitorThemeMode = ({isActive}: props) => {
    const [isDarkMode, setIsDarkMode] = React.useState(false);

    useEffect(() => {
        const setTheme = localStorage.getItem('theme');
        if (setTheme === 'dark') {
            document.documentElement.classList.add('dark');
            setIsDarkMode(true);
        } else {
            document.documentElement.classList.remove('dark');
            setIsDarkMode(false);
        }
    }, []);

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        setIsDarkMode(!isDarkMode);
    }

    if (!isActive) {
        return null;
    }

    return (
        <button className="i-btn-yellow text-md" id="theme-toggle" onClick={toggleTheme}>
            <span id="teme-icon"></span>
            <i className={`fas ${isDarkMode ? 'fa-moon' : 'fa-sun'}`}></i>
        </button>
    );
};

export default MonitorThemeMode;