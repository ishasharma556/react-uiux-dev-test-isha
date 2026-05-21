import React, { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { X } from 'lucide-react'

function Sidebar({
    routes,
    path,
    sidebarOpen,
    setSidebarOpen
}) {
    const sidebarRef = useRef(null)

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSidebarOpen(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [setSidebarOpen])

    useEffect(() => {
        if (sidebarOpen && sidebarRef.current) {
            sidebarRef.current.focus()
        }

        document.body.style.overflow = sidebarOpen ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [sidebarOpen])

    return (
        <>
            {sidebarOpen && (
                <button
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close sidebar overlay"
                />
            )}

            <aside
                ref={sidebarRef}
                className={clsx('sidebar', sidebarOpen && 'sidebar--open')}
                aria-label="Sidebar"
                tabIndex={-1}
            >
                <div className="brand-block">
                    <div className="brand-logo">N</div>

                    <div>
                        <strong>Northstar</strong>
                        <span>Ops Console</span>
                    </div>

                    <button
                        className="icon-only close-mobile ml-auto"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close menu"
                        type="button"
                    >
                        <X size={18} />
                    </button>
                </div>

                <nav
                    className="nav-list"
                    aria-label="Main navigation"
                >
                    {routes.map((route) => {
                        const Icon = route.icon

                        return (
                            <a
                                key={route.path}
                                className={clsx(
                                    'nav-item',
                                    path === route.path && 'active'
                                )}
                                href={`#${route.path}`}
                                aria-current={
                                    path === route.path
                                        ? 'page'
                                        : undefined
                                }
                                onClick={() => setSidebarOpen(false)}
                                title={route.label}
                            >
                                <Icon size={18} />

                                <span>{route.label}</span>
                            </a>
                        )
                    })}
                </nav>

                <div className="sidebar-footer">
                    <p>Candidate task</p>

                    <small>
                        Find and fix UX, CSS, routing, state,
                        and accessibility issues.
                    </small>
                </div>
            </aside>
        </>
    )
}

export default Sidebar