import React from 'react'
import { Menu } from 'lucide-react'

function Topbar({
    sidebarOpen,
    setSidebarOpen,
    globalSearch,
    setGlobalSearch,
    theme,
    setTheme
}) {
    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark')
    }

    return (
        <header className="topbar">
            <div className="search-box">
                <label
                    htmlFor="global-search"
                    className="sr-only"
                >
                    Search
                </label>

                <input
                    id="global-search"
                    type="search"
                    value={globalSearch}
                    onChange={(event) =>
                        setGlobalSearch(event.target.value)
                    }
                    placeholder="Search everything..."
                    autoComplete="off"
                />
            </div>

            <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-pressed={theme === 'dark'}
                aria-label={`Activate ${theme === 'dark'
                    ? 'light'
                    : 'dark'
                    } mode`}
                title={`Activate ${theme === 'dark'
                    ? 'light'
                    : 'dark'
                    } mode`}
                type="button"
            >
                {theme === 'dark'
                    ? 'Light'
                    : 'Dark'}{' '}
                mode
            </button>


            <button
                className="icon-only menu-btn"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Open menu"
                aria-expanded={sidebarOpen}
                aria-controls="sidebar-navigation"
                type="button"
            >
                <Menu size={20} />
            </button>
        </header>
    )
}

export default Topbar